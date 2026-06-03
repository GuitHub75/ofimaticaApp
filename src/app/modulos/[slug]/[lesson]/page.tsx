import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Target, ListChecks, FileBox, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { KindBadge } from '@/components/KindBadge';
import { ResourceCard } from '@/components/ResourceCard';
import { LessonViewer } from '@/components/LessonViewer';
import { CompleteToggle } from '@/components/CompleteToggle';
import { getLesson, modules } from '@/data/curriculum';

interface Props {
  params: { slug: string; lesson: string };
}

export function generateStaticParams() {
  return modules.flatMap((m) => m.lessons.map((l) => ({ slug: m.slug, lesson: l.slug })));
}

export function generateMetadata({ params }: Props): Metadata {
  const result = getLesson(params.slug, params.lesson);
  if (!result) return {};
  const { module: mod, lesson } = result;
  return {
    title: `${lesson.title} · M${mod.number} ${mod.tool}`,
    description: lesson.summary,
  };
}

export default function LessonPage({ params }: Props) {
  const result = getLesson(params.slug, params.lesson);
  if (!result) notFound();
  const { module: mod, lesson } = result;

  const idx = mod.lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? mod.lessons[idx - 1] : null;
  const next = idx < mod.lessons.length - 1 ? mod.lessons[idx + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Módulos', href: '/modulos' },
          { label: mod.tool, href: `/modulos/${mod.slug}` },
          { label: lesson.title },
        ]}
      />

      {/* Hero */}
      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <KindBadge kind={lesson.kind} />
            <span className="badge">
              <Clock size={12} /> {lesson.durationMin} min
            </span>
            <span className="badge">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: mod.accent }}
              />
              Módulo {mod.number} · {mod.tool}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {lesson.title}
          </h1>
          <p className="mt-3 text-lg text-ink-300">{lesson.subtitle}</p>
          <p className="mt-3 max-w-3xl text-ink-400">{lesson.summary}</p>
        </div>
        <CompleteToggle moduleSlug={mod.slug} lessonSlug={lesson.slug} />
      </section>

      {/* Detalles */}
      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        {lesson.objectives.length > 0 && (
          <div className="card-surface p-6">
            <div className="flex items-center gap-2">
              <Target size={18} className="text-brand-300" />
              <h2 className="font-display text-lg font-semibold text-white">Objetivos</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-ink-300">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-400" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="card-surface p-6">
          <div className="flex items-center gap-2">
            <ListChecks size={18} className="text-purple-300" />
            <h2 className="font-display text-lg font-semibold text-white">Contenido</h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-ink-300">
            {lesson.topics.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-400" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-2">
            <FileBox size={18} className="text-emerald-300" />
            <h2 className="font-display text-lg font-semibold text-white">Recursos</h2>
          </div>
          {lesson.resources.length > 0 ? (
            <div className="mt-4 space-y-2">
              {lesson.resources.map((r) => (
                <ResourceCard key={r.href} resource={r} />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-ink-400">Esta lección no requiere recursos descargables adicionales.</p>
          )}
        </div>
      </section>

      {/* Viewer */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-white">Material de la clase</h2>
          <a href={lesson.htmlPath} target="_blank" rel="noreferrer" className="btn-ghost">
            <ExternalLink size={14} /> Abrir en pestaña nueva
          </a>
        </div>
        <LessonViewer src={lesson.htmlPath} title={lesson.title} />
      </section>

      {/* Navegación */}
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/modulos/${mod.slug}/${prev.slug}`}
            className="card-surface group flex items-center gap-3 p-5"
          >
            <ArrowLeft className="h-5 w-5 text-ink-400 transition-transform group-hover:-translate-x-1 group-hover:text-white" />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Anterior</p>
              <p className="truncate font-medium text-white">{prev.title}</p>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/modulos/${mod.slug}/${next.slug}`}
            className="card-surface group flex items-center justify-end gap-3 p-5 text-right"
          >
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Siguiente</p>
              <p className="truncate font-medium text-white">{next.title}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        ) : (
          <Link href={`/modulos/${mod.slug}`} className="card-surface group flex items-center justify-end gap-3 p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Volver al módulo</p>
              <p className="font-medium text-white">{mod.tool}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        )}
      </section>
    </div>
  );
}
