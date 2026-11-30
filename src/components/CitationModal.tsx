'use client';

import { useState } from 'react';
import { ResourceItem } from '@/types/resource';

interface CitationModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
}

type CitationStyle = 'apa' | 'chicago' | 'bibtex';

export default function CitationModal({ resource, onClose }: CitationModalProps) {
  const [style, setStyle] = useState<CitationStyle>('apa');
  const [copied, setCopied] = useState(false);

  if (!resource) {
    return null;
  }

  const citationText = resource.citation[style];

  async function handleCopy() {
    if (!resource) return;
    try {
      await navigator.clipboard.writeText(resource.citation[style]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-modal-title"
    >
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-sky-800 uppercase">
              Citation Generator
            </p>
            <h2
              id="citation-modal-title"
              className="mt-1 font-serif text-lg font-bold text-slate-900"
            >
              {resource.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2.5 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            Close
          </button>
        </div>

        <div className="mt-5 flex gap-2 border-b border-slate-200 pb-3">
          {(
            [
              { id: 'apa', label: 'APA' },
              { id: 'chicago', label: 'Chicago' },
              { id: 'bibtex', label: 'BibTeX' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStyle(tab.id);
                setCopied(false);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                style === tab.id
                  ? 'bg-sky-800 text-white'
                  : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-stone-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-800">
          {citationText}
        </pre>

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg bg-sky-800 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-900"
          >
            {copied ? 'Copied to Clipboard' : `Copy ${style.toUpperCase()}`}
          </button>
        </div>
      </div>
    </div>
  );
}