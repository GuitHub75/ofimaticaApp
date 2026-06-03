import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ModuleCard } from '@/components/ModuleCard';
import { modules } from '@/data/curriculum';

export const metadata: Metadata = {
  title: 'Todos los módulos',
  description: 'Explora los 5 módulos del curso Clases Avanza: CMD, Word, Access, Excel y PowerPoint con IA.',
};

export default function ModulosPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Módulos' }]} />

      <div className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">El plan de estudios completo</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Todos los módulos</h1>
        <p className="mt-3 max-w-2xl text-ink-300">
          Cada módulo es una unidad temática completa con clases, ejercicios prácticos y un proyecto integrador. Podés
          tomarlos en orden o saltar directo al que necesites.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m, i) => (
          <ModuleCard key={m.slug} module={m} index={i} />
        ))}
      </div>
    </div>
  );
}
