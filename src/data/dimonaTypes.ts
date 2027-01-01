import type { BiText } from '../types';

export type EpistemicLevel = 'verified-fact' | 'assessment' | 'unconfirmed';

export interface DimonaTimelineEvent {
  id: string;
  year: string;
  title: BiText;
  description: BiText;
  epistemicLevel: EpistemicLevel;
  sourceRef: string;
}

export interface DimonaFigure {
  id: string;
  name: string;
  arabicName: string;
  lifespan: string;
  roleCategory: 'political' | 'scientific' | 'whistleblower';
  roleLabel: BiText;
  nationality: BiText;
  summary: BiText;
  biography: BiText;
  historicalContribution: BiText;
  photoUrl?: string;
  photoFallbackUrl?: string;
  photoCaption?: BiText;
  photoCredit?: string;
  photoLicense?: string;
  photoSourceUrl?: string;
  sourceUrl: string;
  published: boolean;
}

export interface DimonaGalleryItem {
  id: string;
  title: BiText;
  category: 'site-imagery' | 'figures-history' | 'comparative-hwr' | 'map';
  categoryLabel: BiText;
  isActualDimona: boolean;
  date: string;
  url: string;
  fallbackUrl?: string;
  description: BiText;
  sourceName: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface DimonaReference {
  id: string;
  title: BiText;
  author: string;
  organization: string;
  year: string;
  type: 'report' | 'archive' | 'un-iaea' | 'academic' | 'policy';
  summary: BiText;
  url: string;
  pdfUrl?: string;
  epistemicNote: BiText;
}

export interface DimonaGlossaryItem {
  termEn: string;
  termAr: string;
  definition: BiText;
}

export interface DimonaComparisonRow {
  criterion: BiText;
  irr2: BiText;
  candu: BiText;
  indianPhwr: BiText;
  lwr: BiText;
}

export interface DimonaStoreData {
  timeline: DimonaTimelineEvent[];
  figures: DimonaFigure[];
  gallery: DimonaGalleryItem[];
  references: DimonaReference[];
  glossary: DimonaGlossaryItem[];
  comparison: DimonaComparisonRow[];
  lastUpdated: string;
}
