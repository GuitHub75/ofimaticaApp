'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { modules } from '@/data/curriculum';
import clsx from 'clsx';

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/modulos', label: 'Módulos' },
    { href: '/buscar', label: 'Buscar' },
    { href: '/progreso', label: 'Mi progreso' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-gradient-to-br from-brand-400 to-purple-500 ring-1 ring-white/10">
            <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold text-ink-950">
              CA
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-white">Clases Avanza</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-400">Ofimática Pro</span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'rounded-full px-4 py-2 text-sm transition-colors',
                  active ? 'bg-white/10 text-white' : 'text-ink-300 hover:bg-white/5 hover:text-white',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/buscar" className="btn-ghost hidden md:inline-flex" aria-label="Buscar">
            <Search size={16} />
            <span className="text-ink-300">Buscar contenido…</span>
            <kbd className="ml-2 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-ink-400">⌘K</kbd>
          </Link>
          <button
            className="rounded-lg p-2 text-ink-200 hover:bg-white/5 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/5 px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink-200 hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-white/5" />
            {modules.map((m) => (
              <Link
                key={m.slug}
                href={`/modulos/${m.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink-300 hover:bg-white/5"
              >
                <span className="font-mono text-xs text-ink-400">M{m.number}</span>
                <span className="ml-2">{m.tool}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
