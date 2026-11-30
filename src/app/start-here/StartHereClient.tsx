'use client';

import { useState } from 'react';
import { ResourceItem } from '@/types/resource';
import ResourceCard from '@/components/ResourceCard';
import CitationModal from '@/components/CitationModal';

interface PathGroup {
  title: string;
  summary: string;
  items: ResourceItem[];
}

export default function StartHereClient({ paths }: { paths: PathGroup[] }) {
  const [selectedCitation, setSelectedCitation] = useState<ResourceItem | null>(null);

  return (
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

      <CitationModal
        resource={selectedCitation}
        onClose={() => setSelectedCitation(null)}
      />
    </div>
  );
}