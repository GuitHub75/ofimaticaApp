'use client';

import Link from 'next/link';
import { Clock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Lesson, Module } from '@/data/curriculum';
import { KindBadge } from './KindBadge';
import { useProgress } from '@/hooks/useProgress';

interface Props {
  module: Module;
  lesson: Lesson;
}

export function LessonCard({ module, lesson }: Props) {
  const { isCompleted } = useProgress();
  const completed = isCompleted(module.slug, lesson.slug);

  return (
    <Link
      href={`/modulos/${module.slug}/${lesson.slug}`}
      className="card-surface group relative block overflow-hidden p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold text-white ring-1 ring-white/10"
            style={{ background: `linear-gradient(135deg, ${module.accent}, ${module.accentDark})` }}
          >
            {String(lesson.number).padStart(2, '0')}
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-base font-semibold leading-tight text-white sm:text-lg">{lesson.title}</h3>
            <p className="text-xs text-ink-400">{lesson.subtitle}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {completed && (
            <CheckCircle2 size={18} className="text-emerald-400" aria-label="Completada" />
          )}
          <ArrowRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-ink-300">{lesson.summary}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <KindBadge kind={lesson.kind} />
        <span className="badge">
          <Clock size={12} /> {lesson.durationMin} min
        </span>
        {lesson.interactive && (
          <span className="badge badge-brand">
            <Sparkles size={12} /> Interactiva
          </span>
        )}
        {lesson.resources.length > 0 && (
          <span className="badge">{lesson.resources.length} recursos</span>
        )}
      </div>
    </Link>
  );
}
