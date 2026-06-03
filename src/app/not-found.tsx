import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">404</p>
      <h1 className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">No encontramos esa página</h1>
      <p className="mt-4 max-w-md text-ink-300">
        Puede que el enlace esté roto o que la lección haya cambiado de lugar. Volvé al inicio y elegí un módulo desde
        ahí.
      </p>
      <Link href="/" className="btn-primary mt-8">
        <Home size={16} /> Volver al inicio
      </Link>
    </div>
  );
}
