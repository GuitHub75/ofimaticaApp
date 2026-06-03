import { Terminal, FileText, Database, Sheet, Presentation, BookOpen } from 'lucide-react';

const icons = {
  Terminal,
  FileText,
  Database,
  Sheet,
  Presentation,
  BookOpen,
} as const;

interface Props {
  name: string;
  className?: string;
}

export function ModuleIcon({ name, className }: Props) {
  const Icon = (icons as Record<string, typeof Terminal>)[name] ?? BookOpen;
  return <Icon className={className} />;
}
