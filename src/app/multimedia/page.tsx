'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RESOURCES } from '@/data/resources';
import { ResourceItem } from '@/types/resource';
import ResourceCard from '@/components/ResourceCard';
import CitationModal from '@/components/CitationModal';

export default function MultimediaPage() {
  const [selectedCitation, setSelectedCitation] = useState<ResourceItem | null>(null);

  const mediaItems = RESOURCES.filter(
    (item) => item.format === 'Documentary / Video' || item.format === 'Podcast'
  );

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-sky-800 uppercase">
          Visual &amp; Audio Reporting
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900">
          Multimedia &amp; Documentaries
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Investigative films, broadcast documentaries, and audio reporting that pair testimony and field footage with wider reporting on detention, surveillance, and diaspora life.
        </p>
        <div className="mt-5">
          <Link href="/" className="text-sm font-semibold text-sky-800 hover:underline">
            ← Back to Full Index
          </Link>
        </div>
      </section>

      {mediaItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No multimedia entries in the current seed set. Add items with format{' '}
          <code className="font-mono text-xs">Documentary / Video</code> or{' '}
          <code className="font-mono text-xs">Podcast</code> in{' '}
          <code className="font-mono text-xs">src/data/resources.ts</code>.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mediaItems.map((item) => (
            <ResourceCard
              key={item.id}
              resource={item}
              onSelectCitation={(res) => setSelectedCitation(res)}
            />
          ))}
        </div>
      )}

      <CitationModal
        resource={selectedCitation}
        onClose={() => setSelectedCitation(null)}
      />
    </main>
  );
}