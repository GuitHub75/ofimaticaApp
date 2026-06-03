'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { modules, totalLessons } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';

export function ProgressSummary() {
  const { completedCount, hydrated, progress } = useProgress();
  const total = totalLessons();
  const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  const perModule = useMemo(() => {
    return modules.map((m) => {
      const done = m.lessons.filter((l) => progress[`${m.slug}/${l.slug}`]).length;
      return { module: m, done };
    });
  }, [progress]);

  return (
    <div className="card-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/30">
            <TrendingUp size={18} />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Tu progreso</h2>
            <p className="mt-1 text-sm text-ink-400">
              {hydrated ? (
                <>
                  {completedCount} de {total} lecciones completadas · <span className="text-emerald-300">{pct}%</span>
                </>
              ) : (
                'Cargando…'
              )}
            </p>
          </div>
        </div>
        <Link href="/progreso" className="btn-ghost">
          Ver detalle <ArrowRight size={14} />
        </Link>
      </div>

      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-brand-400 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {perModule.map(({ module, done }) => {
          const modPct = module.lessons.length ? Math.round((done / module.lessons.length) * 100) : 0;
          return (
            <Link
              key={module.slug}
              href={`/modulos/${module.slug}`}
              className="group rounded-lg border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-white/20"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">M{module.number}</p>
              <p className="mt-0.5 truncate text-sm font-medium text-white">{module.tool}</p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${modPct}%`,
                    background: `linear-gradient(90deg, ${module.accent}, ${module.accentDark})`,
                  }}
                />
              </div>
              <p className="mt-1 text-[11px] text-ink-400">
                {done}/{module.lessons.length}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
