export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export interface BiText {
  ar: string;
  en: string;
}

export interface BiList {
  ar: string[];
  en: string[];
}

export type SectionId =
  | 'overview'
  | 'types'
  | 'countries'
  | 'components'
  | 'diagrams'
  | 'virtual-lab'
  | 'fuel-cycle'
  | 'physics'
  | 'comparison'
  | 'safety'
  | 'gallery'
  | 'library'
  | 'pioneers'
  | 'dimona'
  | 'learn'
  | 'about';

export type LearnTab =
  | 'glossary'
  | 'quizzes'
  | 'qa'
  | 'timeline'
  | 'guides'
  | 'references'
  | 'bookmarks';

export type PhotoCategory =
  | 'station'
  | 'component'
  | 'interior'
  | 'control-room'
  | 'historic'
  | 'research'
  | 'safety'
  | 'schematic';

export interface PhotoRecord {
  id: string;
  url: string;
  fallbackUrl: string;
  localAsset: boolean;
  title: BiText;
  stationName: BiText;
  sectionLabel: BiText;
  country: BiText;
  countryCode: string;
  category: PhotoCategory;
  source: string;
  credit: string;
  license: string;
  year?: string;
  addedDate: string;
  verificationStatus: 'verified' | 'pending';
  dimensions: string;
  caption: BiText;
  sourceUrl: string;
}

export interface ReactorTypeEntry {
  id: string;
  title: BiText;
  shortLabel: BiText;
  classification: BiText;
  moderator: BiText;
  coolant: BiText;
  fuelConcept: BiText;
  vesselType: BiText;
  typicalOutput: string;
  summary: BiText;
  scientificPrinciple: BiText;
  engineeringDetails: BiList;
  historicalContext: BiText;
  keyExamples: BiText;
  advantages: BiList;
  limitations: BiList;
  photoId?: string;
  lastUpdated: string;
}

export type CountryRole = 'originator' | 'adapter' | 'dual' | 'operator' | 'historic';

export interface CountryEntry {
  id: string;
  name: BiText;
  role: CountryRole;
  roleLabel: BiText;
  entryYear: string;
  operatingUnits: string;
  underConstructionOrRefurb: BiText;
  organizations: BiList;
  reactorTypes: BiList;
  keyProjects: {
    name: BiText;
    model: string;
    capacity: string;
    status: BiText;
    notes: BiText;
  }[];
  history: BiText;
  technologyDistinction: BiText;
  currentStatus: BiText;
  photoId?: string;
  lastUpdated: string;
}

export interface ReactorComponentEntry {
  id: string;
  code: string;
  name: BiText;
  englishTechnicalName: string;
  subsystem: 'core' | 'primary' | 'secondary' | 'control' | 'safety';
  subsystemLabel: BiText;
  location: BiText;
  primaryFunction: BiText;
  operatingPrinciple: BiText;
  materials: BiText;
  safetySignificance: BiText;
  educationalFailureModes: BiList;
  comparisonOtherReactors: BiText;
  nominalSpecs: { label: BiText; value: string }[];
  relatedComponentIds: string[];
  photoId?: string;
  photoNote?: BiText;
  diagramType: string;
  lastUpdated: string;
}

export interface DiagramEntry {
  id: string;
  title: BiText;
  category: BiText;
  summary: BiText;
  keyLabels: BiList;
  engineeringNote: BiText;
  sourceBasis: string;
  lastUpdated: string;
}

export interface FuelCycleStage {
  id: string;
  stepNumber: number;
  title: BiText;
  phase: 'front-end' | 'in-core' | 'back-end';
  phaseLabel: BiText;
  summary: BiText;
  scientificPrinciple: BiText;
  safetyAndPolicyNote: BiText;
  canduNote: BiText;
}

export interface PhysicsTopic {
  id: string;
  title: BiText;
  equation?: string;
  equationLabel?: BiText;
  summary: BiText;
  detailedExplanation: BiText;
  keyTakeaways: BiList;
  variables?: { symbol: string; meaning: BiText }[];
}

export interface ComparisonRow {
  typeId: string;
  name: BiText;
  acronym: string;
  moderator: BiText;
  coolant: BiText;
  fuelConcept: BiText;
  designArchitecture: BiText;
  civilApplications: BiText;
  advantages: BiList;
  limitations: BiList;
  safetyRequirements: BiText;
  neutronEconomyScore: number;
  fuelFlexibilityScore: number;
  powerDensityScore: number;
  thermalEfficiencyRange: string;
  onlineRefuelling: BiText;
}

export interface SafetyTopic {
  id: string;
  title: BiText;
  category: BiText;
  summary: BiText;
  principles: BiList;
  hwrSpecifics: BiText;
  referenceStandard: string;
}

export interface HistoricalEvent {
  year: string;
  title: BiText;
  country: BiText;
  description: BiText;
  significance: BiText;
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  termAr: string;
  symbol?: string;
  category: 'physics' | 'engineering' | 'fuel' | 'safety' | 'institutions';
  definition: BiText;
}

export interface QuizQuestion {
  id: string;
  question: BiText;
  options: { ar: string; en: string }[];
  correctIndex: number;
  explanation: BiText;
}

export interface QuizChapter {
  id: string;
  title: BiText;
  description: BiText;
  questions: QuizQuestion[];
}

export interface BookmarkItem {
  id: string;
  section: SectionId;
  itemId?: string;
  title: BiText;
  category: BiText;
  savedAt: string;
}
