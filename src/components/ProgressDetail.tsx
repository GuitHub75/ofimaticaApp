'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Check, Circle, RotateCcw, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { modules, totalLessons } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';

export function ProgressDetail() {
  const { progress, toggleCompleted, reset, hydrated } = useProgress();
  const [confirming, setConfirming] = useState(false);

  const total = totalLessons();
  const done = Object.keys(progress).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const sections = useMemo(() => {
    return modules.map((m) => {
      const items = m.lessons.map((l) => ({
        lesson: l,
        completed: Boolean(progress[`${m.slug}/${l.slug}`]),
      }));
      const moduleDone = items.filter((i) => i.completed).length;
      return { module: m, items, moduleDone };
    });
  }, [progress]);

  if (!hydrated) {
    return <div className="mt-10 h-64 animate-pulse rounded-2xl bg-white/5" />;
  }

  return (
    <div className="mt-10 space-y-8">
      <div className="card-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display text-3xl font-bold text-white">
              {done} / {total}
            </p>
            <p className="text-sm text-ink-400">{pct}% del curso completado</p>
          </div>
          {done > 0 && (
            <button
              onClick={() => {
                if (confirming) {
                  reset();
                  setConfirming(false);
                } else {
                  setConfirming(true);
                  setTimeout(() => setConfirming(false), 4000);
                }
              }}
              className={clsx(
                'btn-ghost',
                confirming && 'border-rose-500/30 bg-rose-500/10 text-rose-300',
              )}
            >
              <RotateCcw size={14} />
              {confirming ? '¿Confirmás? Borrarás todo' : 'Reiniciar progreso'}
            </button>
          )}
        </div>
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-brand-400 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {sections.map(({ module, items, moduleDone }) => {
        const modPct = items.length ? Math.round((moduleDone / items.length) * 100) : 0;
        return (
          <section key={module.slug} className="card-surface overflow-hidden">
            <div className="flex items-center justify-between gap-4 border-b border-white/5 p-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-400">
                  Módulo {module.number}
                </p>
                <h2 className="font-display text-xl font-semibold text-white">{module.tool}</h2>
              </div>
              <div className="text-right">
                <p className="text-sm text-ink-300">
                  {moduleDone}/{items.length} <span className="text-ink-500">·</span>{' '}
                  <span className="text-emerald-300">{modPct}%</span>
                </p>
                <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${modPct}%`,
                      background: `linear-gradient(90deg, ${module.accent}, ${module.accentDark})`,
                    }}
                  />
                </div>
              </div>
            </div>

            <ul className="divide-y divide-white/5">
              {items.map(({ lesson, completed }) => (
                <li
                  key={lesson.slug}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 hover:bg-white/[0.02]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      onClick={() => toggleCompleted(module.slug, lesson.slug)}
                      className={clsx(
                        'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-colors',
                        completed
                          ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                          : 'border-white/10 text-ink-400 hover:border-white/30',
                      )}
                      aria-label={completed ? 'Marcar como pendiente' : 'Marcar como completada'}
                    >
                      {completed ? <Check size={14} /> : <Circle size={14} />}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={clsx(
                          'truncate font-medium',
                          completed ? 'text-ink-400 line-through' : 'text-white',
                        )}
                      >
                        {String(lesson.number).padStart(2, '0')} · {lesson.title}
                      </p>
                      <p className="truncate text-xs text-ink-500">{lesson.subtitle}</p>
                    </div>
                  </div>
                  <Link
                    href={`/modulos/${module.slug}/${lesson.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 hover:text-brand-200"
                  >
                    Abrir <ArrowRight size={12} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
