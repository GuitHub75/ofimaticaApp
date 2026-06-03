import clsx from 'clsx';
import { Lesson } from '@/data/curriculum';

const STYLES: Record<Lesson['kind'], { label: string; cls: string }> = {
  clase: { label: 'Clase', cls: 'bg-brand-500/10 border-brand-500/30 text-brand-300' },
  contenido: { label: 'Contenido', cls: 'bg-purple-500/10 border-purple-500/30 text-purple-300' },
  practica: { label: 'Práctica', cls: 'bg-amber-500/10 border-amber-500/30 text-amber-300' },
  examen: { label: 'Examen', cls: 'bg-rose-500/10 border-rose-500/30 text-rose-300' },
  evaluacion: { label: 'Evaluación final', cls: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' },
};

export function KindBadge({ kind }: { kind: Lesson['kind'] }) {
  const s = STYLES[kind];
  return <span className={clsx('badge border', s.cls)}>{s.label}</span>;
}
