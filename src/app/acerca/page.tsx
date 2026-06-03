import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { modules, totalLessons, totalDurationHours, totalResources } from '@/data/curriculum';

export const metadata: Metadata = {
  title: 'Sobre el curso',
  description: 'Qué incluye Clases Avanza, a quién está dirigido y cómo aprovecharlo al máximo.',
};

export default function AcercaPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 lg:px-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sobre el curso' }]} />

      <article className="prose prose-invert mt-6 max-w-none">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">El curso</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Sobre Clases Avanza</h1>

        <p className="mt-6 text-lg text-ink-300">
          Un curso completo de ofimática profesional pensado para que avances en serio. Cinco módulos, contenido
          autocontenido y herramientas listas para usar — todo organizado para que aprendas haciendo.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Módulos" value={String(modules.length)} />
          <Stat label="Lecciones" value={String(totalLessons())} />
          <Stat label="Horas" value={`~${totalDurationHours()}`} />
          <Stat label="Recursos" value={`${totalResources()}+`} />
        </div>

        <h2 className="mt-12 font-display text-2xl font-semibold text-white">¿Qué vas a aprender?</h2>
        <ul className="mt-4 space-y-3">
          {modules.map((m) => (
            <li key={m.slug} className="card-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-400">
                    Módulo {m.number}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">{m.tool}</h3>
                  <p className="mt-1 text-sm text-ink-300">{m.tagline}</p>
                </div>
                <Link
                  href={`/modulos/${m.slug}`}
                  className="inline-flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200"
                >
                  Ver <ArrowRight size={14} />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-display text-2xl font-semibold text-white">Cómo aprovecharlo</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-300">
          <li>Hacé las lecciones en orden si recién empezás. La progresión es deliberada.</li>
          <li>Descargá los recursos y trabajá con ellos en tu propia computadora.</li>
          <li>Marcá las lecciones como completadas para llevar tu progreso.</li>
          <li>Usá el buscador cuando ya tengas idea y quieras volver a algo específico.</li>
        </ul>

        <h2 className="mt-12 font-display text-2xl font-semibold text-white">Detalles técnicos</h2>
        <p className="mt-2 text-ink-300">
          Este portal está construido con Next.js, React y Tailwind CSS. Cada lección embebe su HTML autocontenido
          original. Tu progreso se guarda únicamente en este navegador — no compartimos datos.
        </p>
      </article>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-surface flex flex-col items-center p-4">
      <span className="text-xs uppercase tracking-[0.18em] text-ink-400">{label}</span>
      <span className="mt-1 font-display text-2xl font-bold text-white">{value}</span>
    </div>
  );
}
