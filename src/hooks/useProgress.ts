'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'clases-avanza:progress:v1';

type Progress = Record<string, true>;

function loadProgress(): Progress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Progress;
  } catch {
    return {};
  }
}

function key(moduleSlug: string, lessonSlug: string) {
  return `${moduleSlug}/${lessonSlug}`;
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
    const handler = () => setProgress(loadProgress());
    window.addEventListener('storage', handler);
    window.addEventListener('progress-changed', handler as EventListener);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('progress-changed', handler as EventListener);
    };
  }, []);

  const persist = useCallback((next: Progress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('progress-changed'));
    } catch {
      // ignore
    }
  }, []);

  const isCompleted = useCallback(
    (moduleSlug: string, lessonSlug: string) => hydrated && Boolean(progress[key(moduleSlug, lessonSlug)]),
    [progress, hydrated],
  );

  const setCompleted = useCallback(
    (moduleSlug: string, lessonSlug: string, value: boolean) => {
      const next = { ...progress };
      if (value) next[key(moduleSlug, lessonSlug)] = true;
      else delete next[key(moduleSlug, lessonSlug)];
      persist(next);
    },
    [progress, persist],
  );

  const toggleCompleted = useCallback(
    (moduleSlug: string, lessonSlug: string) => {
      setCompleted(moduleSlug, lessonSlug, !isCompleted(moduleSlug, lessonSlug));
    },
    [setCompleted, isCompleted],
  );

  const reset = useCallback(() => persist({}), [persist]);

  const completedCount = Object.keys(progress).length;

  return { isCompleted, setCompleted, toggleCompleted, reset, completedCount, hydrated, progress };
}
