import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Printer,
  ShieldAlert,
  ShieldCheck,
  HelpCircle,
  ExternalLink,
  BookOpen,
  FileText,
  ZoomIn,
  X,
  Lock,
  Unlock,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Upload,
  MapPin,
  Scale,
  Users,
  Clock,
  Cpu,
  Globe,
  Image as ImageIcon,
} from 'lucide-react';
import type { Language, SectionId } from '../types';
import type {
  DimonaFigure,
  DimonaGalleryItem,
  DimonaReference,
  DimonaStoreData,
  DimonaTimelineEvent,
  EpistemicLevel,
} from '../data/dimonaTypes';
import { EngineeringSchematicSVG } from './EngineeringDiagrams';

interface DimonaPageProps {
  language: Language;
  onNavigate?: (section: SectionId, itemId?: string) => void;
}

const EPISTEMIC_META: Record<
  EpistemicLevel,
  { ar: string; en: string; cls: string; icon: React.FC<{ className?: string }> }
> = {
  'verified-fact': {
    ar: 'حقيقة موثقة',
    en: 'Verified Fact',
    cls: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    icon: ShieldCheck,
  },
  assessment: {
    ar: 'تقدير وتحليل دولي',
    en: 'International Assessment',
    cls: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    icon: Scale,
  },
  unconfirmed: {
    ar: 'تقرير غير مؤكد رسمياً',
    en: 'Unconfirmed Report',
    cls: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    icon: HelpCircle,
  },
};

export const DimonaPage: React.FC<DimonaPageProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [data, setData] = useState<DimonaStoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & search
  const [searchQuery, setSearchQuery] = useState('');
  const [timelineFilter, setTimelineFilter] = useState<'all' | EpistemicLevel>('all');
  const [figureFilter, setFigureFilter] = useState<'all' | DimonaFigure['roleCategory']>('all');
  const [galleryFilter, setGalleryFilter] = useState<'all' | DimonaGalleryItem['category']>('all');
  const [refFilter, setRefFilter] = useState<'all' | DimonaReference['type']>('all');

  // Modals
  const [selectedFigure, setSelectedFigure] = useState<DimonaFigure | null>(null);
  const [lightboxItem, setLightboxItem] = useState<DimonaGalleryItem | null>(null);
  const [activeDoc, setActiveDoc] = useState<DimonaReference | null>(null);
  const [activeSchematic, setActiveSchematic] = useState<'core' | 'moderator'>('core');

  // Admin CMS (token held strictly in memory)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminBusy, setAdminBusy] = useState(false);
  const [cmsTab, setCmsTab] = useState<'timeline' | 'figures' | 'references'>('timeline');
  const [editingTimeline, setEditingTimeline] = useState<Partial<DimonaTimelineEvent> | null>(null);
  const [editingFigure, setEditingFigure] = useState<Partial<DimonaFigure> | null>(null);
  const [editingRef, setEditingRef] = useState<Partial<DimonaReference> | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const loadData = async (token?: string | null) => {
    setLoading(true);
    setError('');
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/dimona/bootstrap', { headers });
      if (!res.ok) throw new Error('Failed to load Dimona encyclopedia data.');
      const json = (await res.json()) as DimonaStoreData;
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(adminToken);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setSelectedFigure(null);
        setActiveDoc(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const q = searchQuery.trim().toLowerCase();

  const filteredTimeline = useMemo(() => {
    if (!data) return [];
    return data.timeline.filter((ev) => {
      if (timelineFilter !== 'all' && ev.epistemicLevel !== timelineFilter) return false;
      if (!q) return true;
      return `${ev.year} ${ev.title.ar} ${ev.title.en} ${ev.description.ar} ${ev.description.en}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, timelineFilter, q]);

  const filteredFigures = useMemo(() => {
    if (!data) return [];
    return data.figures.filter((f) => {
      if (figureFilter !== 'all' && f.roleCategory !== figureFilter) return false;
      if (!q) return true;
      return `${f.name} ${f.arabicName} ${f.roleLabel.ar} ${f.roleLabel.en} ${f.summary.ar} ${f.summary.en}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, figureFilter, q]);

  const filteredGallery = useMemo(() => {
    if (!data) return [];
    return data.gallery.filter((g) => {
      if (galleryFilter !== 'all' && g.category !== galleryFilter) return false;
      if (!q) return true;
      return `${g.title.ar} ${g.title.en} ${g.description.ar} ${g.description.en} ${g.sourceName}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, galleryFilter, q]);

  const filteredRefs = useMemo(() => {
    if (!data) return [];
    return data.references.filter((r) => {
      if (refFilter !== 'all' && r.type !== refFilter) return false;
      if (!q) return true;
      return `${r.title.ar} ${r.title.en} ${r.author} ${r.organization} ${r.summary.ar} ${r.summary.en}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, refFilter, q]);

  const filteredGlossary = useMemo(() => {
    if (!data) return [];
    if (!q) return data.glossary;
    return data.glossary.filter((g) =>
      `${g.termEn} ${g.termAr} ${g.definition.ar} ${g.definition.en}`.toLowerCase().includes(q),
    );
  }, [data, q]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    setAdminBusy(true);
    try {
      const res = await fetch('/api/library/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Authentication failed');
      setAdminToken(json.token);
      setPasscode('');
      await loadData(json.token);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleLogout = async () => {
    setAdminToken(null);
    await loadData(null);
  };

  const authedFetch = async (url: string, opts: RequestInit = {}) => {
    if (!adminToken) throw new Error('Not authenticated');
    const headers: Record<string, string> = {
      Authorization: `Bearer ${adminToken}`,
      ...(opts.headers as Record<string, string> | undefined),
    };
    const res = await fetch(url, { ...opts, headers });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
    return json;
  };

  const saveTimelineEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTimeline) return;
    setAdminBusy(true);
    setAdminError('');
    try {
      if (editingTimeline.id) {
        await authedFetch(`/api/dimona/timeline/${editingTimeline.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingTimeline),
        });
      } else {
        await authedFetch('/api/dimona/timeline', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingTimeline),
        });
      }
      setEditingTimeline(null);
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const deleteTimelineEvent = async (id: string) => {
    setAdminBusy(true);
    setAdminError('');
    try {
      await authedFetch(`/api/dimona/timeline/${id}`, { method: 'DELETE' });
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleUploadFigurePhoto = async (file: File) => {
    setUploadingPhoto(true);
    setAdminError('');
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch('/api/dimona/upload-image', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed');
      setEditingFigure((prev) => ({ ...(prev || {}), photoUrl: json.url }));
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const saveFigure = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFigure) return;
    setAdminBusy(true);
    setAdminError('');
    try {
      if (editingFigure.id) {
        await authedFetch(`/api/dimona/figures/${editingFigure.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingFigure),
        });
      } else {
        await authedFetch('/api/dimona/figures', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingFigure),
        });
      }
      setEditingFigure(null);
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const toggleFigurePublished = async (fig: DimonaFigure) => {
    setAdminBusy(true);
    setAdminError('');
    try {
      await authedFetch(`/api/dimona/figures/${fig.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !fig.published }),
      });
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const deleteFigure = async (id: string) => {
    setAdminBusy(true);
    setAdminError('');
    try {
      await authedFetch(`/api/dimona/figures/${id}`, { method: 'DELETE' });
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const saveReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRef) return;
    setAdminBusy(true);
    setAdminError('');
    try {
      if (editingRef.id) {
        await authedFetch(`/api/dimona/references/${editingRef.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingRef),
        });
      } else {
        await authedFetch('/api/dimona/references', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingRef),
        });
      }
      setEditingRef(null);
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const deleteReference = async (id: string) => {
    setAdminBusy(true);
    setAdminError('');
    try {
      await authedFetch(`/api/dimona/references/${id}`, { method: 'DELETE' });
      await loadData(adminToken);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setAdminBusy(false);
    }
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderBadge = (level: EpistemicLevel) => {
    const meta = EPISTEMIC_META[level];
    const Icon = meta.icon;
    return (
      <span
        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.cls}`}
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>{meta[language]}</span>
      </span>
    );
  };

  const sectionLinks = [
    { id: 'dimona-overview', ar: 'التعريف بالمفاعل', en: 'Overview' },
    { id: 'dimona-timeline', ar: 'التسلسل الزمني', en: 'Timeline' },
    { id: 'dimona-design', ar: 'التصميم الهندسي', en: 'Engineering' },
    { id: 'dimona-weapons-eval', ar: 'الاستخدام الاستراتيجي', en: 'Proliferation Context' },
    { id: 'dimona-comparison', ar: 'المقارنة العلمية', en: 'Comparison' },
    { id: 'dimona-oversight', ar: 'الرقابة الدولية', en: 'Oversight' },
    { id: 'dimona-figures', ar: 'الشخصيات التاريخية', en: 'Figures' },
    { id: 'dimona-gallery', ar: 'الصور والخريطة', en: 'Gallery & Map' },
    { id: 'dimona-refs', ar: 'المراجع العلمية', en: 'References' },
    { id: 'dimona-glossary', ar: 'القاموس', en: 'Glossary' },
  ];

  return (
    <div className="space-y-10 pb-12">
      {/* HERO HEADER */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700 dark:text-sky-400">
                <span>
                  {isAr
                    ? 'ملف موسوعي مستقل · مصادر مفتوحة موثّقة'
                    : 'Independent Encyclopedic Dossier · Verified Open Sources'}
                </span>
                {data?.lastUpdated && (
                  <span className="text-slate-400 font-mono">· {data.lastUpdated}</span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                {isAr
                  ? 'مفاعل ديمونة الإسرائيلي (IRR-2)'
                  : 'Dimona Nuclear Reactor (IRR-2)'}
              </h1>
              <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'مركز الأبحاث النووية في النقب – Negev Nuclear Research Center (NNRC)'
                  : 'Negev Nuclear Research Center — Shimon Peres NNRC'}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'موسوعة بحثية محايدة تستعرض الجوانب التاريخية والهندسية والسياسية والرقابية المتاحة في المصادر الدولية المفتوحة، مع فصل منهجي واضح بين الحقائق الموثقة والتقديرات التحليلية والتقارير غير المؤكدة رسمياً.'
                  : 'A neutral academic reference compiling historical, engineering, safeguards, and strategic information available from open international sources, strictly distinguishing verified facts from analytical assessments and unconfirmed reports.'}
              </p>
            </div>

            {/* Key Quick Metadata */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <dt className="text-slate-500">{isAr ? 'الاسم المعروف' : 'Designation'}</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">IRR-2</dd>
              </div>
              <div>
                <dt className="text-slate-500">{isAr ? 'الموقع' : 'Location'}</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
                  {isAr ? 'النقب · ~31.00°N' : 'Negev · ~31.00°N'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">{isAr ? 'الحالة الحرجة' : 'Criticality'}</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">~1963</dd>
              </div>
              <div>
                <dt className="text-slate-500">{isAr ? 'ضمانات IAEA' : 'IAEA Safeguards'}</dt>
                <dd className="font-semibold text-rose-700 dark:text-rose-400 mt-0.5">
                  {isAr ? 'غير خاضع' : 'Unsafeguarded'}
                </dd>
              </div>
            </dl>

            {/* Toolbar Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 no-print">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ابحث داخل ملف ديمونة (الزمن، الشخصيات، المراجع)...'
                      : 'Search within Dimona dossier (timeline, figures, refs)...'
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 ps-9 pe-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{isAr ? 'طباعة' : 'Print'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAdminModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-sky-500 px-3 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 whitespace-nowrap"
              >
                {adminToken ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                <span>{isAr ? 'إدارة المحتوى' : 'Admin CMS'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 relative min-h-[260px] flex flex-col">
            <img
              src="/src/assets/photos/dimona-facility.jpg"
              alt={
                isAr
                  ? 'صورة قمر صناعي تاريخية مرفوع عنها السرية لموقع ديمونة (CORONA 1971)'
                  : 'Declassified CORONA satellite image of Dimona (1971)'
              }
              className="w-full h-full object-cover min-h-[240px]"
            />
            <div className="bg-slate-950/90 text-slate-200 px-4 py-2.5 text-[11px] flex items-center justify-between gap-2 border-t border-slate-800">
              <span>
                {isAr
                  ? 'صورة حقيقية مرفوع عنها السرية · قمر CORONA (1971-09-29)'
                  : 'Declassified real satellite frame · CORONA (1971-09-29)'}
              </span>
              <span className="font-mono text-emerald-400 shrink-0">Public Domain</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <nav className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3 no-print">
        {sectionLinks.map((lnk) => (
          <button
            key={lnk.id}
            type="button"
            onClick={() => jumpTo(lnk.id)}
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-sky-700 dark:hover:text-sky-400 whitespace-nowrap"
          >
            {isAr ? lnk.ar : lnk.en}
          </button>
        ))}
      </nav>

      {/* Epistemic Legend Banner */}
      <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {isAr
            ? 'دليل التمييز المعرفي في هذه الموسوعة:'
            : 'Epistemic Classification Legend:'}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {renderBadge('verified-fact')}
          {renderBadge('assessment')}
          {renderBadge('unconfirmed')}
        </div>
      </section>

      {loading && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-10 text-center text-sm text-slate-500">
          {isAr ? 'جاري تحميل البيانات الموثقة...' : 'Loading documented dossier...'}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-6 text-sm text-rose-800 dark:text-rose-200">
          {error}
        </div>
      )}

      {data && (
        <>
          {/* SECTION 1: DEFINITION & OVERVIEW */}
          <section id="dimona-overview" className="scroll-mt-20 space-y-5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-sky-700 dark:text-sky-400" />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isAr ? '1. التعريف بمفاعل ديمونة ومركز النقب' : '1. Overview & Reactor Identification'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <article className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <p>
                  {isAr
                    ? 'يقع مفاعل ديمونة — المعروف في الأدبيات الدولية باسم IRR-2 — داخل مجمع «مركز الأبحاث النووية في النقب» (NNRC)، والذي أُعيدت تسميته رسمياً في عام 2018 إلى «مركز شيمون بيريز للأبحاث النووية في النقب»، في منطقة صحراوية جنوب شرق بلدة ديمونة (نحو 31.00° شمالاً، 35.15° شرقاً).'
                    : 'The Dimona reactor—widely designated IRR-2 in international literature—is located within the Negev Nuclear Research Center (NNRC), officially renamed the Shimon Peres Negev Nuclear Research Center in 2018, in an arid area southeast of Dimona (~31.00°N, 35.15°E).'}
                </p>
                <p>
                  {isAr
                    ? 'بدأت أعمال إنشاء المنشأة في أواخر الخمسينيات (1958) في إطار تعاون تقني سري بين فرنسا وإسرائيل أعقب أزمة السويس عام 1956. واستناداً إلى الأرشيفات الأمريكية المرفوع عنها السرية وتقديرات IPFM، وصل المفاعل إلى أول حالة حرجة في أواخر عام 1963 وبدأ التشغيل المنتظم عام 1964.'
                    : 'Construction began in 1958 under confidential French–Israeli technical cooperation negotiated after the 1956 Suez Crisis. According to declassified U.S. records and the International Panel on Fissile Materials (IPFM), the reactor reached criticality in late 1963 and entered regular operation in 1964.'}
                </p>
                <p>
                  {isAr
                    ? 'ينتمي IRR-2 هندسياً إلى فئة مفاعلات الأبحاث العاملة بالماء الثقيل (D₂O) واليورانيوم الطبيعي. ويختلف جذرياً عن محطات الطاقة النووية التجارية (مثل CANDU وPHWR وPWR) في أنه غير مربوط بشبكة كهرباء تجارية أو توربينات بخارية عالية القدرة لإنتاج الكهرباء للمستهلكين، بل صُمِّم كمنشأة بحثية وتطبيقية مستقلة.'
                    : 'Technologically, IRR-2 is classified as a heavy-water (D₂O), natural-uranium research reactor. It differs fundamentally from commercial nuclear power plants (such as CANDU, PHWR, or PWR units) in that it lacks a utility steam-turbine power plant tied to the national electricity grid.'}
                </p>
              </article>

              <aside className="lg:col-span-4 rounded-xl border border-amber-300/80 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/25 p-5 space-y-3 text-xs leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>
                    {isAr
                      ? 'تنبيه توثيقي مهم: الفرق بين IRR-1 وIRR-2'
                      : 'Critical Distinction: IRR-1 vs. IRR-2'}
                  </span>
                </div>
                <p className="text-amber-950/90 dark:text-amber-100/90">
                  {isAr
                    ? 'يقع أحياناً خلط في بعض المصادر غير المتخصصة بين مفاعلي إسرائيل البحثيين:'
                    : 'Secondary sources occasionally conflate Israel’s two research reactors:'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-amber-950/90 dark:text-amber-100/90">
                  <li>
                    <strong>{isAr ? 'مفاعل سوريك (IRR-1):' : 'Soreq (IRR-1):'}</strong>{' '}
                    {isAr
                      ? 'مفاعل حوض ماء خفيف أصغر، خاضع لضمانات الوكالة الدولية للطاقة الذرية المحددة للمنشأة (INFCIRC/66).'
                      : 'Smaller light-water pool reactor; IS under facility-specific INFCIRC/66 IAEA safeguards.'}
                  </li>
                  <li>
                    <strong>{isAr ? 'مفاعل ديمونة (IRR-2):' : 'Dimona (IRR-2):'}</strong>{' '}
                    {isAr
                      ? 'مفاعل ماء ثقيل أكبر في النقب، غير خاضع لضمانات أو تفتيش الوكالة الدولية للطاقة الذرية (Unsafeguarded).'
                      : 'Larger heavy-water reactor in the Negev; UNSAFEGUARDED by the IAEA.'}
                  </li>
                </ul>
              </aside>
            </div>
          </section>

          {/* SECTION 2: INTERACTIVE TIMELINE */}
          <section id="dimona-timeline" className="scroll-mt-20 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                <h2 className="text-xl sm:text-2xl font-bold">
                  {isAr ? '2. التاريخ والتسلسل الزمني التفاعلي' : '2. Interactive Historical Timeline'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs no-print">
                {(
                  [
                    ['all', isAr ? 'الكل' : 'All'],
                    ['verified-fact', isAr ? 'حقائق موثقة' : 'Verified'],
                    ['assessment', isAr ? 'تقديرات دولية' : 'Assessments'],
                    ['unconfirmed', isAr ? 'غير مؤكدة' : 'Unconfirmed'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setTimelineFilter(val)}
                    className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                      timelineFilter === val
                        ? 'bg-sky-700 text-white border-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative border-s-2 border-slate-200 dark:border-slate-800 ps-6 space-y-5">
              {filteredTimeline.map((ev) => {
                const refObj = data.references.find((r) => r.id === ev.sourceRef);
                return (
                  <article
                    key={ev.id}
                    className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-2.5"
                  >
                    <span className="absolute -start-[31px] top-6 h-3 w-3 rounded-full bg-sky-600 dark:bg-sky-400 ring-4 ring-slate-50 dark:ring-[#090D16]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-400 tabular-nums">
                          {ev.year}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                          {ev.title[language]}
                        </h3>
                      </div>
                      {renderBadge(ev.epistemicLevel)}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {ev.description[language]}
                    </p>
                    {refObj && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveDoc(refObj)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-700 dark:text-sky-400 hover:underline"
                        >
                          <FileText className="h-3 w-3" />
                          <span>
                            {isAr ? `المصدر: ${refObj.organization} (${refObj.year})` : `Source: ${refObj.organization} (${refObj.year})`}
                          </span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
              {filteredTimeline.length === 0 && (
                <p className="text-sm text-slate-500 py-4">
                  {isAr ? 'لا توجد أحداث مطابقة للتصفية الحالية.' : 'No timeline events match the current filter.'}
                </p>
              )}
            </div>
          </section>

          {/* SECTION 3: EDUCATIONAL ENGINEERING DESIGN */}
          <section id="dimona-design" className="scroll-mt-20 space-y-5">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-sky-700 dark:text-sky-400" />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isAr ? '3. التصميم الهندسي العام (مفاهيم تعليمية فقط)' : '3. General Engineering Concepts (Educational Only)'}
              </h2>
            </div>

            <div className="rounded-lg border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-3.5 text-xs text-sky-900 dark:text-sky-200">
              {isAr
                ? 'تنويه أكاديمي: تعرض هذه الرسومات المبادئ الفيزيائية والهندسية العامة لمفاعلات الماء الثقيل التعليمية (مثل عائلة CANDU / PHWR ومفاعلات الأبحاث العامة)، ولا تمثل مخططات سرية أو مواصفات تشغيلية داخلية لمفاعل ديمونة.'
                : 'Academic Notice: The schematics below illustrate general educational physics and engineering principles of heavy-water reactors. They do NOT represent classified blueprints or internal operational specifications of Dimona.'}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'الماء الثقيل (D₂O) مقابل العادي (H₂O)' : 'Heavy Water (D₂O) vs. Light Water (H₂O)'}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? 'يحتوي الماء الثقيل على نظير الديوتيريوم بدلاً من الهيدروجين العادي. ولأن مقطعه العرضي لامتصاص النيوترونات أقل بمئات المرات من الماء العادي، يحقق «اقتصاداً نيوترونياً» مرتفعاً يسمح بإبطاء النيوترونات دون فقدانها.'
                    : 'Deuterium oxide (D₂O) absorbs far fewer thermal neutrons than ordinary water (H₂O), giving heavy-water reactors superior neutron economy for sustaining fission.'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'مفهوم اليورانيوم الطبيعي' : 'Natural Uranium Concept'}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? 'بفضل كفاءة التهدئة بالماء الثقيل، يمكن للمفاعل العمل باليورانيوم الطبيعي (~0.71% U-235) دون الحاجة إلى مصانع تخصيب اليورانيوم، بخلاف مفاعلات الماء الخفيف التي تتطلب تخصيباً (3%–5%).'
                    : 'Because D₂O preserves neutron balance, heavy-water reactors can operate with natural uranium (~0.71% U-235) rather than requiring enriched fuel (3%–5% U-235) as in typical light-water reactors.'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'القلب والتبريد والتحكم' : 'Core, Cooling & Control Systems'}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? 'تتكامل في أي مفاعل أبحاث ثلاث دوائر عامة: قلب المفاعل الحاوي على الوقود والمهدئ، ومنظومة التبريد لنقل الحرارة وتشتيتها إلى الجو أو مياه الخدمة، وقضبان التحكم والرقابة النيوترونية للحفاظ على الاستقرار.'
                    : 'Any research reactor integrates three core functional concepts: a fuel-and-moderator core, a heat-rejection cooling loop, and neutron-absorbing control/shutdown mechanisms maintaining steady operation.'}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSchematic('core')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                      activeSchematic === 'core'
                        ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isAr ? 'مخطط تعليمي عام: القلب والمهدئ' : 'General Educational: Core & Moderator'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSchematic('moderator')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                      activeSchematic === 'moderator'
                        ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isAr ? 'مخطط تعليمي عام: دورة تبريد المهدئ' : 'General Educational: Moderator Cooling'}
                  </button>
                </div>
                <span className="text-[11px] text-slate-500">
                  {isAr ? 'مخطط هندسي تعليمي توضيحي (وليس لـ IRR-2)' : 'Illustrative civil HWR diagram (not IRR-2 blueprint)'}
                </span>
              </div>
              <div className="p-4 sm:p-6 blueprint-grid overflow-x-auto">
                <div className="min-w-[600px] max-w-4xl mx-auto">
                  <EngineeringSchematicSVG id={activeSchematic} language={language} />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: INDEPENDENT STRATEGIC & PROLIFERATION ANALYSIS */}
          <section id="dimona-weapons-eval" className="scroll-mt-20 space-y-5">
            <div className="rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  {isAr ? 'قسم تحليلي مستقل · مفاهيم عدم الانتشار فقط (دون أي محتوى تشغيلي)' : 'Independent Policy Section · Conceptual Non-Proliferation Context Only'}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {isAr
                    ? '4. هل يمكن لمفاعل ديمونة المساهمة في إنتاج مواد تستخدم في الأسلحة النووية؟'
                    : '4. Conceptual Assessment: Heavy-Water Reactors & Nuclear Proliferation Context'}
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <p>
                  {isAr
                    ? 'من منظور الفيزياء النووية العامة ومعاهدات عدم الانتشار الدولية، ينبغي التمييز بين «الاستخدام البحثي السلمي» و«القدرة الكامنة ذات الاستخدام المزدوج». فأي مفاعل نووي يعمل بوقود اليورانيوم (وخصوصاً اليورانيوم الطبيعي الغني بنظير U-238) يُنتج أثناء تشغيله العادي عنصر البلوتونيوم بوصفه ناتجاً ثانوياً في الوقود المستهلك. ولهذا السبب تُولي الوكالة الدولية للطاقة الذرية اهتماماً خاصاً برقابة المفاعلات العاملة بالماء الثقيل عالمياً، لأنها تعمل بوقود طبيعي دون الحاجة لمرافق تخصيب.'
                    : 'From a general physics and non-proliferation standpoint, analysts distinguish between peaceful research declarations and inherent dual-use characteristics. Any uranium-fueled reactor—particularly natural-uranium reactors containing abundant U-238—forms plutonium incidentally inside irradiated fuel as a physical byproduct of neutron capture. For that reason, international safeguards frameworks pay particular attention to unenriched heavy-water reactors.'}
                </p>
                <p>
                  {isAr
                    ? 'في حالة مفاعل ديمونة (IRR-2)، يرتبط النقاش الاستراتيجي الدولي بثلاثة عوامل متداخلة: (أ) عدم توقيع إسرائيل على معاهدة عدم الانتشار النووي (NPT)، (ب) عدم خضوع المفاعل لضمانات وتفتيش الوكالة الدولية للطاقة الذرية، و(ج) اعتماد إسرائيل رسمياً سياسة «الغموض النووي» (Nuclear Opacity) بعدم تأكيد أو نفي امتلاك أسلحة نووية. وتقتصر هذه الموسوعة على استعراض المفاهيم والتحليلات المنشورة دولياً، ولا تقدم أي تفاصيل فنية أو حسابات أو خطوات تتعلق بالإنتاج أو الفصل الكيميائي أو تصميم الأسلحة.'
                    : 'In Dimona’s specific case, international strategic concern centers on three policy factors: (a) Israel is not a signatory to the NPT, (b) IRR-2 is outside IAEA safeguards and verification, and (c) Israel maintains official nuclear opacity ("ambiguity"), neither confirming nor denying weapon possession. Strictly for educational neutrality, this dossier addresses only public policy concepts and omits any operational parameters, calculations, reprocessing, or weapon-design information.'}
                </p>
              </div>

              {/* Three-column epistemic separation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
                      {isAr ? 'حقائق موثقة رسمياً' : 'Verified Facts'}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                    <li>{isAr ? 'إسرائيل ليست طرفاً في معاهدة عدم الانتشار النووي (NPT).' : 'Israel is not a signatory to the NPT.'}</li>
                    <li>{isAr ? 'مفاعل IRR-2 في النقب غير خاضع لضمانات الوكالة الدولية (IAEA).' : 'IRR-2 at Dimona is unsafeguarded by the IAEA.'}</li>
                    <li>{isAr ? 'الموقف الرسمي الإسرائيلي يعتمد سياسة الغموض النووي (لا تأكيد ولا نفي).' : 'Official posture is deliberate ambiguity (neither confirm nor deny).'}</li>
                    <li>{isAr ? 'الزيارات الأمريكية في الستينيات لم تكن بديلاً عن تفتيش دولي شامل.' : '1960s U.S. visits were not comprehensive IAEA safeguards.'}</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">
                      {isAr ? 'تقديرات وتحليلات دولية' : 'International Assessments'}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                    <li>{isAr ? 'يقدّر معهد SIPRI ومذكرة البرلمان البريطاني (CBP-10283، يونيو 2025) عدد الرؤوس النووية الإسرائيلية بنحو 90 رأساً كرقم تقديري غير مؤكد رسمياً.' : 'SIPRI and UK House of Commons Library CBP-10283 (June 2025) cite an estimate of ~90 warheads (not officially confirmed).'}</li>
                    <li>{isAr ? 'تقدّر مراكز بحثية منذ الثمانينيات وجود دور استراتيجي مزدوج لمجمع النقب.' : 'Think tanks since 1986 assess the NNRC as linked to a strategic nuclear capability.'}</li>
                    <li>{isAr ? 'تتناول الأدبيات وجود منصات إطلاق محتملة (جوية وبرية وبحرية) ضمن إطار تقديري.' : 'Public literature assesses possible air, land, and sea delivery systems as unconfirmed capabilities.'}</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-rose-900 dark:text-rose-300">
                      {isAr ? 'تقارير وادعاءات غير مؤكدة' : 'Unconfirmed Reports'}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                    <li>{isAr ? 'الغرض الدقيق لأعمال الحفر والإنشاءات الجديدة المرصودة بالأقمار الصناعية منذ 2021.' : 'Exact purpose of major satellite-observed excavation/construction since 2021.'}</li>
                    <li>{isAr ? 'الأرقام الدقيقة للطاقة الحرارية التشغيلية الفعلية عبر العقود بعد السبعينيات.' : 'Exact operational thermal power ratings over recent decades.'}</li>
                    <li>{isAr ? 'تفاصيل المخزونات الكمية الدقيقة أو أوضاع الجهوزية المعلنة في تقارير إعلامية متفرقة.' : 'Exact fissile stockpile figures or operational readiness claims cited in media reports.'}</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: SCIENTIFIC COMPARISON TABLE */}
          <section id="dimona-comparison" className="scroll-mt-20 space-y-5">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-sky-700 dark:text-sky-400" />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isAr ? '5. المقارنة العلمية والرقابية: IRR-2 مقابل CANDU وPHWR وLWR' : '5. Scientific & Safeguards Comparison'}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
              <table className="w-full text-xs text-start border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200">
                    <th className="p-3.5 text-start font-bold w-1/5">{isAr ? 'المعيار' : 'Criterion'}</th>
                    <th className="p-3.5 text-start font-bold w-1/5 text-rose-800 dark:text-rose-300">IRR-2 (Dimona)</th>
                    <th className="p-3.5 text-start font-bold w-1/5 text-sky-800 dark:text-sky-300">CANDU (Canada)</th>
                    <th className="p-3.5 text-start font-bold w-1/5">Indian PHWR</th>
                    <th className="p-3.5 text-start font-bold w-1/5">LWR (PWR / BWR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {data.comparison.map((row) => (
                    <tr key={row.criterion.en} className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                      <td className="p-3.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.criterion[language]}
                      </td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-300">{row.irr2[language]}</td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-300">{row.candu[language]}</td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-300">{row.indianPhwr[language]}</td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-300">{row.lwr[language]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 6: INTERNATIONAL OVERSIGHT & POLITICAL DEBATE */}
          <section id="dimona-oversight" className="scroll-mt-20 space-y-5">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-sky-700 dark:text-sky-400" />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isAr ? '6. الرقابة الدولية والضمانات والجدل السياسي' : '6. International Oversight & Diplomatic Debate'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'دور الوكالة الدولية للطاقة الذرية (IAEA) وأنواع الضمانات' : 'IAEA Safeguards Frameworks'}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'تفرّق الوكالة الدولية للطاقة الذرية بين نوعين رئيسيين من الاتفاقات: «اتفاق الضمانات الشاملة» (CSA) المُلزم للدول غير النووية الأطراف في معاهدة NPT ويشمل جميع منشآتها، و«اتفاق المنشأة المحددة» (INFCIRC/66) المطبق مع الدول غير الأطراف في NPT على منشآت معينة فقط.'
                    : 'The IAEA distinguishes Comprehensive Safeguards Agreements (CSA), mandatory for non-nuclear-weapon NPT parties covering all facilities, from item-specific INFCIRC/66 agreements covering designated facilities in non-NPT states.'}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'وبما أن إسرائيل ليست عضواً في معاهدة NPT، فهي تطبق اتفاق INFCIRC/66 على مفاعل سوريك البحثي (IRR-1) وحده، بينما يبقى مفاعل ديمونة (IRR-2) خارج أي تفتيش أو ضمانات دولية.'
                    : 'As a non-party to the NPT, Israel applies INFCIRC/66 safeguards solely to the smaller Soreq research reactor (IRR-1), leaving Dimona (IRR-2) completely outside international verification.'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'الأمم المتحدة ومؤتمر الشرق الأوسط الخالي من أسلحة الدمار الشامل' : 'UN Middle East WMD-Free Zone Process'}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'منذ اعتماد قرار الشرق الأوسط في مؤتمر تمديد NPT عام 1995، تواصل النقاش الدبلوماسي حول إخلاء المنطقة من الأسلحة النووية وأسلحة الدمار الشامل. وعملاً بقرار الجمعية العامة A/DEC/73/546 (ديسمبر 2018)، عُقدت دورات سنوية متواصلة بين 2019 و2025 في الأمم المتحدة لبحث معاهدة إقليمية ملزمة.'
                    : 'Since the 1995 NPT Middle East Resolution, multilateral diplomacy has focused on establishing a Middle East WMD-Free Zone. Mandated by UNGA decision A/DEC/73/546 (December 2018), annual UN conference sessions met from 2019 to 2025 to negotiate a legally binding treaty.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800">
                    <p className="font-bold mb-1">{isAr ? 'الدول العربية وإيران' : 'Arab States & Iran'}</p>
                    <p className="text-slate-600 dark:text-slate-400">
                      {isAr ? 'تدعو بانتظام لانضمام إسرائيل إلى NPT وإخضاع جميع منشآتها (بما فيها ديمونة) لضمانات الوكالة.' : 'Consistently advocate Israeli NPT accession and IAEA safeguards over all facilities including Dimona.'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800">
                    <p className="font-bold mb-1">{isAr ? 'إسرائيل والولايات المتحدة' : 'Israel & United States'}</p>
                    <p className="text-slate-600 dark:text-slate-400">
                      {isAr ? 'قاطعتا مؤتمر A/DEC/73/546 وتربط إسرائيل أي ترتيبات نووية إقليمية بسلام شامل وترتيبات أمنية متبادلة.' : 'Did not attend the A/DEC/73/546 conference; Israel ties regional nuclear arrangements to comprehensive peace.'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800">
                    <p className="font-bold mb-1">{isAr ? 'القوى الدولية والأمم المتحدة' : 'Major Powers & IAEA GC'}</p>
                    <p className="text-slate-600 dark:text-slate-400">
                      {isAr ? 'تؤكد بيانات NPT والجمعية العامة على عالمية المعاهدة مع تباينات في آليات التنفيذ والتصويت داخل المؤتمر العام للوكالة.' : 'Major powers reaffirm NPT universality while differing over procedural resolutions at annual IAEA General Conferences.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 7: HISTORICAL FIGURES */}
          <section id="dimona-figures" className="scroll-mt-20 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                <h2 className="text-xl sm:text-2xl font-bold">
                  {isAr ? '7. الشخصيات التاريخية والسياسية والعلمية' : '7. Key Historical Figures'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs no-print">
                {(
                  [
                    ['all', isAr ? 'الكل' : 'All'],
                    ['political', isAr ? 'قيادة سياسية' : 'Political'],
                    ['scientific', isAr ? 'علماء' : 'Scientific'],
                    ['whistleblower', isAr ? 'مُبلِّغ داخلي' : 'Whistleblower'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFigureFilter(val)}
                    className={`rounded-md border px-2.5 py-1 font-medium ${
                      figureFilter === val
                        ? 'bg-sky-700 text-white border-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFigures.map((fig) => (
                <article
                  key={fig.id}
                  onClick={() => setSelectedFigure(fig)}
                  className="group cursor-pointer rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden hover:border-sky-500/70 transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-900 overflow-hidden relative">
                    {fig.photoUrl ? (
                      <img
                        src={fig.photoUrl}
                        alt={isAr ? fig.arabicName : fig.name}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Users className="h-10 w-10" />
                      </div>
                    )}
                    {!fig.published && (
                      <span className="absolute top-2 start-2 rounded bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        {isAr ? 'مخفي' : 'Hidden'}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                        {fig.roleLabel[language]}
                      </p>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {isAr ? fig.arabicName : fig.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {isAr ? `${fig.name} · ${fig.lifespan}` : `${fig.arabicName} · ${fig.lifespan}`}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 pt-1 line-clamp-3">
                        {fig.summary[language]}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                      {isAr ? 'عرض السيرة والمصدر ←' : 'View biography & source →'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 8: PHOTO GALLERY & REGIONAL MAP */}
          <section id="dimona-gallery" className="scroll-mt-20 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                <h2 className="text-xl sm:text-2xl font-bold">
                  {isAr ? '8. معرض الصور الموثقة والخريطة الجغرافية' : '8. Verified Imagery & Regional Map'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs no-print">
                {(
                  [
                    ['all', isAr ? 'الكل' : 'All'],
                    ['site-imagery', isAr ? 'صور ديمونة الحقيقية' : 'Actual Dimona'],
                    ['map', isAr ? 'خريطة الموقع' : 'Map'],
                    ['comparative-hwr', isAr ? 'صور مقارنة (ليست لديمونة)' : 'Comparative HWR'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setGalleryFilter(val)}
                    className={`rounded-md border px-2.5 py-1 font-medium ${
                      galleryFilter === val
                        ? 'bg-sky-700 text-white border-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Map highlight card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 items-center">
              <div className="lg:col-span-5 relative flex items-center justify-center bg-slate-100 dark:bg-slate-900 rounded-lg p-3 overflow-hidden max-h-[340px]">
                <div className="relative h-[300px] w-auto">
                  <img
                    src="/src/assets/photos/dimona-region-map.svg"
                    alt={isAr ? 'خريطة الموقع التقريبي لمركز النقب قرب ديمونة' : 'Map indicating approximate location of Dimona / NNRC'}
                    className="h-full w-auto object-contain"
                  />
                  {/* Approximate geographic marker for Dimona / NNRC (~31.001N, 35.145E) */}
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                    style={{ left: '53%', top: '57%' }}
                  >
                    <span className="h-4 w-4 rounded-full bg-rose-600 ring-4 ring-rose-500/40 animate-pulse" />
                    <span className="mt-0.5 rounded bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-bold text-white whitespace-nowrap">
                      Dimona / IRR-2
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-3 text-sm">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                  <MapPin className="h-4 w-4" />
                  <span>{isAr ? 'الموقع الجغرافي التقريبي' : 'Approximate Geographical Location'}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'صحراء النقب – جنوب شرق بلدة ديمونة' : 'Negev Desert — Southeast of Dimona'}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'يقع مركز الأبحاث النووية في النقب على بُعد نحو 13 كيلومتراً جنوب شرق مدينة ديمونة عند الإحداثيات التقريبية 31.001° شمالاً و35.145° شرقاً. اختير الموقع تاريخياً لبعده عن التجمعات السكانية الكثيفة وطبيعته الصحراوية المعزولة.'
                    : 'The Negev Nuclear Research Center lies approximately 13 km southeast of the town of Dimona near 31.001°N, 35.145°E, sited in an arid desert zone away from dense urban centers.'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isAr
                    ? 'مصدر الخريطة الأساسية: Wikimedia Commons (CC BY-SA 3.0 de). العلامة توضح الموضع التقريبي للأغراض التعليمية.'
                    : 'Base map source: Wikimedia Commons (CC BY-SA 3.0 de). Marker indicates approximate location for educational reference.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative aspect-[16/10] bg-slate-900 overflow-hidden group text-start"
                  >
                    <img
                      src={item.url}
                      alt={item.title[language]}
                      className={`w-full h-full ${item.category === 'map' ? 'object-contain bg-slate-100 dark:bg-slate-900 p-2' : 'object-cover'} group-hover:scale-[1.03] transition-transform duration-300`}
                    />
                    <span
                      className={`absolute top-2 start-2 rounded px-2 py-0.5 text-[10px] font-bold ${
                        item.isActualDimona
                          ? 'bg-emerald-700 text-white'
                          : 'bg-amber-600 text-white'
                      }`}
                    >
                      {item.isActualDimona
                        ? isAr
                          ? 'موقع ديمونة الفعلي'
                          : 'Actual Dimona Site'
                        : isAr
                          ? 'صورة مقارنة (ليست لديمونة)'
                          : 'Comparative — Not Dimona'}
                    </span>
                    <span className="absolute bottom-2 end-2 rounded-full bg-slate-950/75 p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="space-y-1">
                      <p className="text-[11px] font-medium text-slate-500">
                        {item.categoryLabel[language]} · {item.date}
                      </p>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.title[language]}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                        {item.description[language]}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="truncate">{item.license}</span>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                      >
                        <span>{isAr ? 'المصدر' : 'Source'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 9: SCIENTIFIC REFERENCES */}
          <section id="dimona-refs" className="scroll-mt-20 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                <h2 className="text-xl sm:text-2xl font-bold">
                  {isAr ? '9. المراجع العلمية والوثائق الدولية الموثقة' : '9. Verified Scientific & Institutional References'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs no-print">
                {(
                  [
                    ['all', isAr ? 'الكل' : 'All'],
                    ['report', isAr ? 'تقارير بحثية' : 'Reports'],
                    ['archive', isAr ? 'أرشيف تاريخي' : 'Archives'],
                    ['un-iaea', isAr ? 'الأمم المتحدة / IAEA' : 'UN / IAEA'],
                    ['academic', isAr ? 'أكاديمي' : 'Academic'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRefFilter(val)}
                    className={`rounded-md border px-2.5 py-1 font-medium ${
                      refFilter === val
                        ? 'bg-sky-700 text-white border-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRefs.map((r) => (
                <article
                  key={r.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="font-semibold text-sky-700 dark:text-sky-400">{r.organization}</span>
                      <span className="font-mono">{r.year}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {r.title[language]}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {isAr ? `المؤلف / الجهة: ${r.author}` : `Author: ${r.author}`}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {r.summary[language]}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1">
                      {r.epistemicNote[language]}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-900 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(r)}
                      className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{isAr ? 'معاينة البطاقة الوثائقية' : 'Open Document View'}</span>
                    </button>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
                    >
                      <span>{isAr ? 'الرابط الأصلي' : 'Original Source'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 10: GLOSSARY */}
          <section id="dimona-glossary" className="scroll-mt-20 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold">
              {isAr ? '10. القاموس العلمي والمصطلحات الأساسية' : '10. Scientific & Policy Glossary'}
            </h2>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((g) => (
                <div
                  key={g.termEn}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-1.5"
                >
                  <dt className="text-sm font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-baseline justify-between gap-2">
                    <span>{isAr ? g.termAr : g.termEn}</span>
                    <span className="text-xs font-mono font-normal text-sky-700 dark:text-sky-400">
                      {isAr ? g.termEn : g.termAr}
                    </span>
                  </dt>
                  <dd className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {g.definition[language]}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      )}

      {/* FIGURE DETAIL MODAL */}
      {selectedFigure && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedFigure(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3.5">
              <h3 className="text-base font-bold">{isAr ? selectedFigure.arabicName : selectedFigure.name}</h3>
              <button type="button" onClick={() => setSelectedFigure(null)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-5">
                {selectedFigure.photoUrl && (
                  <img
                    src={selectedFigure.photoUrl}
                    alt={selectedFigure.name}
                    className="w-36 h-44 object-cover object-top rounded-lg border border-slate-200 dark:border-slate-800 shrink-0"
                  />
                )}
                <div className="space-y-2 text-xs sm:text-sm">
                  <p className="font-semibold text-sky-700 dark:text-sky-400">{selectedFigure.roleLabel[language]}</p>
                  <p className="font-mono text-xs text-slate-500">
                    {selectedFigure.name} · {selectedFigure.lifespan} · {selectedFigure.nationality[language]}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{selectedFigure.biography[language]}</p>
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 text-xs">
                <p className="font-bold mb-1">{isAr ? 'الدور التاريخي الموثق:' : 'Documented Historical Role:'}</p>
                <p className="text-slate-600 dark:text-slate-300">{selectedFigure.historicalContribution[language]}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span>
                  {selectedFigure.photoCredit || 'Archival'} · {selectedFigure.photoLicense || ''}
                </span>
                <a
                  href={selectedFigure.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline"
                >
                  <span>{isAr ? 'المرجع الموثق' : 'Reference Source'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-3 text-slate-100"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                    lightboxItem.isActualDimona ? 'bg-emerald-700 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {lightboxItem.isActualDimona
                    ? isAr
                      ? 'موقع ديمونة الفعلي'
                      : 'Actual Dimona'
                    : isAr
                      ? 'صورة مقارنة'
                      : 'Comparative Only'}
                </span>
                <h3 className="text-sm font-bold truncate">{lightboxItem.title[language]}</h3>
              </div>
              <button type="button" onClick={() => setLightboxItem(null)} className="p-1.5 rounded hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightboxItem.url}
              alt={lightboxItem.title[language]}
              className="w-full max-h-[65vh] object-contain rounded-lg bg-black"
            />
            <p className="text-xs leading-relaxed text-slate-300">{lightboxItem.description[language]}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>
                {lightboxItem.sourceName} · {lightboxItem.credit} · {lightboxItem.date}
              </span>
              <a
                href={lightboxItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:underline"
              >
                {lightboxItem.license}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* DOCUMENT / PDF VIEWER MODAL */}
      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="h-4 w-4 text-sky-600 shrink-0" />
                <h3 className="text-sm font-bold truncate">{activeDoc.title[language]}</h3>
              </div>
              <button type="button" onClick={() => setActiveDoc(null)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 dark:bg-slate-900 rounded-lg p-3.5 border border-slate-200 dark:border-slate-800">
                <div><dt className="text-slate-500">{isAr ? 'الجهة' : 'Organization'}</dt><dd className="font-semibold mt-0.5">{activeDoc.organization}</dd></div>
                <div><dt className="text-slate-500">{isAr ? 'المؤلف' : 'Author'}</dt><dd className="font-semibold mt-0.5">{activeDoc.author}</dd></div>
                <div><dt className="text-slate-500">{isAr ? 'سنة النشر' : 'Year'}</dt><dd className="font-mono font-semibold mt-0.5">{activeDoc.year}</dd></div>
              </dl>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activeDoc.summary[language]}</p>
              <div className="rounded-lg border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-3.5 text-xs text-sky-900 dark:text-sky-200">
                <strong>{isAr ? 'ملاحظة منهجية: ' : 'Epistemic Note: '}</strong>
                {activeDoc.epistemicNote[language]}
              </div>
              {activeDoc.pdfUrl && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden h-[380px]">
                  <iframe
                    src={activeDoc.pdfUrl}
                    title={activeDoc.title[language]}
                    className="w-full h-full bg-white"
                  />
                </div>
              )}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
                >
                  <span>{isAr ? 'فتح الوثيقة في موقعها الرسمي' : 'Open Official Publication'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN CMS MODAL */}
      {adminModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setAdminModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-2">
                {adminToken ? <Unlock className="h-4 w-4 text-emerald-600" /> : <Lock className="h-4 w-4 text-slate-500" />}
                <h3 className="text-sm font-bold">
                  {isAr ? 'لوحة إدارة محتوى موسوعة ديمونة' : 'Dimona Encyclopedia Content Manager'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {adminToken && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {isAr ? 'تسجيل خروج' : 'Sign Out'}
                  </button>
                )}
                <button type="button" onClick={() => setAdminModalOpen(false)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {adminError && (
                <div className="rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-800 px-3.5 py-2 text-xs text-rose-800 dark:text-rose-200">
                  {adminError}
                </div>
              )}

              {!adminToken ? (
                <form onSubmit={handleAdminLogin} className="max-w-sm mx-auto py-8 space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 text-center">
                    {isAr
                      ? 'أدخل رمز مرور المدير نفسه المستخدم في المكتبة النووية الرقمية لإضافة أو تعديل أو إخفاء الأحداث والشخصيات والمراجع.'
                      : 'Enter the same administrator passcode configured for the Nuclear Digital Library to manage timeline events, figures, and references.'}
                  </p>
                  <input
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={isAr ? 'رمز مرور المدير' : 'Admin Passcode'}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="submit"
                    disabled={adminBusy}
                    className="w-full rounded-lg bg-sky-700 dark:bg-sky-500 py-2 text-sm font-semibold text-white dark:text-slate-950 disabled:opacity-50"
                  >
                    {adminBusy ? (isAr ? 'جاري التحقق...' : 'Signing in...') : isAr ? 'دخول المدير' : 'Unlock Editor'}
                  </button>
                </form>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs">
                    {(
                      [
                        ['timeline', isAr ? 'التسلسل الزمني' : 'Timeline'],
                        ['figures', isAr ? 'الشخصيات التاريخية' : 'Figures'],
                        ['references', isAr ? 'المراجع العلمية' : 'References'],
                      ] as const
                    ).map(([tab, label]) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setCmsTab(tab);
                          setEditingTimeline(null);
                          setEditingFigure(null);
                          setEditingRef(null);
                        }}
                        className={`rounded-md px-3 py-1.5 font-semibold ${
                          cmsTab === tab
                            ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* TIMELINE CMS */}
                  {cmsTab === 'timeline' && data && (
                    <div className="space-y-4">
                      {!editingTimeline ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingTimeline({
                                year: '',
                                title: { ar: '', en: '' },
                                description: { ar: '', en: '' },
                                epistemicLevel: 'verified-fact',
                                sourceRef: data.references[0]?.id || '',
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isAr ? 'إضافة حدث زمني' : 'Add Timeline Event'}</span>
                          </button>
                          <div className="space-y-2">
                            {data.timeline.map((ev) => (
                              <div key={ev.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-xs">
                                <div className="min-w-0">
                                  <span className="font-mono font-bold text-sky-700 dark:text-sky-400 me-2">{ev.year}</span>
                                  <span className="font-semibold">{ev.title[language]}</span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button type="button" onClick={() => setEditingTimeline(ev)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button type="button" onClick={() => deleteTimelineEvent(ev.id)} className="p-1.5 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <form onSubmit={saveTimelineEvent} className="space-y-3 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                              required
                              placeholder={isAr ? 'السنة (مثال: 2026)' : 'Year'}
                              value={editingTimeline.year || ''}
                              onChange={(e) => setEditingTimeline({ ...editingTimeline, year: e.target.value })}
                              className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
                            />
                            <select
                              value={editingTimeline.epistemicLevel || 'assessment'}
                              onChange={(e) =>
                                setEditingTimeline({
                                  ...editingTimeline,
                                  epistemicLevel: e.target.value as EpistemicLevel,
                                })
                              }
                              className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                            >
                              <option value="verified-fact">{isAr ? 'حقيقة موثقة' : 'Verified Fact'}</option>
                              <option value="assessment">{isAr ? 'تقدير دولي' : 'Assessment'}</option>
                              <option value="unconfirmed">{isAr ? 'غير مؤكد رسمياً' : 'Unconfirmed'}</option>
                            </select>
                            <select
                              value={editingTimeline.sourceRef || ''}
                              onChange={(e) => setEditingTimeline({ ...editingTimeline, sourceRef: e.target.value })}
                              className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                            >
                              <option value="">{isAr ? 'اختر المصدر' : 'Select Source'}</option>
                              {data.references.map((r) => (
                                <option key={r.id} value={r.id}>
                                  {r.organization} ({r.year})
                                </option>
                              ))}
                            </select>
                          </div>
                          <input
                            required
                            placeholder={isAr ? 'العنوان بالعربية' : 'Arabic Title'}
                            value={editingTimeline.title?.ar || ''}
                            onChange={(e) =>
                              setEditingTimeline({
                                ...editingTimeline,
                                title: { ar: e.target.value, en: editingTimeline.title?.en || '' },
                              })
                            }
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
                          />
                          <input
                            placeholder={isAr ? 'العنوان بالإنجليزية' : 'English Title'}
                            value={editingTimeline.title?.en || ''}
                            onChange={(e) =>
                              setEditingTimeline({
                                ...editingTimeline,
                                title: { ar: editingTimeline.title?.ar || '', en: e.target.value },
                              })
                            }
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
                          />
                          <textarea
                            rows={3}
                            placeholder={isAr ? 'الوصف بالعربية' : 'Arabic Description'}
                            value={editingTimeline.description?.ar || ''}
                            onChange={(e) =>
                              setEditingTimeline({
                                ...editingTimeline,
                                description: { ar: e.target.value, en: editingTimeline.description?.en || '' },
                              })
                            }
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
                          />
                          <textarea
                            rows={3}
                            placeholder={isAr ? 'الوصف بالإنجليزية' : 'English Description'}
                            value={editingTimeline.description?.en || ''}
                            onChange={(e) =>
                              setEditingTimeline({
                                ...editingTimeline,
                                description: { ar: editingTimeline.description?.ar || '', en: e.target.value },
                              })
                            }
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
                          />
                          <div className="flex gap-2">
                            <button type="submit" disabled={adminBusy} className="rounded bg-sky-700 px-4 py-1.5 font-semibold text-white">
                              {isAr ? 'حفظ' : 'Save'}
                            </button>
                            <button type="button" onClick={() => setEditingTimeline(null)} className="rounded border border-slate-300 dark:border-slate-700 px-4 py-1.5">
                              {isAr ? 'إلغاء' : 'Cancel'}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {/* FIGURES CMS */}
                  {cmsTab === 'figures' && data && (
                    <div className="space-y-4">
                      {!editingFigure ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingFigure({
                                name: '',
                                arabicName: '',
                                lifespan: '',
                                roleCategory: 'scientific',
                                roleLabel: { ar: '', en: '' },
                                nationality: { ar: '', en: '' },
                                summary: { ar: '', en: '' },
                                biography: { ar: '', en: '' },
                                historicalContribution: { ar: '', en: '' },
                                sourceUrl: 'https://nsarchive.gwu.edu/',
                                published: true,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isAr ? 'إضافة شخصية' : 'Add Figure'}</span>
                          </button>
                          <div className="space-y-2">
                            {data.figures.map((fig) => (
                              <div key={fig.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-xs">
                                <div className="min-w-0">
                                  <span className="font-semibold">{isAr ? fig.arabicName : fig.name}</span>
                                  <span className="text-slate-500 ms-2">({fig.roleCategory})</span>
                                  {!fig.published && <span className="ms-2 text-amber-600 font-bold">[{isAr ? 'مخفي' : 'Hidden'}]</span>}
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button type="button" onClick={() => toggleFigurePublished(fig)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800" title="Toggle Visibility">
                                    {fig.published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                                  </button>
                                  <button type="button" onClick={() => setEditingFigure(fig)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button type="button" onClick={() => deleteFigure(fig.id)} className="p-1.5 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <form onSubmit={saveFigure} className="space-y-3 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input required placeholder="English Name" value={editingFigure.name || ''} onChange={(e) => setEditingFigure({ ...editingFigure, name: e.target.value })} className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                            <input placeholder={isAr ? 'الاسم بالعربية' : 'Arabic Name'} value={editingFigure.arabicName || ''} onChange={(e) => setEditingFigure({ ...editingFigure, arabicName: e.target.value })} className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                            <select value={editingFigure.roleCategory || 'scientific'} onChange={(e) => setEditingFigure({ ...editingFigure, roleCategory: e.target.value as DimonaFigure['roleCategory'] })} className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2">
                              <option value="political">{isAr ? 'سياسي' : 'Political'}</option>
                              <option value="scientific">{isAr ? 'علمي' : 'Scientific'}</option>
                              <option value="whistleblower">{isAr ? 'مُبلِّغ داخلي' : 'Whistleblower'}</option>
                            </select>
                          </div>
                          <div className="flex flex-wrap items-center gap-3">
                            <input placeholder="Source URL (https://...)" value={editingFigure.sourceUrl || ''} onChange={(e) => setEditingFigure({ ...editingFigure, sourceUrl: e.target.value })} className="flex-1 min-w-[200px] rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                            <label className="inline-flex items-center gap-1.5 rounded border border-slate-300 dark:border-slate-700 px-3 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                              <Upload className="h-3.5 w-3.5" />
                              <span>{uploadingPhoto ? '...' : isAr ? 'رفع صورة' : 'Upload Photo'}</span>
                              <input
                                type="file"
                                accept="image/jpeg,image/png"
                                className="hidden"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleUploadFigurePhoto(f);
                                }}
                              />
                            </label>
                          </div>
                          <textarea rows={2} placeholder={isAr ? 'ملخص بالعربية' : 'Arabic Summary'} value={editingFigure.summary?.ar || ''} onChange={(e) => setEditingFigure({ ...editingFigure, summary: { ar: e.target.value, en: editingFigure.summary?.en || '' } })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <textarea rows={3} placeholder={isAr ? 'سيرة بالعربية' : 'Arabic Biography'} value={editingFigure.biography?.ar || ''} onChange={(e) => setEditingFigure({ ...editingFigure, biography: { ar: e.target.value, en: editingFigure.biography?.en || '' } })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <div className="flex gap-2">
                            <button type="submit" disabled={adminBusy} className="rounded bg-sky-700 px-4 py-1.5 font-semibold text-white">{isAr ? 'حفظ' : 'Save'}</button>
                            <button type="button" onClick={() => setEditingFigure(null)} className="rounded border border-slate-300 dark:border-slate-700 px-4 py-1.5">{isAr ? 'إلغاء' : 'Cancel'}</button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {/* REFERENCES CMS */}
                  {cmsTab === 'references' && data && (
                    <div className="space-y-4">
                      {!editingRef ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingRef({
                                title: { ar: '', en: '' },
                                author: '',
                                organization: '',
                                year: String(new Date().getFullYear()),
                                type: 'report',
                                summary: { ar: '', en: '' },
                                url: 'https://',
                                epistemicNote: { ar: '', en: '' },
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isAr ? 'إضافة مرجع' : 'Add Reference'}</span>
                          </button>
                          <div className="space-y-2">
                            {data.references.map((r) => (
                              <div key={r.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-xs">
                                <div className="min-w-0 truncate">
                                  <span className="font-semibold">{r.title[language]}</span>
                                  <span className="text-slate-500 ms-2">({r.organization}, {r.year})</span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button type="button" onClick={() => setEditingRef(r)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button type="button" onClick={() => deleteReference(r.id)} className="p-1.5 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <form onSubmit={saveReference} className="space-y-3 text-xs">
                          <input required placeholder={isAr ? 'العنوان بالعربية' : 'Arabic Title'} value={editingRef.title?.ar || ''} onChange={(e) => setEditingRef({ ...editingRef, title: { ar: e.target.value, en: editingRef.title?.en || '' } })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <input placeholder={isAr ? 'العنوان بالإنجليزية' : 'English Title'} value={editingRef.title?.en || ''} onChange={(e) => setEditingRef({ ...editingRef, title: { ar: editingRef.title?.ar || '', en: e.target.value } })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input placeholder={isAr ? 'المؤسسة' : 'Organization'} value={editingRef.organization || ''} onChange={(e) => setEditingRef({ ...editingRef, organization: e.target.value })} className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                            <input placeholder={isAr ? 'المؤلف' : 'Author'} value={editingRef.author || ''} onChange={(e) => setEditingRef({ ...editingRef, author: e.target.value })} className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                            <input placeholder={isAr ? 'السنة' : 'Year'} value={editingRef.year || ''} onChange={(e) => setEditingRef({ ...editingRef, year: e.target.value })} className="rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          </div>
                          <input required type="url" placeholder="https://..." value={editingRef.url || ''} onChange={(e) => setEditingRef({ ...editingRef, url: e.target.value })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <input type="url" placeholder="Optional Direct PDF URL (https://...)" value={editingRef.pdfUrl || ''} onChange={(e) => setEditingRef({ ...editingRef, pdfUrl: e.target.value })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <textarea rows={2} placeholder={isAr ? 'ملخص بالعربية' : 'Arabic Summary'} value={editingRef.summary?.ar || ''} onChange={(e) => setEditingRef({ ...editingRef, summary: { ar: e.target.value, en: editingRef.summary?.en || '' } })} className="w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" />
                          <div className="flex gap-2">
                            <button type="submit" disabled={adminBusy} className="rounded bg-sky-700 px-4 py-1.5 font-semibold text-white">{isAr ? 'حفظ' : 'Save'}</button>
                            <button type="button" onClick={() => setEditingRef(null)} className="rounded border border-slate-300 dark:border-slate-700 px-4 py-1.5">{isAr ? 'إلغاء' : 'Cancel'}</button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
