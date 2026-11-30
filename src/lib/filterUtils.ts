import { FilterState, ResourceItem } from '@/types/resource';

export const DEFAULT_FILTERS: FilterState = {
  query: '',
  format: 'All',
  theme: 'All',
  access: 'All',
  year: 'All',
  sortBy: 'essential',
};

export function filterAndSortResources(
  resources: ResourceItem[],
  filters: FilterState
): ResourceItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = resources.filter((item) => {
    if (filters.format !== 'All' && item.format !== filters.format) {
      return false;
    }
    if (filters.theme !== 'All' && !item.themes.includes(filters.theme)) {
      return false;
    }
    if (filters.access !== 'All' && item.accessType !== filters.access) {
      return false;
    }
    if (filters.year !== 'All' && String(item.year) !== filters.year) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const searchableBlob = [
        item.title,
        item.subtitle ?? '',
        item.authors.join(' '),
        item.publisherOrOutlet,
        item.whyItMatters,
        item.themes.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableBlob.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'newest') {
      return b.year - a.year;
    }
    if (filters.sortBy === 'oldest') {
      return a.year - b.year;
    }
    const aEssential = a.isEssentialStartHere ? 1 : 0;
    const bEssential = b.isEssentialStartHere ? 1 : 0;
    if (bEssential !== aEssential) {
      return bEssential - aEssential;
    }
    return b.year - a.year;
  });
}

export function getUniqueYears(resources: ResourceItem[]): number[] {
  return Array.from(new Set(resources.map((r) => r.year))).sort((a, b) => b - a);
}
