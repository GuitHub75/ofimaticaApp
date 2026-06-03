import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProgressDetail } from '@/components/ProgressDetail';

export const metadata: Metadata = {
  title: 'Mi progreso',
  description: 'Seguimiento de tu avance en cada módulo del curso.',
};

export default function ProgresoPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Mi progreso' }]} />

      <div className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">Tu camino</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Mi progreso</h1>
        <p className="mt-3 max-w-2xl text-ink-300">
          Tu avance se guarda en este navegador. Marcá una lección como completada desde su página para actualizarla
          aquí.
        </p>
      </div>

      <ProgressDetail />
    </div>
  );
}
