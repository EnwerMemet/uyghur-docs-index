'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RESOURCES } from '@/data/resources';
import { ResourceItem } from '@/types/resource';
import ResourceCard from '@/components/ResourceCard';
import CitationModal from '@/components/CitationModal';

export default function StartHerePage() {
  const [selectedCitation, setSelectedCitation] = useState<ResourceItem | null>(null);

  const paths = [
    {
      title: 'Essential Introductions',
      summary: 'Foundational books, UN assessments, and documentaries to build baseline context.',
      items: RESOURCES.filter((r) => r.startHerePath === 'Essential Introductions'),
    },
    {
      title: 'Forced Labor & Supply Chains',
      summary: 'Investigations into state-sponsored labor transfers, surveillance tech, and global supply chains.',
      items: RESOURCES.filter((r) => r.startHerePath === 'Forced Labor & Supply Chains'),
    },
    {
      title: 'Primary Leaked Documents',
      summary: 'Internal police files, leaked records, and direct primary-source documentation.',
      items: RESOURCES.filter((r) => r.startHerePath === 'Primary Leaked Documents'),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-sky-800 uppercase">
          Guided Entry Points
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900">
          Start Here &amp; Research Paths
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Structured reading tracks for students, researchers, journalists, and policymakers exploring Uyghur documentation without getting lost in unverified claims.
        </p>
        <div className="mt-5">
          <Link
            href="/"
            className="text-sm font-semibold text-sky-800 hover:underline"
          >
            ← Back to Full Index
          </Link>
        </div>
      </section>

      <div className="space-y-12">
        {paths.map((group) => (
          <section key={group.title} className="space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                {group.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{group.summary}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onSelectCitation={(item) => setSelectedCitation(item)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <CitationModal
        resource={selectedCitation}
        onClose={() => setSelectedCitation(null)}
      />
    </main>
  );
}