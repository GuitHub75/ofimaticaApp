#!/usr/bin/env node
/**
 * Copia los HTMLs y recursos descargables desde la raíz del repo
 * (ModuloN/) a web/public/clases/ManN/ para que Next.js los sirva
 * como assets estáticos. Idempotente — se puede correr múltiples veces.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');
const WEB_DIR = path.resolve(__dirname, '..');
const SRC_DIRS = ['Modulo1', 'Modulo2', 'Modulo3', 'Modulo4', 'Modulo5'];
const DEST_BASE = path.join(WEB_DIR, 'public', 'clases');

// Extensiones a copiar
const ALLOWED = new Set([
  '.html',
  '.htm',
  '.css',
  '.js',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.webp',
  '.pdf',
  '.docx',
  '.doc',
  '.xlsx',
  '.xls',
  '.csv',
  '.pptx',
  '.ppt',
  '.md',
  '.txt',
]);

const SKIP_PREFIXES = ['~$', '._']; // archivos temporales de Office, macOS
const SKIP_DIRS = new Set(['.claude', '.git', 'node_modules']);

let copied = 0;
let skipped = 0;

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_PREFIXES.some((p) => entry.name.startsWith(p))) {
      skipped++;
      continue;
    }
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) {
        skipped++;
        continue;
      }
      await copyDir(path.join(src, entry.name), path.join(dest, entry.name));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!ALLOWED.has(ext)) {
        skipped++;
        continue;
      }
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      try {
        const [srcStat, destStat] = await Promise.all([
          fs.stat(srcPath),
          fs.stat(destPath).catch(() => null),
        ]);
        if (destStat && srcStat.size === destStat.size && srcStat.mtimeMs <= destStat.mtimeMs) {
          continue; // ya está al día
        }
        await fs.copyFile(srcPath, destPath);
        copied++;
      } catch (err) {
        console.warn(`[copy-assets] no se pudo copiar ${srcPath}:`, err.message);
      }
    }
  }
}

async function main() {
  console.log(`[copy-assets] sincronizando ${SRC_DIRS.length} módulos a public/clases/`);
  await fs.mkdir(DEST_BASE, { recursive: true });
  for (const dir of SRC_DIRS) {
    const src = path.join(ROOT, dir);
    const dest = path.join(DEST_BASE, dir);
    const exists = await fs
      .stat(src)
      .then(() => true)
      .catch(() => false);
    if (!exists) {
      console.warn(`[copy-assets] ${dir} no existe, saltando`);
      continue;
    }
    await copyDir(src, dest);
  }
  console.log(`[copy-assets] copiados ${copied}, sin cambios ${skipped}`);
}

main().catch((err) => {
  console.error('[copy-assets] error fatal:', err);
  process.exit(1);
});
