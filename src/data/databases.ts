import { ExternalDatabaseItem } from '@/types/resource';

// Directory of specialized external research databases, mapping tools, and organizations
export const EXTERNAL_DATABASES: ExternalDatabaseItem[] = [
  {
    id: 'xinjiang-victims-database',
    name: 'Xinjiang Victims Database (Shahit.biz)',
    organization: 'Independent Research Collective',
    category: 'Victim & Testimony Databases',
    description:
      'The largest public, searchable database documenting tens of thousands of detained and missing individuals through family testimonies, leaked lists, and official records.',
    url: 'https://shahit.biz/eng/',
  },
  {
    id: 'uyghur-transitional-justice-database',
    name: 'Uyghur Transitional Justice Database (UTJD)',
    organization: 'Norwegian Uyghur Committee',
    category: 'Victim & Testimony Databases',
    description:
      'Documents victim cases, detention facilities, and state officials involved in mass internment to support future accountability and transitional justice proceedings.',
    url: 'https://utjd.org/',
  },
  {
    id: 'aspi-xinjiang-data-project',
    name: 'The Xinjiang Data Project',
    organization: 'Australian Strategic Policy Institute (ASPI)',
    category: 'Satellite & Spatial Mapping',
    description:
      'Interactive geospatial mapping of over 380 suspected detention facilities, demolished mosques, and cultural heritage sites using nighttime light and satellite imagery.',
    url: 'https://xjdp.aspi.org.au/',
  },
  {
    id: 'ubc-xinjiang-documentation-project',
    name: 'Xinjiang Documentation Project',
    organization: 'University of British Columbia (UBC)',
    category: 'Primary Document Archives',
    description:
      'Academic repository of translated PRC state directives, policy white papers, chronological timelines, and terminological glossaries.',
    url: 'https://xinjiang.sppga.ubc.ca/',
  },
  {
    id: 'uyghur-human-rights-project',
    name: 'Uyghur Human Rights Project (UHRP)',
    organization: 'UHRP (Washington, D.C.)',
    category: 'Advocacy & Legal Organizations',
    description:
      'Research-based human rights organization publishing frequent policy briefings on transnational repression, imprisoned intellectuals, and diaspora issues.',
    url: 'https://uhrp.org/',
  },
  {
    id: 'campaign-for-uyghurs',
    name: 'Campaign for Uyghurs (CFU)',
    organization: 'CFU',
    category: 'Advocacy & Legal Organizations',
    description:
      'Advocates for democratic freedoms, women’s rights, and international legislative accountability regarding the Uyghur genocide.',
    url: 'https://campaignforuyghurs.org/',
  },
];