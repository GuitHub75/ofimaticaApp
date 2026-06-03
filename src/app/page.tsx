import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, GraduationCap, Search } from 'lucide-react';
import { modules, totalLessons, totalDurationHours, totalResources } from '@/data/curriculum';
import { ModuleCard } from '@/components/ModuleCard';
import { ProgressSummary } from '@/components/ProgressSummary';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:pt-28 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="badge badge-brand mb-6">
              <Sparkles size={12} />
              <span>Curso completo de ofimática profesional</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Domina las herramientas{' '}
              <span className="text-gradient block sm:inline">esenciales del trabajo</span>
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg text-ink-300 sm:text-xl">
              Cinco módulos. Lecciones interactivas. Recursos descargables. Desde la línea de comandos hasta presentar
              con inteligencia artificial — todo en un solo lugar.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/modulos" className="btn-primary">
                Explorar módulos <ArrowRight size={16} />
              </Link>
              <Link href="/buscar" className="btn-ghost">
                <Search size={16} /> Buscar contenido
              </Link>
            </div>

            <dl className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-4">
              <Stat label="Módulos" value={String(modules.length)} />
              <Stat label="Lecciones" value={String(totalLessons())} />
              <Stat label="Horas" value={`~${totalDurationHours()}`} />
              <Stat label="Recursos" value={`${totalResources()}+`} />
            </dl>
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">El plan de estudios</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              5 módulos diseñados para llevarte de cero a profesional
            </h2>
          </div>
          <Link href="/modulos" className="btn-ghost">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => (
            <ModuleCard key={m.slug} module={m} index={i} />
          ))}
        </div>
      </section>

      {/* Progreso */}
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <ProgressSummary />
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">Cómo aprendemos</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Un método pensado para que sí avances</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            icon={<GraduationCap size={22} />}
            title="Clases con propósito"
            description="Cada lección tiene objetivos claros, secciones bien delimitadas y un quiz al final para verificar que aprendiste."
          />
          <Feature
            icon={<Zap size={22} />}
            title="Práctica inmediata"
            description="Simuladores embebidos, ejercicios descargables y proyectos reales en cada módulo. No solo teoría — herramientas listas para usar."
          />
          <Feature
            icon={<Sparkles size={22} />}
            title="IA como aliada"
            description="El último módulo te muestra cómo integrar inteligencia artificial en tu workflow de forma ética y profesional."
          />
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center bg-ink-950/60 px-6 py-5">
      <dt className="text-xs uppercase tracking-[0.18em] text-ink-400">{label}</dt>
      <dd className="mt-1 font-display text-3xl font-bold text-white">{value}</dd>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card-surface p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/30">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">{description}</p>
    </div>
  );
}
