import type { BiList, BiText } from '../types';

export type OrganizationCategory =
  | 'oem-steward'
  | 'historic-developer'
  | 'utility-developer'
  | 'research-institute'
  | 'operator-utility';

export type PioneerDiscipline =
  | 'physics'
  | 'reactor-engineering'
  | 'thermal-hydraulics'
  | 'program-founder'
  | 'safety-design';

export interface IndustrySourceLink {
  label: BiText;
  url: string;
}

export interface IndustryCompany {
  id: string;
  name: string;
  acronym: string;
  country: BiText;
  countryCode: string;
  category: OrganizationCategory;
  categoryLabel: BiText;
  roleTitle: BiText;
  currentStatusClarification: BiText;
  summary: BiText;
  detailedRole: BiText;
  reactorTechnologies: string[];
  foundedYear: string;
  website: string;
  nuclearPageUrl?: string;
  contactEmail: string; // "غير منشور" if not published
  phone: string; // "غير منشور" if not published
  headquarters: BiText;
  secondaryOffice?: BiText;
  keyMilestones: BiList;
  imageUrl?: string;
  imageFallbackUrl?: string;
  imageCaption?: BiText;
  imageCredit?: string;
  imageLicense?: string;
  imageSourceUrl?: string;
  sources: IndustrySourceLink[];
  lastReviewed: string;
  published: boolean;
}

export interface IndustryPioneer {
  id: string;
  name: string;
  arabicName: string;
  lifespan: string;
  country: BiText;
  countryCode: string;
  institution: BiText;
  discipline: PioneerDiscipline;
  disciplineLabel: BiText;
  contributionType: BiText;
  reactorFocus: string[];
  roleSummary: BiText;
  biography: BiText;
  keyContributions: BiList;
  notablePublications: string[];
  photoUrl?: string;
  photoFallbackUrl?: string;
  photoCaption?: BiText;
  photoCredit?: string;
  photoLicense?: string;
  photoSourceUrl?: string;
  photoStatusNote?: BiText;
  sources: IndustrySourceLink[];
  lastReviewed: string;
  published: boolean;
}

export interface IndustryCatalogPayload {
  companies: IndustryCompany[];
  pioneers: IndustryPioneer[];
  lastUpdated: string;
}
