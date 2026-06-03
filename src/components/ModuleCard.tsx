import Link from 'next/link';
import { ArrowUpRight, Clock, BookOpen, Download } from 'lucide-react';
import { Module } from '@/data/curriculum';
import { ModuleIcon } from './ModuleIcon';

interface Props {
  module: Module;
  index: number;
}

export function ModuleCard({ module, index }: Props) {
  const totalDuration = module.lessons.reduce((s, l) => s + l.durationMin, 0);
  const totalResources = module.lessons.reduce((s, l) => s + l.resources.length, 0);
  const hours = Math.round(totalDuration / 60);

  return (
    <Link
      href={`/modulos/${module.slug}`}
      className="card-surface group relative overflow-hidden p-6 sm:p-7"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-50"
        style={{ background: module.accent }}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-white/10"
            style={{ background: `linear-gradient(135deg, ${module.accent}, ${module.accentDark})` }}
          >
            <ModuleIcon name={module.icon} className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">Módulo {module.number}</p>
            <h3 className="font-display text-xl font-bold text-white">{module.tool}</h3>
          </div>
        </div>
        <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      </div>

      <p className="relative mt-4 text-sm leading-relaxed text-ink-300">{module.tagline}</p>

      <p className="relative mt-3 line-clamp-3 text-sm text-ink-400">{module.description}</p>

      <div className="relative mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="badge">
          <BookOpen size={12} /> {module.lessons.length} lecciones
        </span>
        <span className="badge">
          <Clock size={12} /> ~{hours}h
        </span>
        {totalResources > 0 && (
          <span className="badge">
            <Download size={12} /> {totalResources} recursos
          </span>
        )}
      </div>
    </Link>
  );
}
