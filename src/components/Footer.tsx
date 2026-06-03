import Link from 'next/link';
import { modules } from '@/data/curriculum';

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-ink-950/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-400 to-purple-500" />
            <span className="font-display text-lg font-bold text-white">Clases Avanza</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-ink-400">
            Un curso completo de ofimática profesional para acompañarte desde la línea de comandos hasta presentar con
            inteligencia artificial.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-300">Módulos</h4>
          <ul className="space-y-1.5 text-sm">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/modulos/${m.slug}`} className="text-ink-400 transition-colors hover:text-white">
                  {m.tool}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-300">Navegación</h4>
          <ul className="space-y-1.5 text-sm">
            <li>
              <Link href="/modulos" className="text-ink-400 transition-colors hover:text-white">
                Todos los módulos
              </Link>
            </li>
            <li>
              <Link href="/buscar" className="text-ink-400 transition-colors hover:text-white">
                Búsqueda
              </Link>
            </li>
            <li>
              <Link href="/progreso" className="text-ink-400 transition-colors hover:text-white">
                Mi progreso
              </Link>
            </li>
            <li>
              <Link href="/acerca" className="text-ink-400 transition-colors hover:text-white">
                Sobre el curso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-ink-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Clases Avanza · Material educativo</p>
          <p>Hecho con Next.js, Tailwind y mucho ☕</p>
        </div>
      </div>
    </footer>
  );
}
