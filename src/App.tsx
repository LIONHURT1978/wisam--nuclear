import React, { useEffect, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  Bookmark,
  BookmarkCheck,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowUpRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import {
  BookmarkItem,
  Language,
  LearnTab,
  PhotoRecord,
  SectionId,
  Theme,
} from './types';
import { PHOTO_MAP } from './data/media';
import { REACTOR_TYPES } from './data/reactorTypes';
import { COUNTRIES_DATA } from './data/countries';
import { REACTOR_COMPONENTS } from './data/components';
import {
  COMPARISON_MATRIX,
  FUEL_CYCLE_STAGES,
  SAFETY_TOPICS,
} from './data/knowledge';
import { VerifiedPhoto } from './components/VerifiedPhoto';
import {
  EngineeringSchematicSVG,
  SchematicId,
} from './components/EngineeringDiagrams';
import { VirtualReactorLab } from './components/VirtualReactorLab';
import { PhysicsSection } from './components/PhysicsSection';
import { LearningHub } from './components/LearningHub';
import { NuclearDigitalLibrary } from './components/NuclearDigitalLibrary';
import { PhotoDatabaseView } from './components/PhotoDatabaseView';
import { AboutPage } from './components/AboutPage';
import { IndustryPioneersPage } from './components/IndustryPioneersPage';
import { DimonaPage } from './components/DimonaPage';
import { SearchModal } from './components/SearchModal';

const BOOKMARKS_KEY = 'wna_bookmarks_v1';
const THEME_KEY = 'wna_theme_v1';
const LANG_KEY = 'wna_lang_v1';

const DIAGRAM_CATALOG: {
  id: SchematicId;
  title: { ar: string; en: string };
  category: { ar: string; en: string };
  summary: { ar: string; en: string };
  basis: string;
}[] = [
  {
    id: 'plant',
    title: { ar: 'مخطط عام لمحطة طاقة نووية تعمل بالماء الثقيل', en: 'General Heavy Water Reactor Power Plant' },
    category: { ar: 'المحطة الكاملة', en: 'Plant Layout' },
    summary: { ar: 'يوضح العزل بين الدائرة الأولية (D₂O داخل الاحتواء) والدائرة الثانوية (H₂O للتوربين والمكثف).', en: 'Illustrates isolation between primary D₂O inside containment and secondary H₂O turbine loop.' },
    basis: 'Original educational schematic based on IAEA TRS-407 / UNENE principles',
  },
  {
    id: 'core',
    title: { ar: 'مقطع توضيحي لقلب المفاعل والكالاندريا', en: 'Reactor Core & Calandria Cross-Section' },
    category: { ar: 'القلب والمهدئ', en: 'Core Geometry' },
    summary: { ar: 'قنوات الوقود الأفقية متعاكسة التدفق، أنابيب الضغط والكالاندريا، الفجوة الغازية الحلقية، وآليات SDS1.', en: 'Horizontal bidirectional channels, pressure/calandria tubes, gas annulus, and vertical rods.' },
    basis: 'Original educational schematic based on CNSC / CANDU public geometry',
  },
  {
    id: 'sg',
    title: { ar: 'رسم توضيحي لمولد البخار (U-Tube)', en: 'Inverted U-Tube Steam Generator' },
    category: { ar: 'نقل الحرارة', en: 'Heat Transfer' },
    summary: { ar: 'مسار الماء الثقيل الساخن داخل أنابيب Incoloy-800 وغليان ماء التغذية العادي وفصل الرطوبة.', en: 'Hot D₂O flow inside Alloy-800 U-tubes boiling lower-pressure H₂O feedwater.' },
    basis: 'Original educational schematic based on IAEA/UNENE engineering texts',
  },
  {
    id: 'moderator',
    title: { ar: 'مخطط منظومة تبريد وتنقية المهدئ', en: 'Moderator Cooling & Purification System' },
    category: { ar: 'منظومة المهدئ', en: 'Moderator Loop' },
    summary: { ar: 'إزالة ~5% من حرارة القلب عند ~70°م عبر المبادل الحراري ومياه الخدمة ووحدات إعادة الاتحاد.', en: 'Low-pressure loop rejecting ~5% of core heat to service water with D₂/O₂ recombiners.' },
    basis: 'Original educational schematic based on CANDU public safety manuals',
  },
  {
    id: 'control',
    title: { ar: 'مخطط أنظمة التحكم والحماية والإيقاف (SDS1 / SDS2)', en: 'Control, Protection & Dual Shutdown Logic' },
    category: { ar: 'السلامة والتحكم', en: 'Control & Safety' },
    summary: { ar: 'الفصل الفيزيائي التام بين حواسيب التحكم التشغيلية ونظامي الإيقاف المستقلين ومنطق 2-out-of-3.', en: 'Strict physical separation between DCCs and diverse SDS1/SDS2 protection systems.' },
    basis: 'Original educational schematic based on CNSC REGDOC-2.5.2 principles',
  },
  {
    id: 'pht',
    title: { ar: 'مخطط منظومة نقل الحرارة الأولية (تكوين رقم 8)', en: 'Primary Heat Transport (Figure-of-Eight Loop)' },
    category: { ar: 'التبريد الأولي', en: 'Primary Coolant' },
    summary: { ar: 'المسار ثنائي المرور للماء الثقيل المضغوط بين القلب ومولدات البخار والضاغط عند ~10 MPa.', en: 'Bidirectional two-pass D₂O loop linking core headers, steam generators, pumps, and pressurizer.' },
    basis: 'Original educational schematic based on IAEA TRS-407 / UNENE PHT principles',
  },
  {
    id: 'rankine',
    title: { ar: 'مخطط الدورة الحرارية الثانوية (دورة رانكين)', en: 'Secondary Thermal Cycle (Rankine Loop)' },
    category: { ar: 'الدورة الحرارية', en: 'Thermal Cycle' },
    summary: { ar: 'تمدد البخار المشبع عبر التوربين عالي ومنخفض الضغط وفاصل الرطوبة والمكثف ومضخة التغذية.', en: 'Saturated steam expansion across HP/LP turbines, moisture separator reheater, condenser, and feed heaters.' },
    basis: 'Original educational schematic (CANDU saturated-steam Rankine cycle)',
  },
  {
    id: 'energy-flow',
    title: { ar: 'مخطط تدفق وتحويل الطاقة من الانشطار إلى الكهرباء', en: 'Energy Conversion Flow (Fission to Grid)' },
    category: { ar: 'تحويل الطاقة', en: 'Energy Flow' },
    summary: { ar: 'مسار الطاقة النووية (~200 MeV) → حرارة D₂O → بخار H₂O → حركة التوربين → المولد الكهربائي (~30–31%).', en: 'Step-by-step flow from UO₂ fission energy to ~30–31% net electrical grid output.' },
    basis: 'Original educational schematic (Rankine Cycle thermodynamics)',
  },
];

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [section, setSection] = useState<SectionId>('overview');
  const [learnTab, setLearnTab] = useState<LearnTab>('glossary');
  const [selectedTypeId, setSelectedTypeId] = useState<string>(REACTOR_TYPES[0].id);
  const [selectedCountryId, setSelectedCountryId] = useState<string>(COUNTRIES_DATA[0].id);
  const [selectedComponentId, setSelectedComponentId] = useState<string>(REACTOR_COMPONENTS[0].id);
  const [selectedFuelStageId, setSelectedFuelStageId] = useState<string>(FUEL_CYCLE_STAGES[0].id);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoRecord | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string>('');
  const [zoomedDiagram, setZoomedDiagram] = useState<(typeof DIAGRAM_CATALOG)[number] | null>(null);
  const [diagramZoom, setDiagramZoom] = useState(100);

  useEffect(() => {
    setLightboxSrc(lightboxPhoto?.url || '');
  }, [lightboxPhoto]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto]);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const isAr = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  const toggleBookmark = (item: Omit<BookmarkItem, 'savedAt'>) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === item.id)) {
        return prev.filter((b) => b.id !== item.id);
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  };

  const isBookmarked = (id: string) => bookmarks.some((b) => b.id === id);

  const navigate = (nextSection: SectionId, itemId?: string) => {
    setSection(nextSection);
    setSidebarOpen(false);
    if (itemId) {
      if (nextSection === 'types') setSelectedTypeId(itemId);
      if (nextSection === 'countries') setSelectedCountryId(itemId);
      if (nextSection === 'components') setSelectedComponentId(itemId);
      if (nextSection === 'fuel-cycle') setSelectedFuelStageId(itemId);
      if (nextSection === 'learn') setLearnTab(itemId as LearnTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCountryByName = (name: string) => {
    const found = COUNTRIES_DATA.find(
      (c) =>
        c.name.en.toLowerCase() === name.toLowerCase() ||
        c.id === name.toLowerCase() ||
        c.name.ar === name,
    );
    navigate('countries', found?.id);
  };

  const navGroups: { label: { ar: string; en: string }; items: { id: SectionId; ar: string; en: string }[] }[] = [
    {
      label: { ar: 'الموسوعة الأساسية', en: 'Core Encyclopedia' },
      items: [
        { id: 'overview', ar: 'الرئيسية والفهرس', en: 'Overview' },
        { id: 'types', ar: 'أنواع مفاعلات الماء الثقيل', en: 'Reactor Types' },
        { id: 'countries', ar: 'الدول المصنعة والمشغلة', en: 'Countries & Fleet' },
        { id: 'components', ar: 'المكونات الهندسية (14)', en: 'Components (14)' },
      ],
    },
    {
      label: { ar: 'المختبر والمخططات', en: 'Engineering & Lab' },
      items: [
        { id: 'virtual-lab', ar: 'المختبر الافتراضي التعليمي', en: 'Virtual Reactor Lab' },
        { id: 'diagrams', ar: 'مكتبة المخططات الهندسية', en: 'Engineering Diagrams' },
        { id: 'physics', ar: 'الفيزياء النووية', en: 'Nuclear Physics' },
        { id: 'fuel-cycle', ar: 'دورة الوقود النووي', en: 'Nuclear Fuel Cycle' },
      ],
    },
    {
      label: { ar: 'السلامة والمقارنة', en: 'Safety & Comparison' },
      items: [
        { id: 'comparison', ar: 'مقارنة المفاعلات', en: 'Reactor Comparison' },
        { id: 'safety', ar: 'السلامة والبيئة', en: 'Safety & Environment' },
        { id: 'gallery', ar: 'معرض الصور الحقيقية', en: 'Photo Gallery' },
      ],
    },
    {
      label: { ar: 'المكتبة والتعلم', en: 'Library & Learning' },
      items: [
        { id: 'library', ar: 'المكتبة النووية الرقمية', en: 'Nuclear Digital Library' },
        { id: 'pioneers', ar: 'الشركات والعلماء والمهندسون', en: 'Industry & Pioneers' },
        { id: 'dimona', ar: 'مفاعل ديمونة (IRR-2)', en: 'Dimona Reactor (IRR-2)' },
        { id: 'learn', ar: 'القاموس والاختبارات والمراجع', en: 'Learning & References' },
        { id: 'about', ar: 'عن الموقع والمؤسس', en: 'About & Founder' },
      ],
    },
  ];

  const activeType = REACTOR_TYPES.find((r) => r.id === selectedTypeId) || REACTOR_TYPES[0];
  const activeCountry = COUNTRIES_DATA.find((c) => c.id === selectedCountryId) || COUNTRIES_DATA[0];
  const activeComponent = REACTOR_COMPONENTS.find((c) => c.id === selectedComponentId) || REACTOR_COMPONENTS[0];
  const activeFuelStage = FUEL_CYCLE_STAGES.find((f) => f.id === selectedFuelStageId) || FUEL_CYCLE_STAGES[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Clean 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-14 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={isAr ? 'فتح القائمة الجانبية' : 'Open navigation menu'}
              className="lg:hidden p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('overview')}
              className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
              dir="ltr"
            >
              WISAM NUCLEAR ACADEMY
            </button>
          </div>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {[
              { id: 'types', ar: 'المفاعلات', en: 'Reactors' },
              { id: 'components', ar: 'المكونات', en: 'Components' },
              { id: 'virtual-lab', ar: 'المختبر', en: 'Virtual Lab' },
              { id: 'library', ar: 'المكتبة الرقمية', en: 'Digital Library' },
              { id: 'countries', ar: 'الدول', en: 'Countries' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id as SectionId)}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  section === item.id
                    ? 'text-sky-700 dark:text-sky-400 border-b-2 border-sky-700 dark:border-sky-400'
                    : ''
                }`}
              >
                {isAr ? item.ar : item.en}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Search) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{isAr ? 'بحث' : 'Search'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Shell: Sidebar + Content */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-4 no-print">
          {/* Language & Theme Controls cleanly housed in Sidebar */}
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setLanguage((l) => (l === 'ar' ? 'en' : 'ar'))}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={isAr ? 'تبديل الوضع الليلي والنهاري' : 'Toggle theme'}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {theme === 'light' ? <Moon className="h-4 w-4 text-slate-700" /> : <Sun className="h-4 w-4 text-amber-400" />}
            </button>
          </div>

          <nav className="flex-1 space-y-6 overflow-y-auto">
            {navGroups.map((group) => (
              <div key={group.label.en}>
                <p className="px-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  {group.label[language]}
                </p>
                <ul className="space-y-0.5">
                  {group.items.map((nav) => {
                    const active = section === nav.id;
                    return (
                      <li key={nav.id}>
                        <button
                          type="button"
                          onClick={() => navigate(nav.id)}
                          className={`w-full rounded-lg px-2.5 py-2 text-start text-xs font-medium transition-colors ${
                            active
                              ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          {isAr ? nav.ar : nav.en}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => navigate('learn', 'bookmarks')}
            className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <Bookmark className="h-3.5 w-3.5" />
              {isAr ? 'مقالاتي المحفوظة' : 'Saved Articles'}
            </span>
            <span className="font-mono tabular-nums">{bookmarks.length}</span>
          </button>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-slate-950/60" onClick={() => setSidebarOpen(false)} />
            <div className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#0B1120] p-5 flex flex-col overflow-y-auto shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold" dir="ltr">WISAM NUCLEAR ACADEMY</span>
                <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center gap-2 py-4 border-b border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setLanguage((l) => (l === 'ar' ? 'en' : 'ar'))}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{isAr ? 'English' : 'العربية'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 p-2"
                >
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
                </button>
              </div>
              <nav className="mt-4 space-y-5">
                {navGroups.map((group) => (
                  <div key={group.label.en}>
                    <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
                      {group.label[language]}
                    </p>
                    <ul className="space-y-1">
                      {group.items.map((nav) => (
                        <li key={nav.id}>
                          <button
                            type="button"
                            onClick={() => navigate(nav.id)}
                            className={`w-full rounded-lg px-3 py-2 text-start text-sm font-medium ${
                              section === nav.id
                                ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {isAr ? nav.ar : nav.en}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Primary Content Stage */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-8 sm:py-10 space-y-10">
          {/* OVERVIEW */}
          {section === 'overview' && (
            <div className="space-y-12">
              {/* Hero Split */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {isAr
                      ? 'الهندسة والتعليم النووي المتقدم · موسوعة مفاعلات الماء الثقيل'
                      : 'Advanced Nuclear Engineering & Education · Heavy Water Reactors'}
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.15]">
                    {isAr
                      ? 'المرجع العلمي والهندسي المتكامل لمفاعلات الماء الثقيل'
                      : 'The Engineering Encyclopedia of Heavy Water Nuclear Reactors'}
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                    {isAr
                      ? 'منصة تعليمية متخصصة تستعرض تصميم مفاعلات CANDU وPHWR ومكوناتها الـ 14 والفيزياء النووية ودورة الوقود وأنظمة السلامة، إلى جانب مختبر افتراضي تفاعلي ومكتبة نووية رقمية متكاملة.'
                      : 'An authoritative bilingual academy exploring CANDU and PHWR designs, 14 engineered components, nuclear physics, fuel cycle policy, global operating fleets, an interactive virtual lab, and the Nuclear Digital Library.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => navigate('virtual-lab')}
                      className="rounded-lg bg-sky-700 dark:bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 hover:bg-sky-800 dark:hover:bg-sky-400 transition-colors"
                    >
                      {isAr ? 'استكشاف المختبر الافتراضي' : 'Open Virtual Lab'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('library')}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <BookOpen className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <span>{isAr ? 'المكتبة النووية الرقمية' : 'Nuclear Digital Library'}</span>
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <VerifiedPhoto
                    photo={PHOTO_MAP['bruce-aerial']}
                    language={language}
                    aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto min-h-[280px]"
                    onZoom={setLightboxPhoto}
                    priority
                  />
                </div>
              </section>

              {/* Full-width 4-Column Verified Facts Strip */}
              <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-200 dark:border-slate-800 py-7">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'وحدات كندا العاملة (CANDU)' : 'Canada Operable CANDU'}
                  </p>
                  <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                    17
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">IAEA PRIS / WNA 2025–2026</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'إجمالي وحدات الهند العاملة' : 'India Total Active Fleet'}
                  </p>
                  <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                    24 <span className="text-xs font-normal text-slate-500">(8,780 MWe)</span>
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{isAr ? 'معظمها PHWR وطنية (حتى 700 MWe)' : 'Predominantly indigenous PHWRs'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'المكونات الهندسية المفهرسة' : 'Engineered Components'}
                  </p>
                  <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                    14
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{isAr ? '9 محاور علمية لكل مكوّن' : '9 technical attributes each'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'تركيز U-235 في الوقود الطبيعي' : 'Natural Uranium U-235'}
                  </p>
                  <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                    0.71%
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{isAr ? 'دون حاجة للتخصيب بفضل D₂O' : 'No enrichment required with D₂O'}</p>
                </div>
              </section>

              {/* Curated Modules Grid */}
              <section className="space-y-5">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'أقسام الموسوعة الرئيسية' : 'Encyclopedia Modules'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    { id: 'types', num: '01', ar: 'أنواع مفاعلات الماء الثقيل', en: 'Heavy Water Reactor Types', descAr: 'CANDU وPHWR والوعاء الضغطي والمفاعلات البحثية والهجينة.', descEn: 'CANDU, indigenous PHWR, Siemens-KWU vessel, research, and hybrid designs.' },
                    { id: 'countries', num: '02', ar: 'موسوعة الدول والمحطات', en: 'Countries & Global Fleet', descAr: 'كندا، الهند، الأرجنتين، رومانيا، كوريا، الصين، وباكستان مع التمييز بين المصنع والمشغل.', descEn: 'Canada, India, Argentina, Romania, South Korea, China, and Pakistan with origin accuracy.' },
                    { id: 'components', num: '03', ar: 'المكونات الهندسية (14 مكوّناً)', en: 'Reactor Components (14)', descAr: 'شرح علمي للوظيفة والمواد والسلامة والأعطال والمقارنة بالمفاعلات الأخرى.', descEn: 'Location, principle, materials, safety role, failure modes, and PWR/BWR comparison.' },
                    { id: 'diagrams', num: '04', ar: 'مكتبة المخططات الهندسية', en: 'Engineering Diagrams Library', descAr: 'رسومات تعليمية دقيقة قابلة للتكبير للقلب ومولد البخار والدورة الحرارية.', descEn: 'Zoomable original educational vector schematics grounded in IAEA/CNSC references.' },
                    { id: 'fuel-cycle', num: '05', ar: 'دورة الوقود والفيزياء النووية', en: 'Fuel Cycle & Reactor Physics', descAr: '12 مرحلة متسلسلة ومفاهيم الدورة المفتوحة والمغلقة ومعادلات الانشطار.', descEn: '12 sequential civil stages, open vs closed policy, and interactive D₂O vs H₂O physics.' },
                    { id: 'library', num: '06', ar: 'المكتبة النووية الرقمية', en: 'Nuclear Digital Library', descAr: 'كتب، أبحاث، صور، مخططات، رفع ملفات، قارئ PDF، ومساعد بحث علمي.', descEn: 'Books, studies, photos, schematics, uploads, PDF reader, and document-grounded assistant.' },
                  ].map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => navigate(mod.id as SectionId)}
                      className="group text-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 hover:border-sky-500/70 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <p className="font-mono text-xs text-slate-400 tabular-nums">{mod.num}.</p>
                        <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                          {isAr ? mod.ar : mod.en}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {isAr ? mod.descAr : mod.descEn}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {isAr ? 'فتح القسم' : 'Explore Section'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* REACTOR TYPES */}
          {section === 'types' && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'التصنيف الهندسي والتاريخي' : 'Engineering & Historical Taxonomy'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'أنواع مفاعلات الماء الثقيل' : 'Heavy Water Reactor Types'}
                </h1>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
                {REACTOR_TYPES.map((rt) => (
                  <button
                    key={rt.id}
                    type="button"
                    onClick={() => setSelectedTypeId(rt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedTypeId === rt.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {rt.shortLabel[language]}
                  </button>
                ))}
              </div>

              <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
                  <div>
                    <p className="text-xs text-slate-500">
                      {activeType.classification[language]} · {activeType.lastUpdated}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {activeType.title[language]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        id: `type-${activeType.id}`,
                        section: 'types',
                        itemId: activeType.id,
                        title: activeType.title,
                        category: { ar: 'أنواع المفاعلات', en: 'Reactor Types' },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
                  >
                    {isBookmarked(`type-${activeType.id}`) ? (
                      <BookmarkCheck className="h-3.5 w-3.5 text-sky-600" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5" />
                    )}
                    <span>{isBookmarked(`type-${activeType.id}`) ? (isAr ? 'محفوظ' : 'Saved') : (isAr ? 'حفظ' : 'Save')}</span>
                  </button>
                </div>

                {activeType.photoId && PHOTO_MAP[activeType.photoId] && (
                  <VerifiedPhoto
                    photo={PHOTO_MAP[activeType.photoId]}
                    language={language}
                    aspectClass="aspect-[21/9]"
                    onZoom={setLightboxPhoto}
                  />
                )}

                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeType.summary[language]}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 dark:border-slate-800 py-5 text-xs">
                  <div><dt className="text-slate-500">{isAr ? 'المهدئ' : 'Moderator'}</dt><dd className="mt-1 font-semibold">{activeType.moderator[language]}</dd></div>
                  <div><dt className="text-slate-500">{isAr ? 'المبرد' : 'Coolant'}</dt><dd className="mt-1 font-semibold">{activeType.coolant[language]}</dd></div>
                  <div><dt className="text-slate-500">{isAr ? 'مفهوم الوقود' : 'Fuel Concept'}</dt><dd className="mt-1 font-semibold">{activeType.fuelConcept[language]}</dd></div>
                  <div><dt className="text-slate-500">{isAr ? 'القدرة النموذجية' : 'Typical Output'}</dt><dd className="mt-1 font-mono font-semibold tabular-nums">{activeType.typicalOutput}</dd></div>
                </dl>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div>
                    <h3 className="text-sm font-bold mb-2">{isAr ? 'المبدأ العلمي' : 'Scientific Principle'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeType.scientificPrinciple[language]}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-2">{isAr ? 'السياق التاريخي' : 'Historical Evolution'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeType.historicalContext[language]}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold mb-2">{isAr ? 'السمات الهندسية الرئيسية' : 'Key Engineering Features'}</h3>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                    {activeType.engineeringDetails[language].map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
                  <div>
                    <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2">{isAr ? 'المزايا الهندسية' : 'Advantages'}</h3>
                    <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {activeType.advantages[language].map((a) => <li key={a}>{a}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 mb-2">{isAr ? 'القيود والتحديات' : 'Limitations'}</h3>
                    <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {activeType.limitations[language].map((l) => <li key={l}>{l}</li>)}
                    </ul>
                  </div>
                </div>

                <p className="text-xs text-slate-500 pt-2">
                  <strong>{isAr ? 'أمثلة مرجعية:' : 'Reference Stations:'}</strong> {activeType.keyExamples[language]}
                </p>
              </article>
            </div>
          )}

          {/* COUNTRIES */}
          {section === 'countries' && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'بيانات IAEA PRIS وWorld Nuclear Association (2025–2026)' : 'IAEA PRIS & World Nuclear Association (2025–2026)'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'موسوعة الدول المصنعة والمستخدمة لمفاعلات الماء الثقيل' : 'Global Heavy Water Reactor Countries'}
                </h1>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
                {COUNTRIES_DATA.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCountryId(c.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedCountryId === c.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {c.name[language]}
                  </button>
                ))}
              </div>

              <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
                  <div>
                    <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                      {activeCountry.roleLabel[language]}
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold">
                      {activeCountry.name[language]}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 tabular-nums">
                      {isAr ? `سنة الدخول: ${activeCountry.entryYear} · الوحدات العاملة: ${activeCountry.operatingUnits}` : `Entry: ${activeCountry.entryYear} · Active Units: ${activeCountry.operatingUnits}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        id: `country-${activeCountry.id}`,
                        section: 'countries',
                        itemId: activeCountry.id,
                        title: activeCountry.name,
                        category: { ar: 'الدول والمحطات', en: 'Countries' },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
                  >
                    {isBookmarked(`country-${activeCountry.id}`) ? <BookmarkCheck className="h-3.5 w-3.5 text-sky-600" /> : <Bookmark className="h-3.5 w-3.5" />}
                    <span>{isAr ? 'حفظ' : 'Save'}</span>
                  </button>
                </div>

                {activeCountry.photoId && PHOTO_MAP[activeCountry.photoId] && (
                  <VerifiedPhoto
                    photo={PHOTO_MAP[activeCountry.photoId]}
                    language={language}
                    aspectClass="aspect-[21/9]"
                    onZoom={setLightboxPhoto}
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div>
                    <h3 className="font-bold mb-2">{isAr ? 'تاريخ دخول التكنولوجيا' : 'Technology Entry & History'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeCountry.history[language]}</p>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">{isAr ? 'الدور التقني (مصنع أم مشغّل؟)' : 'Technology Origin vs. Operator Role'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeCountry.technologyDistinction[language]}</p>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 text-sm">
                  <p className="text-xs font-semibold text-slate-500 mb-1">{isAr ? 'حالة التشغيل الحالية (2025–2026)' : 'Current Fleet Status (2025–2026)'}</p>
                  <p className="text-slate-800 dark:text-slate-200">{activeCountry.currentStatus[language]}</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                        <th className="py-2.5 pe-4 text-start font-semibold">{isAr ? 'المحطة / المشروع' : 'Station / Project'}</th>
                        <th className="py-2.5 px-4 text-start font-semibold">{isAr ? 'الطراز' : 'Model'}</th>
                        <th className="py-2.5 px-4 text-start font-semibold">{isAr ? 'القدرة' : 'Capacity'}</th>
                        <th className="py-2.5 px-4 text-start font-semibold">{isAr ? 'الحالة' : 'Status'}</th>
                        <th className="py-2.5 ps-4 text-start font-semibold">{isAr ? 'ملاحظات' : 'Notes'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {activeCountry.keyProjects.map((p) => (
                        <tr key={p.name.en}>
                          <td className="py-3 pe-4 font-semibold text-slate-900 dark:text-slate-100">{p.name[language]}</td>
                          <td className="py-3 px-4 font-mono">{p.model}</td>
                          <td className="py-3 px-4 font-mono tabular-nums">{p.capacity}</td>
                          <td className="py-3 px-4 font-medium text-sky-800 dark:text-sky-300">{p.status[language]}</td>
                          <td className="py-3 ps-4 text-slate-600 dark:text-slate-400">{p.notes[language]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">{isAr ? 'الشركات والمؤسسات والهيئات' : 'Institutions & Organizations'}</h4>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {activeCountry.organizations[language].map((o) => <li key={o}>{o}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">{isAr ? 'أنواع المفاعلات المستخدمة' : 'Reactor Designs Operated'}</h4>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {activeCountry.reactorTypes[language].map((rt) => <li key={rt}>{rt}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* COMPONENTS (ALL 14, ALL 9 REQUIRED ATTRIBUTES) */}
          {section === 'components' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'موسوعة تفاعلية · 9 محاور علمية وهندسية لكل مكوّن' : 'Interactive Catalog · 9 Technical Attributes per Component'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'المكونات الهندسية لمفاعل الماء الثقيل' : 'Reactor Engineering Components'}
                </h1>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 divide-y divide-slate-100 dark:divide-slate-900 overflow-hidden">
                  {REACTOR_COMPONENTS.map((comp) => (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedComponentId(comp.id)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-start text-xs transition-colors ${
                        selectedComponentId === comp.id
                          ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-semibold'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="truncate">{comp.name[language]}</span>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">{comp.code}</span>
                    </button>
                  ))}
                </div>

                <article className="xl:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                    <div>
                      <p className="text-xs text-slate-500 font-mono">
                        {activeComponent.code} · {activeComponent.subsystemLabel[language]}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold">{activeComponent.name[language]}</h2>
                      <p className="text-xs text-slate-500">{activeComponent.englishTechnicalName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          id: `comp-${activeComponent.id}`,
                          section: 'components',
                          itemId: activeComponent.id,
                          title: activeComponent.name,
                          category: { ar: 'المكونات الهندسية', en: 'Components' },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
                    >
                      {isBookmarked(`comp-${activeComponent.id}`) ? <BookmarkCheck className="h-3.5 w-3.5 text-sky-600" /> : <Bookmark className="h-3.5 w-3.5" />}
                      <span>{isAr ? 'حفظ' : 'Save'}</span>
                    </button>
                  </div>

                  {/* Schematic + Real Photo when verified */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 blueprint-grid">
                      <p className="text-[11px] font-medium text-slate-500 mb-2">
                        {isAr ? '2. رسم هندسي تعليمي توضيحي' : '2. Educational Engineering Schematic'}
                      </p>
                      <EngineeringSchematicSVG
                        id={(activeComponent.diagramType as SchematicId) || 'plant'}
                        language={language}
                      />
                    </div>
                    {activeComponent.photoId && PHOTO_MAP[activeComponent.photoId] ? (
                      <div>
                        <p className="text-[11px] font-medium text-slate-500 mb-2">
                          {isAr ? '1. صورة فوتوغرافية حقيقية موثقة' : '1. Verified Real Photograph'}
                        </p>
                        <VerifiedPhoto
                          photo={PHOTO_MAP[activeComponent.photoId]}
                          language={language}
                          aspectClass="aspect-[4/3]"
                          onZoom={setLightboxPhoto}
                        />
                      </div>
                    ) : (
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 flex flex-col justify-center text-xs text-slate-600 dark:text-slate-300 space-y-2">
                        <p className="font-semibold text-slate-800 dark:text-slate-100">
                          {isAr ? '1. المواصفات الاسمية النموذجية' : '1. Typical Nominal Specifications'}
                        </p>
                        {activeComponent.nominalSpecs.map((sp) => (
                          <div key={sp.value} className="flex justify-between gap-2 border-b border-slate-200 dark:border-slate-800 py-1.5">
                            <span>{sp.label[language]}</span>
                            <span className="font-mono font-semibold tabular-nums">{sp.value}</span>
                          </div>
                        ))}
                        <p className="text-[11px] text-slate-500 pt-1">
                          {isAr
                            ? 'المكونات الداخلية الدقيقة غير مصورة علناً داخل الوعاء أثناء التشغيل؛ يُعرض المخطط التعليمي والمواصفات العامة الموثقة.'
                            : 'Internal radioactive assemblies are represented via original educational schematics and nominal public specifications.'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* All required engineering fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm leading-relaxed">
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '3. الموقع داخل المفاعل' : '3. Location in Reactor'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.location[language]}</p></div>
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '4. الوظيفة الأساسية' : '4. Primary Function'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.primaryFunction[language]}</p></div>
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '5. مبدأ العمل' : '5. Operating Principle'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.operatingPrinciple[language]}</p></div>
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '6. المواد المستخدمة بصورة عامة' : '6. General Materials'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.materials[language]}</p></div>
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '7. الأهمية في سلامة المفاعل' : '7. Safety Significance'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.safetySignificance[language]}</p></div>
                    <div><h3 className="text-xs font-bold text-sky-700 dark:text-sky-400 mb-1">{isAr ? '9. المقارنة بأنواع المفاعلات الأخرى' : '9. Comparison with Other Reactors'}</h3><p className="text-slate-600 dark:text-slate-300">{activeComponent.comparisonOtherReactors[language]}</p></div>
                  </div>

                  <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-4 text-sm">
                    <h3 className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {isAr ? '8. الأعطال المحتملة على المستوى التعليمي' : '8. Educational Potential Failure Modes'}
                    </h3>
                    <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc list-inside text-xs leading-relaxed">
                      {activeComponent.educationalFailureModes[language].map((fm) => <li key={fm}>{fm}</li>)}
                    </ul>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* DIAGRAMS LIBRARY */}
          {section === 'diagrams' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'رسومات متجهية تعليمية أصلية مبنية على مبادئ IAEA وCNSC المنشورة' : 'Original Educational Vector Schematics Based on IAEA & CNSC Public Principles'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'مكتبة المخططات الهندسية' : 'Engineering Diagrams Library'}
                </h1>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {DIAGRAM_CATALOG.map((d) => (
                  <div key={d.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden flex flex-col">
                    <div className="p-4 blueprint-grid border-b border-slate-200 dark:border-slate-800">
                      <EngineeringSchematicSVG id={d.id} language={language} />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-slate-500">{d.category[language]}</p>
                        <h3 className="mt-1 text-base font-bold">{d.title[language]}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {d.summary[language]}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2 text-xs pt-3 border-t border-slate-100 dark:border-slate-900">
                        <span className="text-slate-500 truncate">{d.basis}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setZoomedDiagram(d);
                            setDiagramZoom(100);
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                        >
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>{isAr ? 'تكبير' : 'Inspect'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIRTUAL LAB */}
          {section === 'virtual-lab' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'نموذج تفاعلي ثنائي المنطقة' : 'Interactive Two-Zone Cutaway Model'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'المختبر الافتراضي التعليمي للمفاعل النووي' : 'Virtual Educational Reactor Lab'}
                </h1>
              </div>
              <VirtualReactorLab
                language={language}
                onOpenComponent={(compId) => navigate('components', compId)}
              />
            </div>
          )}

          {/* FUEL CYCLE */}
          {section === 'fuel-cycle' && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'المبادئ العلمية والسياسات المدنية وإدارة السلامة فقط' : 'Civil Scientific Principles & Safety Policy Only'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'دورة الوقود النووي لمفاعلات الماء الثقيل' : 'Heavy Water Reactor Nuclear Fuel Cycle'}
                </h1>
              </div>

              {/* Interactive Sequential Diagram */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {FUEL_CYCLE_STAGES.map((st) => {
                  const active = st.id === selectedFuelStageId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedFuelStageId(st.id)}
                      className={`rounded-lg border p-3 text-start transition-colors ${
                        active
                          ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-slate-400'
                      }`}
                    >
                      <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {st.stepNumber < 10 ? `0${st.stepNumber}` : st.stepNumber}. {st.phaseLabel[language]}
                      </p>
                      <p className="mt-1 text-xs font-bold line-clamp-2">{st.title[language]}</p>
                    </button>
                  );
                })}
              </div>

              <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-4">
                <p className="text-xs font-mono text-sky-700 dark:text-sky-400">
                  {activeFuelStage.stepNumber} / 12 · {activeFuelStage.phaseLabel[language]}
                </p>
                <h2 className="text-2xl font-bold">{activeFuelStage.title[language]}</h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeFuelStage.summary[language]}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs leading-relaxed">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{isAr ? 'المبدأ العلمي' : 'Scientific Principle'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeFuelStage.scientificPrinciple[language]}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{isAr ? 'خصوصية مفاعلات الماء الثقيل' : 'HWR / CANDU Distinction'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeFuelStage.canduNote[language]}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{isAr ? 'السلامة والسياسات المدنية' : 'Safety & Policy'}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{activeFuelStage.safetyAndPolicyNote[language]}</p>
                  </div>
                </div>
              </article>

              {/* Open vs Closed Cycle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-2 text-sm">
                  <h3 className="text-lg font-bold">{isAr ? 'دورة الوقود المفتوحة (Once-Through)' : 'Open (Once-Through) Fuel Cycle'}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isAr
                      ? 'تعتمدها حالياً كندا ورومانيا وكوريا والأرجنتين. يُستخدم الوقود مرة واحدة ثم يُخزّن رطباً فجافاً وصولاً إلى التخلص الجيولوجي العميق. تتميز بالبساطة وانخفاض مخاطر الانتشار، لكنها تترك جزءاً كبيراً من اليورانيوم غير مستهلك.'
                      : 'Adopted by Canada, Romania, South Korea, and Argentina. Spent fuel passes through wet/dry interim storage toward deep geological disposal — simpler with strong non-proliferation benefits, though leaving residual uranium unused.'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-2 text-sm">
                  <h3 className="text-lg font-bold">{isAr ? 'دورة الوقود المغلقة (المفهوم العلمي)' : 'Closed Fuel Cycle (Scientific Concept)'}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isAr
                      ? 'تستهدف نظرياً وسياساتياً استخلاص المواد الانشطارية وإعادة استخدامها لتقليل حجم النفايات عالية المستوى وإطالة موارد اليورانيوم، لكنها أعلى تكلفة وتتطلب رقابة دولية مشددة دون الاستغناء الكلي عن المستودعات الجيولوجية.'
                      : 'Conceptually aims to recover fissile material to reduce high-level waste volume and extend uranium reserves, balanced against higher cost, complex safeguards, and ongoing geological repository needs.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PHYSICS */}
          {section === 'physics' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'المعادلات الأساسية وتهدئة النيوترونات' : 'Core Equations & Neutron Moderation'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'الفيزياء النووية والهندسة الحرارية' : 'Nuclear Physics & Heat Transfer'}
                </h1>
              </div>
              <PhysicsSection language={language} />
            </div>
          )}

          {/* COMPARISON */}
          {section === 'comparison' && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'مقارنة علمية شاملة لأنظمة التوليد المدني' : 'Comparative Civil Reactor Systems'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'المقارنة بين مفاعلات الماء الثقيل والأنواع الأخرى' : 'Heavy Water vs. Other Reactor Types'}
                </h1>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                <table className="w-full text-xs text-start border-collapse min-w-[820px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300">
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'النوع' : 'Type'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'المهدئ' : 'Moderator'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'المبرد' : 'Coolant'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'الوقود' : 'Fuel Concept'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'الشحن أثناء التشغيل' : 'Online Refuelling'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'الكفاءة الحرارية' : 'Thermal Eff.'}</th>
                      <th className="p-3.5 text-start font-semibold">{isAr ? 'متطلبات السلامة' : 'Safety Requirements'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {COMPARISON_MATRIX.map((row) => (
                      <tr key={row.typeId} className={row.typeId === 'hwr' ? 'bg-sky-50/40 dark:bg-sky-950/20' : ''}>
                        <td className="p-3.5">
                          <p className="font-bold text-slate-900 dark:text-slate-100">{row.acronym}</p>
                          <p className="text-[11px] text-slate-500">{row.name[language]}</p>
                        </td>
                        <td className="p-3.5">{row.moderator[language]}</td>
                        <td className="p-3.5">{row.coolant[language]}</td>
                        <td className="p-3.5">{row.fuelConcept[language]}</td>
                        <td className="p-3.5 font-medium">{row.onlineRefuelling[language]}</td>
                        <td className="p-3.5 font-mono tabular-nums">{row.thermalEfficiencyRange}</td>
                        <td className="p-3.5 text-slate-600 dark:text-slate-400">{row.safetyRequirements[language]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Relative comparison bars */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-5">
                <h2 className="text-base font-bold">{isAr ? 'مؤشرات مقارنة تعليمية (نسبياً)' : 'Illustrative Relative Engineering Comparison'}</h2>
                <div className="space-y-4">
                  {COMPARISON_MATRIX.map((row) => (
                    <div key={row.typeId} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs">
                      <span className="sm:col-span-3 font-semibold">{row.acronym}</span>
                      <div className="sm:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <div className="flex justify-between mb-1 text-[11px] text-slate-500">
                            <span>{isAr ? 'الاقتصاد النيوتروني' : 'Neutron Economy'}</span>
                            <span className="font-mono tabular-nums">{row.neutronEconomyScore}</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div className="h-full bg-sky-600 dark:bg-sky-400" style={{ width: `${row.neutronEconomyScore}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1 text-[11px] text-slate-500">
                            <span>{isAr ? 'كثافة الطاقة في القلب' : 'Core Power Density'}</span>
                            <span className="font-mono tabular-nums">{row.powerDensityScore}</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div className="h-full bg-amber-600 dark:bg-amber-400" style={{ width: `${row.powerDensityScore}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SAFETY */}
          {section === 'safety' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'معايير الوكالة الدولية IAEA والهيئات الرقابية' : 'IAEA Safety Standards & Regulatory Oversight'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'السلامة النووية والبيئة والدروس المستفادة' : 'Nuclear Safety, Environment & Lessons Learned'}
                </h1>
              </div>
              {PHOTO_MAP['iaea-inspection'] && (
                <VerifiedPhoto
                  photo={PHOTO_MAP['iaea-inspection']}
                  language={language}
                  aspectClass="aspect-[21/9]"
                  onZoom={setLightboxPhoto}
                />
              )}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {SAFETY_TOPICS.map((st) => (
                  <article key={st.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{st.category[language]}</span>
                      <span className="font-mono text-[11px]">{st.referenceStandard}</span>
                    </div>
                    <h2 className="text-xl font-bold">{st.title[language]}</h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{st.summary[language]}</p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 list-disc list-inside">
                      {st.principles[language].map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-900 dark:text-slate-100">{isAr ? 'خصوصية مفاعلات الماء الثقيل: ' : 'HWR Specifics: '}</strong>
                      {st.hwrSpecifics[language]}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* PHOTO GALLERY & IMAGE DATABASE */}
          {section === 'gallery' && (
            <PhotoDatabaseView language={language} onZoom={setLightboxPhoto} />
          )}

          {/* NUCLEAR DIGITAL LIBRARY */}
          {section === 'library' && (
            <NuclearDigitalLibrary
              language={language}
              onOpenComponent={(compId) => navigate('components', compId)}
              onOpenCountry={openCountryByName}
            />
          )}

          {/* INDUSTRY & PIONEERS */}
          {section === 'pioneers' && (
            <IndustryPioneersPage language={language} />
          )}

          {/* DIMONA NUCLEAR REACTOR (IRR-2 / NNRC) */}
          {section === 'dimona' && (
            <DimonaPage language={language} onNavigate={navigate} />
          )}

          {/* ABOUT & FOUNDER */}
          {section === 'about' && (
            <AboutPage language={language} onNavigate={navigate} />
          )}

          {/* LEARNING HUB */}
          {section === 'learn' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {isAr ? 'أدوات الطلاب والباحثين' : 'Student & Researcher Toolkit'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                  {isAr ? 'القاموس والاختبارات والخط الزمني والمراجع' : 'Glossary, Quizzes, Timeline & References'}
                </h1>
              </div>
              <LearningHub
                language={language}
                activeTab={learnTab}
                onChangeTab={setLearnTab}
                bookmarks={bookmarks}
                onRemoveBookmark={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
                onNavigate={navigate}
              />
            </div>
          )}

          {/* Footer */}
          <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-8 pb-6 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-4 no-print">
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                WISAM NUCLEAR ACADEMY — Advanced Nuclear Engineering & Education
              </p>
              <p className="mt-1">
                {isAr
                  ? 'موسوعة تعليمية مخصصة للطاقة النووية السلمية والهندسة العلمية. جميع الأرقام مبنية على مصادر دولية موثوقة (IAEA, CNSC, WNA, CNL, OECD/NEA).'
                  : 'Educational reference dedicated to peaceful nuclear engineering. Grounded in IAEA PRIS, CNSC, WNA, CNL, and OECD/NEA public references.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => navigate('pioneers')} className="hover:text-sky-700 dark:hover:text-sky-400 hover:underline">
                {isAr ? 'الشركات والعلماء' : 'Industry & Pioneers'}
              </button>
              <button type="button" onClick={() => navigate('dimona')} className="hover:text-sky-700 dark:hover:text-sky-400 hover:underline">
                {isAr ? 'مفاعل ديمونة' : 'Dimona (IRR-2)'}
              </button>
              <button type="button" onClick={() => navigate('learn', 'references')} className="hover:text-sky-700 dark:hover:text-sky-400 hover:underline">
                {isAr ? 'المراجع' : 'References'}
              </button>
              <button type="button" onClick={() => navigate('library')} className="hover:text-sky-700 dark:hover:text-sky-400 hover:underline">
                {isAr ? 'المكتبة الرقمية' : 'Digital Library'}
              </button>
              <button type="button" onClick={() => navigate('about')} className="hover:text-sky-700 dark:hover:text-sky-400 hover:underline">
                {isAr ? 'عن الموقع' : 'About'}
              </button>
            </div>
          </footer>
        </main>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <SearchModal
          language={language}
          onClose={() => setSearchOpen(false)}
          onSelect={navigate}
        />
      )}

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-3 text-slate-100"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold truncate">{lightboxPhoto.title[language]}</h3>
              <button type="button" onClick={() => setLightboxPhoto(null)} className="p-1.5 rounded-lg hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightboxSrc || lightboxPhoto.url}
              alt={lightboxPhoto.title[language]}
              referrerPolicy="no-referrer"
              onError={() => {
                if (lightboxPhoto.fallbackUrl && lightboxSrc !== lightboxPhoto.fallbackUrl) {
                  setLightboxSrc(lightboxPhoto.fallbackUrl);
                }
              }}
              className="w-full max-h-[65vh] object-contain rounded-lg bg-black"
            />
            <p className="text-xs leading-relaxed text-slate-300">
              {lightboxPhoto.caption[language]}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-1 border-t border-slate-800">
              <span>
                {lightboxPhoto.stationName[language]} · {lightboxPhoto.country[language]} · {lightboxPhoto.dimensions} · {lightboxPhoto.credit}
              </span>
              <a
                href={lightboxPhoto.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:underline"
              >
                {lightboxPhoto.source} ({lightboxPhoto.license})
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Diagram Zoom Modal */}
      {zoomedDiagram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomedDiagram(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3">
              <h3 className="text-sm font-bold truncate">{zoomedDiagram.title[language]}</h3>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setDiagramZoom((z) => Math.max(80, z - 20))} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><ZoomOut className="h-4 w-4" /></button>
                <span className="font-mono text-xs tabular-nums w-12 text-center">{diagramZoom}%</span>
                <button type="button" onClick={() => setDiagramZoom((z) => Math.min(200, z + 20))} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><ZoomIn className="h-4 w-4" /></button>
                <button type="button" onClick={() => setDiagramZoom(100)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><RotateCcw className="h-4 w-4" /></button>
                <button type="button" onClick={() => setZoomedDiagram(null)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><X className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6 blueprint-grid">
              <div style={{ width: `${diagramZoom}%`, minWidth: '640px' }} className="mx-auto">
                <EngineeringSchematicSVG id={zoomedDiagram.id} language={language} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
