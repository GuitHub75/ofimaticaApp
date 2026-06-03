import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SearchExperience } from '@/components/SearchExperience';

export const metadata: Metadata = {
  title: 'Buscar contenido',
  description: 'Buscador global de lecciones, temas y recursos del curso Clases Avanza.',
};

export default function BuscarPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Buscar' }]} />

      <div className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">Buscador global</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          ¿Qué querés aprender hoy?
        </h1>
        <p className="mt-3 max-w-2xl text-ink-300">
          Buscá entre todas las lecciones, temas, objetivos y recursos descargables del curso. Filtrá por módulo o por
          tipo de contenido.
        </p>
      </div>

      <SearchExperience />
    </div>
  );
}
