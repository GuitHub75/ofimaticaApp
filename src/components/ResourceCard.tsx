import { Download, FileText, FileSpreadsheet, FileImage, FileType } from 'lucide-react';
import { Resource } from '@/data/curriculum';

const TYPE_META: Record<Resource['type'], { label: string; tint: string; Icon: typeof FileText }> = {
  docx: { label: 'Word', tint: 'text-blue-300', Icon: FileText },
  doc: { label: 'Word', tint: 'text-blue-300', Icon: FileText },
  xlsx: { label: 'Excel', tint: 'text-emerald-300', Icon: FileSpreadsheet },
  xls: { label: 'Excel', tint: 'text-emerald-300', Icon: FileSpreadsheet },
  csv: { label: 'CSV', tint: 'text-emerald-300', Icon: FileSpreadsheet },
  pdf: { label: 'PDF', tint: 'text-rose-300', Icon: FileType },
  pptx: { label: 'PowerPoint', tint: 'text-orange-300', Icon: FileImage },
};

export function ResourceCard({ resource }: { resource: Resource }) {
  const meta = TYPE_META[resource.type];
  const { Icon } = meta;
  return (
    <a
      href={resource.href}
      download
      className="card-surface group flex items-center gap-3 p-4 transition-colors"
    >
      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 ${meta.tint}`}>
        <Icon size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-white">{resource.name}</p>
        {resource.description && (
          <p className="mt-0.5 line-clamp-1 text-xs text-ink-400">{resource.description}</p>
        )}
        <p className="mt-0.5 text-[11px] uppercase tracking-wider text-ink-500">{meta.label}</p>
      </div>
      <Download className="h-4 w-4 flex-shrink-0 text-ink-400 transition-colors group-hover:text-white" />
    </a>
  );
}
