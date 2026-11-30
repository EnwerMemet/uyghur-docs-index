'use client';

import { ResourceItem } from '@/types/resource';
import CoverFallback from './CoverFallback';

interface ResourceCardProps {
  resource: ResourceItem;
  onSelectCitation: (resource: ResourceItem) => void;
}

export default function ResourceCard({ resource, onSelectCitation }: ResourceCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-700/50 hover:shadow-sm">
      <div>
        {resource.coverImage ? (
          <img
            src={resource.coverImage}
            alt={`Cover or visual preview for ${resource.title}`}
            className="h-44 w-full rounded-lg border border-slate-200 object-cover"
          />
        ) : (
          <CoverFallback
            title={resource.title}
            format={resource.format}
            year={resource.year}
          />
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-md bg-sky-50 px-2.5 py-1 font-semibold text-sky-900 ring-1 ring-sky-200">
            {resource.format}
          </span>
          <span className="rounded-md bg-stone-100 px-2.5 py-1 font-medium text-slate-700">
            {resource.accessType}
          </span>
          {resource.runtimeOrPages && (
            <span className="text-slate-500">{resource.runtimeOrPages}</span>
          )}
        </div>

        <h3 className="mt-3 font-serif text-lg leading-snug font-bold text-slate-900">
          {resource.title}
        </h3>

        {resource.subtitle && (
          <p className="mt-1 text-sm text-slate-600">{resource.subtitle}</p>
        )}

        <p className="mt-2.5 text-xs font-medium text-slate-500">
          {resource.authors.join(', ')} · {resource.publisherOrOutlet} ({resource.year})
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {resource.whyItMatters}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {resource.themes.map((theme) => (
            <span
              key={theme}
              className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {theme}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onSelectCitation(resource)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-stone-50"
        >
          Cite Entry
        </button>

        <a
          href={resource.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-800 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-900"
        >
          <span>View Source</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}