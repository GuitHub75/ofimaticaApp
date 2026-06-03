'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  src: string;
  title: string;
}

export function LessonViewer({ src, title }: Props) {
  const [loaded, setLoaded] = useState(false);
  const isHtml = src.endsWith('.html');

  if (!isHtml) {
    return (
      <div className="card-surface p-10 text-center">
        <p className="text-ink-300">
          Este material no es una página HTML. Usá el botón de descarga arriba o
          {' '}
          <a href={src} target="_blank" rel="noreferrer" className="text-brand-300 underline">
            abrilo aquí
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/40">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink-950/80 backdrop-blur">
          <div className="flex items-center gap-2 text-sm text-ink-200">
            <Loader2 size={18} className="animate-spin" />
            Cargando clase…
          </div>
        </div>
      )}
      <iframe
        src={src}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className="block h-[80vh] w-full"
      />
    </div>
  );
}
