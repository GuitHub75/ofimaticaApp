'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { Search, X } from 'lucide-react';
import clsx from 'clsx';
import { modules, Lesson, Module } from '@/data/curriculum';
import { KindBadge } from './KindBadge';

interface IndexEntry {
  id: string;
  module: Module;
  lesson: Lesson;
  searchable: string;
}

const KINDS = [
  { value: 'all', label: 'Todo' },
  { value: 'clase', label: 'Clases' },
  { value: 'contenido', label: 'Contenido' },
  { value: 'practica', label: 'Práctica' },
  { value: 'examen', label: 'Examen' },
  { value: 'evaluacion', label: 'Evaluación' },
] as const;

export function SearchExperience() {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [kindFilter, setKindFilter] = useState<string>('all');

  const index = useMemo<IndexEntry[]>(() => {
    return modules.flatMap((m) =>
      m.lessons.map((l) => ({
        id: `${m.slug}/${l.slug}`,
        module: m,
        lesson: l,
        searchable: [
          l.title,
          l.subtitle,
          l.summary,
          l.objectives.join(' '),
          l.topics.join(' '),
          l.resources.map((r) => r.name).join(' '),
          m.tool,
          m.title,
        ].join(' '),
      })),
    );
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(index, {
        keys: ['searchable'],
        threshold: 0.35,
        ignoreLocation: true,
        includeScore: true,
      }),
    [index],
  );

  const filtered = useMemo(() => {
    let base: IndexEntry[];
    if (!query.trim()) base = index;
    else base = fuse.search(query).map((r) => r.item);

    return base.filter((entry) => {
      if (moduleFilter !== 'all' && entry.module.slug !== moduleFilter) return false;
      if (kindFilter !== 'all' && entry.lesson.kind !== kindFilter) return false;
      return true;
    });
  }, [query, fuse, index, moduleFilter, kindFilter]);

  return (
    <div className="mt-8">
      <div className="card-surface p-2">
        <label className="flex items-center gap-3 px-3">
          <Search size={18} className="text-ink-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscá temas, fórmulas, recursos..."
            className="flex-1 border-0 bg-transparent py-3 text-base text-white outline-none placeholder:text-ink-500"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-ink-400 hover:text-white" aria-label="Limpiar">
              <X size={16} />
            </button>
          )}
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-ink-400">Módulo:</span>
        <FilterPill active={moduleFilter === 'all'} onClick={() => setModuleFilter('all')}>
          Todos
        </FilterPill>
        {modules.map((m) => (
          <FilterPill
            key={m.slug}
            active={moduleFilter === m.slug}
            onClick={() => setModuleFilter(m.slug)}
            color={m.accent}
          >
            M{m.number} {m.tool}
          </FilterPill>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-ink-400">Tipo:</span>
        {KINDS.map((k) => (
          <FilterPill key={k.value} active={kindFilter === k.value} onClick={() => setKindFilter(k.value)}>
            {k.label}
          </FilterPill>
        ))}
      </div>

      <div className="mt-8">
        <p className="mb-4 text-sm text-ink-400">
          {filtered.length} resultado{filtered.length === 1 ? '' : 's'}
          {query ? ` para "${query}"` : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-ink-300">No encontramos lecciones que coincidan con tu búsqueda.</p>
            <p className="mt-2 text-sm text-ink-500">Probá con otras palabras clave o cambiá los filtros.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {filtered.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/modulos/${entry.module.slug}/${entry.lesson.slug}`}
                  className="card-surface group block p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1"
                      style={{
                        background: `${entry.module.accent}1a`,
                        color: entry.module.accent,
                        boxShadow: `inset 0 0 0 1px ${entry.module.accent}40`,
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: entry.module.accent }} />
                      {entry.module.tool}
                    </span>
                    <KindBadge kind={entry.lesson.kind} />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {entry.lesson.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-300">{entry.lesson.subtitle}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-400">{entry.lesson.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
  color,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'border-white/30 bg-white/10 text-white'
          : 'border-white/5 bg-white/[0.02] text-ink-300 hover:border-white/20 hover:text-white',
      )}
      style={active && color ? { borderColor: `${color}80`, background: `${color}1a`, color } : undefined}
    >
      {children}
    </button>
  );
}
