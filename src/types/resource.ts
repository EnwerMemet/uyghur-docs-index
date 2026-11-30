export type ResourceFormat =
  | 'Book'
  | 'Report'
  | 'Investigative Journalism'
  | 'Primary / Legal Document'
  | 'Academic Paper'
  | 'Documentary / Video'
  | 'Podcast';

export type ResourceTheme =
  | 'Detention Camps'
  | 'Forced Labor & Supply Chains'
  | 'High-Tech Surveillance'
  | 'Cultural & Religious Erasure'
  | 'Demographics & Birth Prevention'
  | 'Transnational Repression'
  | 'International Law & Sanctions';

export type EvidenceType =
  | 'Leaked Official Documents'
  | 'Satellite Imagery'
  | 'Survivor Testimony'
  | 'Procurement & Supply Data'
  | 'Legal Analysis'
  | 'Statistical Analysis';

export type AccessType =
  | 'Open Access'
  | 'Paywalled'
  | 'Book / Purchase'
  | 'Free Video / Audio';

export interface CitationFormats {
  apa: string;
  chicago: string;
  bibtex: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisherOrOutlet: string;
  year: number;
  format: ResourceFormat;
  themes: ResourceTheme[];
  evidenceType: EvidenceType[];
  accessType: AccessType;
  whyItMatters: string;
  coverImage?: string;
  sourceUrl: string;
  isEssentialStartHere?: boolean;
  startHerePath?: 'Essential Introductions' | 'Forced Labor & Supply Chains' | 'Primary Leaked Documents';
  runtimeOrPages?: string;
  citation: CitationFormats;
}

export interface FilterState {
  query: string;
  format: ResourceFormat | 'All';
  theme: ResourceTheme | 'All';
  access: AccessType | 'All';
  year: string;
  sortBy: 'essential' | 'newest' | 'oldest';
}

export interface ExternalDatabaseItem {
  id: string;
  name: string;
  organization: string;
  category:
    | 'Victim & Testimony Databases'
    | 'Satellite & Spatial Mapping'
    | 'Primary Document Archives'
    | 'Advocacy & Legal Organizations';
  description: string;
  url: string;
}