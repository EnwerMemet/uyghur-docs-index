'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  AccessType,
  FilterState,
  ResourceFormat,
  ResourceItem,
  ResourceTheme,
} from '@/types/resource';
import {
  DEFAULT_FILTERS,
  filterAndSortResources,
  getUniqueYears,
} from '@/lib/filterUtils';
import ResourceCard from './ResourceCard';
import CitationModal from './CitationModal';

interface CatalogExplorerProps {
  resources: ResourceItem[];
  initialFormat?: ResourceFormat | 'All';
  initialTheme?: ResourceTheme | 'All';
  heading?: string;
  description?: string;
}

const FORMAT_OPTIONS: Array<ResourceFormat | 'All'> = [
  'All',
  'Book',
  'Report',
  'Investigative Journalism',
  'Primary / Legal Document',
  'Academic Paper',
  'Documentary / Video',
  'Podcast',
];

const THEME_OPTIONS: Array<ResourceTheme | 'All'> = [
  'All',
  'Detention Camps',
  'Forced Labor & Supply Chains',
  'High-Tech Surveillance',
  'Cultural & Religious Erasure',
  'Demographics & Birth Prevention',
  'Transnational Repression',
  'International Law & Sanctions',
];

const ACCESS_OPTIONS: Array<AccessType | 'All'> = [
  'All',
  'Open Access',
  'Book / Purchase',
  'Free Video / Audio',
  'Paywalled',
];

export default function CatalogExplorer({
  resources,
  initialFormat = 'All',
  initialTheme = 'All',
  heading = 'Indexed Sources & Evidence',
  description = 'Filter by format, core theme, access model, or publication year. All entries link out to external publishers and archives.',
}: CatalogExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<FilterState>(() => ({
    query: searchParams.get('q') ?? '',
    format: (searchParams.get('format') as ResourceFormat | 'All') || initialFormat,
    theme: (searchParams.get('theme') as ResourceTheme | 'All') || initialTheme,
    access: (searchParams.get('access') as AccessType | 'All') || 'All',
    year: searchParams.get('year') ?? 'All',
    sortBy:
      (searchParams.get('sort') as FilterState['sortBy']) || DEFAULT_FILTERS.sortBy,
  }));

  const [selectedCitation, setSelectedCitation] = useState<ResourceItem | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.query.trim()) params.set('q', filters.query.trim());
    if (filters.format !== 'All') params.set('format', filters.format);
    if (filters.theme !== 'All') params.set('theme', filters.theme);
    if (filters.access !== 'All') params.set('access', filters.access);
    if (filters.year !== 'All') params.set('year', filters.year);
    if (filters.sortBy !== DEFAULT_FILTERS.sortBy) params.set('sort', filters.sortBy);

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [filters, pathname, router]);

  const years = useMemo(() => getUniqueYears(resources), [resources]);
  const filteredResources = useMemo(
    () => filterAndSortResources(resources, filters),
    [resources, filters]
  );

  function resetFilters() {
    setFilters({
      ...DEFAULT_FILTERS,
      format: initialFormat,
      theme: initialTheme,
    });
  }

  return (
    <section aria-labelledby="catalog-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="catalog-heading"
            className="font-serif text-2xl font-bold text-slate-900"
          >
            {heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
        <p className="text-xs font-semibold text-slate-500">
          Showing {filteredResources.length} of {resources.length} entries
        </p>
      </div>

      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label htmlFor="catalog-search" className="block text-xs font-semibold text-slate-700">
            Search titles, authors, or topics
          </label>
          <input
            id="catalog-search"
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
            placeholder="e.g. Zenz, forced labor, police files..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="catalog-format" className="block text-xs font-semibold text-slate-700">
            Format
          </label>
          <select
            id="catalog-format"
            value={filters.format}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                format: e.target.value as ResourceFormat | 'All',
              }))
            }
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
          >
            {FORMAT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Formats' : opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="catalog-theme" className="block text-xs font-semibold text-slate-700">
            Theme
          </label>
          <select
            id="catalog-theme"
            value={filters.theme}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                theme: e.target.value as ResourceTheme | 'All',
              }))
            }
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
          >
            {THEME_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Themes' : opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="catalog-access" className="block text-xs font-semibold text-slate-700">
            Access
          </label>
          <select
            id="catalog-access"
            value={filters.access}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                access: e.target.value as AccessType | 'All',
              }))
            }
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
          >
            {ACCESS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Access Types' : opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="catalog-sort" className="block text-xs font-semibold text-slate-700">
            Year &amp; Order
          </label>
          <div className="mt-1 flex gap-1.5">
            <select
              id="catalog-year"
              aria-label="Filter by year"
              value={filters.year}
              onChange={(e) => setFilters((prev) => ({ ...prev, year: e.target.value }))}
              className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
            >
              <option value="All">Years</option>
              {years.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>

            <select
              id="catalog-sort"
              aria-label="Sort entries"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as FilterState['sortBy'],
                }))
              }
              className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
            >
              <option value="essential">Curated</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {filteredResources.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-serif text-base font-bold text-slate-900">
            No matching entries found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search query or adjusting the format and theme filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-sky-800 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-900"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onSelectCitation={(item) => setSelectedCitation(item)}
            />
          ))}
        </div>
      )}

      <CitationModal
        resource={selectedCitation}
        onClose={() => setSelectedCitation(null)}
      />
    </section>
  );
}