import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-sm text-ink-400" aria-label="Migas de pan">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} className="inline-flex items-center gap-1.5">
            {item.href && !last ? (
              <Link href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span className={last ? 'text-ink-200' : ''}>{item.label}</span>
            )}
            {!last && <ChevronRight className="h-3.5 w-3.5 text-ink-500" />}
          </span>
        );
      })}
    </nav>
  );
}
