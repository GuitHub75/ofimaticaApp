'use client';

import { Check, Circle } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import clsx from 'clsx';

interface Props {
  moduleSlug: string;
  lessonSlug: string;
}

export function CompleteToggle({ moduleSlug, lessonSlug }: Props) {
  const { isCompleted, toggleCompleted, hydrated } = useProgress();
  const done = isCompleted(moduleSlug, lessonSlug);

  if (!hydrated) {
    return <div className="h-11 w-44 rounded-full border border-white/5 bg-white/[0.02]" aria-hidden />;
  }

  return (
    <button
      onClick={() => toggleCompleted(moduleSlug, lessonSlug)}
      className={clsx(
        'inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-all',
        done
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
          : 'border-white/10 bg-white/[0.03] text-ink-200 hover:border-white/20 hover:bg-white/[0.06]',
      )}
    >
      {done ? <Check size={16} /> : <Circle size={16} />}
      {done ? 'Lección completada' : 'Marcar como completada'}
    </button>
  );
}
