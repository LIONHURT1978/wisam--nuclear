import { BiText } from '../types';

export type LibraryCollectionType =
  | 'photos'
  | 'diagrams'
  | 'books'
  | 'research'
  | 'documents';

export type LicenseStatus =
  | 'open-access'
  | 'cc-by'
  | 'public-domain'
  | 'reference-only';

export type ReviewStatus = 'published' | 'pending-review';

export interface LibraryFileMeta {
  storedName: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  sha256: string;
  uploadedAt: string;
}

export interface LibraryItem {
  id: string;
  title: BiText;
  description: BiText;
  collection: LibraryCollectionType;
  categoryId: string;
  subcategory: string;
  country: string;
  reactorName: string;
  reactorType: string;
  componentId?: string;
  authors: string[];
  publisher: string;
  year: number;
  language: 'ar' | 'en' | 'bilingual';
  keywords: string[];
  sourceName: string;
  sourceUrl: string;
  coverUrl?: string;
  file?: LibraryFileMeta;
  licenseStatus: LicenseStatus;
  licenseLabel: string;
  pageCount?: number;
  searchableExcerpt: string;
  featured: boolean;
  reviewStatus: ReviewStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LibraryCategory {
  id: string;
  name: BiText;
  collection: LibraryCollectionType;
}

export interface LibrarySource {
  id: string;
  name: string;
  acronym: string;
  url: string;
  type: string;
  verified: boolean;
}

export interface LibraryReadingList {
  id: string;
  name: string;
  itemIds: string[];
  createdAt: string;
}

export interface LibraryCatalogStats {
  totalItems: number;
  publishedItems: number;
  pendingReview: number;
  featuredCount: number;
  byCollection: Record<LibraryCollectionType, number>;
  byCountry: Record<string, number>;
  totalUploadedFiles: number;
  totalStorageBytes: number;
  backupCount: number;
  adminConfigured: boolean;
  adminSetupRequired: boolean;
}

export const COLLECTION_LABELS: Record<LibraryCollectionType, BiText> = {
  photos: { ar: 'مكتبة الصور النووية', en: 'Nuclear Photo Archive' },
  diagrams: { ar: 'مكتبة المخططات الهندسية', en: 'Engineering Diagrams' },
  books: { ar: 'مكتبة الكتب والمراجع', en: 'Books & Textbooks' },
  research: { ar: 'مكتبة البحوث والدراسات', en: 'Research & Studies' },
  documents: { ar: 'الوثائق والتقارير الدولية', en: 'Documents & Reports' },
};

export const LICENSE_LABELS: Record<LicenseStatus, BiText> = {
  'open-access': { ar: 'وصول مفتوح — يُسمح بالتحميل', en: 'Open Access — Download Permitted' },
  'cc-by': { ar: 'ترخيص المشاع الإبداعي CC BY', en: 'Creative Commons CC BY' },
  'public-domain': { ar: 'ملك عام — يُسمح بالاستخدام', en: 'Public Domain — Free Use' },
  'reference-only': { ar: 'مرجع فقط — رابط الناشر الأصلي', en: 'Reference Only — Publisher Link' },
};
