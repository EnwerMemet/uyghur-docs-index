import { ResourceFormat } from '@/types/resource';

interface CoverFallbackProps {
  title: string;
  format: ResourceFormat;
  year: number;
}

export default function CoverFallback({ title, format, year }: CoverFallbackProps) {
  return (
    <div className="flex h-44 w-full flex-col justify-between rounded-lg border border-slate-200 bg-gradient-to-br from-stone-100 via-stone-50 to-sky-50/70 p-4">
      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-sky-900 uppercase">
        <span className="truncate">{format}</span>
        <span className="shrink-0 rounded bg-white/90 px-2 py-0.5 text-slate-700 ring-1 ring-slate-200">
          {year}
        </span>
      </div>

      <p className="line-clamp-3 font-serif text-sm leading-snug font-bold text-slate-900">
        {title}
      </p>

      <div className="flex items-center justify-between border-t border-slate-200/80 pt-2 text-[11px] text-slate-500">
        <span>Outbound Index Entry</span>
        <span>External Source</span>
      </div>
    </div>
  );
}