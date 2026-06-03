import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookOpen, Clock, Download, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { LessonCard } from '@/components/LessonCard';
import { ModuleIcon } from '@/components/ModuleIcon';
import { getModuleBySlug, modules } from '@/data/curriculum';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const mod = getModuleBySlug(params.slug);
  if (!mod) return {};
  return {
    title: `Módulo ${mod.number}: ${mod.tool}`,
    description: mod.description,
  };
}

export default function ModulePage({ params }: Props) {
  const mod = getModuleBySlug(params.slug);
  if (!mod) notFound();

  const totalMin = mod.lessons.reduce((s, l) => s + l.durationMin, 0);
  const totalResources = mod.lessons.reduce((s, l) => s + l.resources.length, 0);
  const interactive = mod.lessons.filter((l) => l.interactive).length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Módulos', href: '/modulos' },
          { label: `M${mod.number} · ${mod.tool}` },
        ]}
      />

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-white/10">
        <div
          className="absolute inset-0 opacity-25"
          style={{ background: `radial-gradient(at 70% 0%, ${mod.accent}, transparent 60%)` }}
        />
        <div className="relative p-8 sm:p-12">
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ring-white/10"
              style={{ background: `linear-gradient(135deg, ${mod.accent}, ${mod.accentDark})` }}
            >
              <ModuleIcon name={mod.icon} className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-300">Módulo {mod.number}</p>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{mod.tool}</h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-lg text-ink-200">{mod.tagline}</p>
          <p className="mt-3 max-w-3xl text-ink-300">{mod.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="badge">
              <BookOpen size={13} /> {mod.lessons.length} lecciones
            </span>
            <span className="badge">
              <Clock size={13} /> ~{Math.round(totalMin / 60)} horas
            </span>
            {totalResources > 0 && (
              <span className="badge">
                <Download size={13} /> {totalResources} recursos descargables
              </span>
            )}
            {interactive > 0 && (
              <span className="badge badge-brand">
                <Sparkles size={13} /> {interactive} clases interactivas
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Lecciones */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-white">Lecciones</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {mod.lessons.map((l) => (
            <LessonCard key={l.slug} module={mod} lesson={l} />
          ))}
        </div>
      </section>
    </div>
  );
}
