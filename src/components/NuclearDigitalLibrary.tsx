import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  BookOpen,
  Download,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Shield,
  ArrowLeft,
  ArrowRight,
  ZoomIn,
  ZoomOut,
  Edit3,
  Plus,
  FolderPlus,
  MessageSquareText,
  FileText,
} from 'lucide-react';
import { Language } from '../types';
import {
  COLLECTION_LABELS,
  LICENSE_LABELS,
  LibraryCatalogStats,
  LibraryCategory,
  LibraryCollectionType,
  LibraryItem,
  LibraryReadingList,
  LibrarySource,
} from '../data/libraryTypes';
import { LibraryAdminModal } from './LibraryAdminModal';
import { LibraryAiPanel } from './LibraryAiPanel';
import { REACTOR_COMPONENTS } from '../data/components';

interface NuclearDigitalLibraryProps {
  language: Language;
  onOpenComponent: (componentId: string) => void;
  onOpenCountry: (countryName: string) => void;
}

const LIBRARY_FAVS_KEY = 'wna_library_favorites_v1';
const READING_LISTS_KEY = 'wna_library_reading_lists_v1';

const LibraryCoverImage: React.FC<{
  src?: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  lazy?: boolean;
}> = ({ src, alt, fallbackLabel, className = '', lazy = false }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="h-full w-full blueprint-grid flex flex-col items-center justify-center p-4 text-center">
        <FileText className="h-8 w-8 text-slate-400 mb-2" />
        <span className="text-xs font-medium text-slate-500">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={lazy ? 'lazy' : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const NuclearDigitalLibrary: React.FC<NuclearDigitalLibraryProps> = ({
  language,
  onOpenComponent,
  onOpenCountry,
}) => {
  const isAr = language === 'ar';
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [categories, setCategories] = useState<LibraryCategory[]>([]);
  const [sources, setSources] = useState<LibrarySource[]>([]);
  const [stats, setStats] = useState<LibraryCatalogStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Filters & view state
  const [collection, setCollection] = useState<'all' | LibraryCollectionType>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [reactorTypeFilter, setReactorTypeFilter] = useState<string>('all');
  const [componentFilter, setComponentFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [fileTypeFilter, setFileTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'featured' | 'title'>('featured');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Detail & panels
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerZoom, setReaderZoom] = useState(100);
  const [excerptQuery, setExcerptQuery] = useState('');
  const [showAi, setShowAi] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [editingItem, setEditingItem] = useState<LibraryItem | null>(null);
  // Admin Bearer token kept strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);

  // User favorites & personal reading lists (localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(LIBRARY_FAVS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [readingLists, setReadingLists] = useState<LibraryReadingList[]>(() => {
    try {
      const raw = localStorage.getItem(READING_LISTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [newListName, setNewListName] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const fetchCatalog = async () => {
    try {
      setLoadError(null);
      const res = await fetch('/api/library/bootstrap');
      if (!res.ok) throw new Error('Failed to load catalog.');
      const data = await res.json();
      setItems(data.items || []);
      setCategories(data.categories || []);
      setSources(data.sources || []);
      setStats(data.stats || null);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر تحميل بيانات المكتبة.'
            : 'Unable to load library catalog.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LIBRARY_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(READING_LISTS_KEY, JSON.stringify(readingLists));
    } catch {
      // ignore
    }
  }, [readingLists]);

  const countries = useMemo(
    () => Array.from(new Set(items.map((i) => i.country).filter(Boolean))).sort(),
    [items],
  );
  const reactorTypes = useMemo(
    () => Array.from(new Set(items.map((i) => i.reactorType).filter(Boolean))).sort(),
    [items],
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => {
        if (item.reviewStatus === 'pending-review' && !adminToken) return false;
        if (onlyFavorites && !favorites.includes(item.id)) return false;
        if (collection !== 'all' && item.collection !== collection) return false;
        if (countryFilter !== 'all' && item.country !== countryFilter) return false;
        if (reactorTypeFilter !== 'all' && item.reactorType !== reactorTypeFilter) return false;
        if (componentFilter !== 'all' && item.componentId !== componentFilter) return false;
        if (langFilter !== 'all' && item.language !== langFilter) return false;
        if (fileTypeFilter === 'uploaded' && !item.file) return false;
        if (fileTypeFilter === 'external' && item.file) return false;
        if (fileTypeFilter === 'pdf' && !item.file?.mimeType.includes('pdf')) return false;
        if (!q) return true;
        const hay = `${item.title.ar} ${item.title.en} ${item.description.ar} ${item.description.en} ${item.country} ${item.reactorName} ${item.reactorType} ${item.authors.join(' ')} ${item.keywords.join(' ')} ${item.sourceName} ${item.searchableExcerpt} ${item.year}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return b.year - a.year;
        if (sortBy === 'title') return a.title[language].localeCompare(b.title[language]);
        // featured
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.year - a.year;
      });
  }, [
    items,
    collection,
    countryFilter,
    reactorTypeFilter,
    componentFilter,
    langFilter,
    fileTypeFilter,
    sortBy,
    query,
    language,
    onlyFavorites,
    favorites,
    adminToken,
  ]);

  const activeItem = useMemo(
    () => items.find((i) => i.id === activeItemId) || null,
    [items, activeItemId],
  );

  const similarItems = useMemo(() => {
    if (!activeItem) return [];
    return items
      .filter(
        (i) =>
          i.id !== activeItem.id &&
          (i.collection === activeItem.collection ||
            i.country === activeItem.country ||
            (activeItem.componentId && i.componentId === activeItem.componentId)),
      )
      .slice(0, 3);
  }, [items, activeItem]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleCreateReadingList = () => {
    const clean = newListName.trim();
    if (!clean) return;
    setReadingLists((prev) => [
      {
        id: `rl-${Date.now()}`,
        name: clean,
        itemIds: activeItem ? [activeItem.id] : [],
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setNewListName('');
  };

  const toggleItemInList = (listId: string, itemId: string) => {
    setReadingLists((prev) =>
      prev.map((rl) =>
        rl.id === listId
          ? {
              ...rl,
              itemIds: rl.itemIds.includes(itemId)
                ? rl.itemIds.filter((x) => x !== itemId)
                : [...rl.itemIds, itemId],
            }
          : rl,
      ),
    );
  };

  // Independent Bibliographic Record Page
  if (activeItem) {
    const isFav = favorites.includes(activeItem.id);
    const canDownloadFile =
      activeItem.file && activeItem.licenseStatus !== 'reference-only';
    const fileUrl = activeItem.file
      ? `/api/library/files/${encodeURIComponent(activeItem.file.storedName)}`
      : null;
    const isPdf = activeItem.file?.mimeType.includes('pdf');
    const excerptLines = (activeItem.searchableExcerpt || '')
      .split(/(?<=\.)\s+/)
      .filter(Boolean);
    const matchingExcerptLines = excerptQuery.trim()
      ? excerptLines.filter((l) =>
          l.toLowerCase().includes(excerptQuery.trim().toLowerCase()),
        )
      : excerptLines;
    const linkedComp = activeItem.componentId
      ? REACTOR_COMPONENTS.find((c) => c.id === activeItem.componentId)
      : undefined;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveItemId(null);
              setReaderOpen(false);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-sky-400 hover:underline"
          >
            {isAr ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            <span>{isAr ? 'العودة إلى المكتبة النووية الرقمية' : 'Back to Nuclear Digital Library'}</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavorite(activeItem.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                isFav
                  ? 'border-sky-600 bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {isFav ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              <span>{isFav ? (isAr ? 'محفوظ في المفضلة' : 'Saved') : (isAr ? 'حفظ في المفضلة' : 'Save')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAi(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <MessageSquareText className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>{isAr ? 'اسأل المساعد عن هذه الوثيقة' : 'Analyze with Assistant'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingItem(activeItem);
                setShowAdmin(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>{isAr ? 'تعديل' : 'Edit'}</span>
            </button>
          </div>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6">
          {/* Cover / Visual Preview */}
          <div className="lg:col-span-4 space-y-4">
            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
              <LibraryCoverImage
                src={activeItem.coverUrl}
                alt={activeItem.title[language]}
                fallbackLabel={COLLECTION_LABELS[activeItem.collection][language]}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="text-xs space-y-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 p-4 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{isAr ? 'الترخيص:' : 'License:'}</span>
                <span className="font-medium text-slate-800 dark:text-slate-200 text-end">
                  {LICENSE_LABELS[activeItem.licenseStatus][language]}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{isAr ? 'المصدر:' : 'Source:'}</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{activeItem.sourceName}</span>
              </div>
              {activeItem.pageCount && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">{isAr ? 'عدد الصفحات:' : 'Pages:'}</span>
                  <span className="font-mono font-medium tabular-nums">{activeItem.pageCount}</span>
                </div>
              )}
              {activeItem.file && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">{isAr ? 'حجم الملف:' : 'File Size:'}</span>
                  <span className="font-mono font-medium tabular-nums">
                    {(activeItem.file.sizeBytes / 1024).toFixed(1)} KB
                  </span>
                </div>
              )}
            </div>

            {/* Personal Reading Lists */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 text-xs">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <FolderPlus className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>{isAr ? 'قوائم القراءة الشخصية' : 'Personal Reading Lists'}</span>
              </h4>
              {readingLists.map((rl) => (
                <label key={rl.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rl.itemIds.includes(activeItem.id)}
                    onChange={() => toggleItemInList(rl.id, activeItem.id)}
                    className="accent-sky-600"
                  />
                  <span className="truncate">{rl.name}</span>
                  <span className="ms-auto text-slate-400 tabular-nums">({rl.itemIds.length})</span>
                </label>
              ))}
              <div className="flex gap-1.5 pt-1">
                <input
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder={isAr ? 'قائمة جديدة...' : 'New list...'}
                  className="flex-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs"
                />
                <button
                  type="button"
                  onClick={handleCreateReadingList}
                  className="rounded bg-slate-900 dark:bg-slate-100 px-2.5 py-1 text-xs font-medium text-white dark:text-slate-900"
                >
                  {isAr ? 'إنشاء' : 'Add'}
                </button>
              </div>
            </div>
          </div>

          {/* Bibliographic Record Body */}
          <div className="lg:col-span-8 space-y-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {COLLECTION_LABELS[activeItem.collection][language]} · {activeItem.country} · {activeItem.year}
              </p>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                {activeItem.title[language]}
              </h1>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                {activeItem.authors.join(' · ')} — {activeItem.publisher || activeItem.sourceName}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {activeItem.description[language]}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReaderOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {readerOpen
                    ? isAr ? 'إخفاء قارئ الوثيقة' : 'Hide Document Reader'
                    : isAr ? 'قراءة الملف / المقتطف الداخلي' : 'Read Document / Preview'}
                </span>
              </button>
              {canDownloadFile && fileUrl && (
                <a
                  href={`${fileUrl}?download=1`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" />
                  <span>{isAr ? 'تحميل الملف المصرّح' : 'Download Licensed File'}</span>
                </a>
              )}
              {activeItem.sourceUrl && (
                <a
                  href={activeItem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-700 dark:border-sky-400 px-4 py-2 text-xs font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{isAr ? 'الانتقال إلى الناشر / المصدر الأصلي' : 'Open Original Source'}</span>
                </a>
              )}
            </div>

            {/* Linked Entities */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 dark:border-slate-800 pt-4 text-xs">
              <div>
                <span className="text-slate-500">{isAr ? 'المفاعل:' : 'Reactor:'}</span>{' '}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {activeItem.reactorName} ({activeItem.reactorType})
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenCountry(activeItem.country)}
                className="font-medium text-sky-700 dark:text-sky-400 hover:underline"
              >
                {isAr ? `ملف دولة ${activeItem.country}` : `View ${activeItem.country} Profile`}
              </button>
              {linkedComp && (
                <button
                  type="button"
                  onClick={() => onOpenComponent(linkedComp.id)}
                  className="font-medium text-sky-700 dark:text-sky-400 hover:underline"
                >
                  {isAr ? `بطاقة المكوّن: ${linkedComp.name.ar}` : `Component: ${linkedComp.name.en}`}
                </button>
              )}
            </div>

            {/* Keywords */}
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {activeItem.keywords.join(' · ')}
            </div>

            {/* Embedded Reader (Real PDF Viewer OR Searchable Excerpt Reader) */}
            {readerOpen && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {isPdf
                      ? isAr ? 'قارئ PDF الداخلي' : 'Integrated PDF Reader'
                      : isAr ? 'قارئ المقتطف والبحث النصي' : 'Indexed Text Reader & Search'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setReaderZoom((z) => Math.max(70, z - 15))} className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800" aria-label="Zoom out">
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-xs tabular-nums">{readerZoom}%</span>
                    <button type="button" onClick={() => setReaderZoom((z) => Math.min(160, z + 15))} className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800" aria-label="Zoom in">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isPdf && fileUrl ? (
                  <iframe
                    src={`${fileUrl}#zoom=${readerZoom}`}
                    title={activeItem.title[language]}
                    className="w-full h-[540px] bg-white"
                  />
                ) : (
                  <div className="p-4 space-y-3">
                    <div className="relative">
                      <Search className="h-3.5 w-3.5 absolute top-2.5 start-3 text-slate-400" />
                      <input
                        value={excerptQuery}
                        onChange={(e) => setExcerptQuery(e.target.value)}
                        placeholder={isAr ? 'ابحث داخل نص المقتطف...' : 'Search inside indexed text...'}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 ps-9 pe-3 py-1.5 text-xs"
                      />
                    </div>
                    <div
                      style={{ fontSize: `${Math.round((14 * readerZoom) / 100)}px` }}
                      className="space-y-2.5 leading-relaxed text-slate-800 dark:text-slate-200 max-h-80 overflow-y-auto p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      {matchingExcerptLines.length > 0 ? (
                        matchingExcerptLines.map((line, idx) => <p key={idx}>{line}</p>)
                      ) : (
                        <p className="text-slate-500 text-xs">
                          {isAr ? 'لا توجد نتائج مطابقة داخل المقتطف.' : 'No matching passages found in excerpt.'}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </article>

        {/* AI panel scoped to this item */}
        {showAi && (
          <LibraryAiPanel
            language={language}
            items={items}
            preselectedItemIds={[activeItem.id]}
            onOpenItem={(id) => {
              setActiveItemId(id);
              setReaderOpen(false);
            }}
            onClose={() => setShowAi(false)}
          />
        )}

        {/* Similar Items */}
        {similarItems.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {isAr ? 'مواد ومراجع مشابهة' : 'Related Library Records'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {similarItems.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveItemId(s.id);
                    setReaderOpen(false);
                  }}
                  className="text-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 hover:border-sky-500 transition-colors"
                >
                  <p className="text-xs text-slate-500">
                    {COLLECTION_LABELS[s.collection][language]} · {s.country} · {s.year}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-2">
                    {s.title[language]}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {showAdmin && (
          <LibraryAdminModal
            language={language}
            stats={stats}
            categories={categories}
            items={items}
            editingItem={editingItem}
            token={adminToken}
            onSetToken={setAdminToken}
            onRefresh={fetchCatalog}
            onClose={() => {
              setShowAdmin(false);
              setEditingItem(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {isAr ? 'مستودع ببليوغرافي متخصص في مفاعلات الماء الثقيل' : 'Specialized Bibliographic Repository'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'المكتبة النووية الرقمية' : 'Nuclear Digital Library'}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {isAr
              ? 'كتب، أبحاث، صور حقيقية، مخططات هندسية، ووثائق دولية مصنفة حسب الدولة والمفاعل والمكوّن الهندسي، مع احترام كامل لحقوق النشر.'
              : 'Structured repository of books, studies, verified station photographs, vector schematics, and IAEA/CNSC reports linked to reactors, countries, and components.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAi((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-700 dark:border-sky-400 px-3.5 py-2 text-xs font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50"
          >
            <MessageSquareText className="h-4 w-4" />
            <span>{isAr ? 'مساعد البحث العلمي' : 'AI Research Assistant'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setShowAdmin(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-sky-500 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
          >
            <Shield className="h-4 w-4" />
            <span>{isAr ? 'إدارة المكتبة وإضافة ملف' : 'Manage / Add Item'}</span>
          </button>
        </div>
      </div>

      {/* Expandable AI Research Assistant */}
      {showAi && (
        <LibraryAiPanel
          language={language}
          items={items}
          onOpenItem={(id) => {
            setActiveItemId(id);
            setReaderOpen(false);
          }}
          onClose={() => setShowAi(false)}
        />
      )}

      {/* 5 Collection Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
        {[
          { id: 'all', ar: 'جميع المواد', en: 'All Collections' },
          { id: 'photos', ar: 'مكتبة الصور', en: 'Photos' },
          { id: 'diagrams', ar: 'المخططات الهندسية', en: 'Diagrams' },
          { id: 'books', ar: 'الكتب والمراجع', en: 'Books' },
          { id: 'research', ar: 'البحوث والدراسات', en: 'Research' },
          { id: 'documents', ar: 'الوثائق والتقارير', en: 'Reports' },
        ].map((c) => {
          const count =
            c.id === 'all'
              ? stats?.totalItems ?? items.length
              : stats?.byCollection?.[c.id as LibraryCollectionType] ?? 0;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCollection(c.id as typeof collection)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                collection === c.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {isAr ? c.ar : c.en} <span className="font-mono text-[11px] opacity-70 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Advanced Search & Filters */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 absolute top-2.5 start-3 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث بعنوان الكتاب، المؤلف، اسم المفاعل، الدولة، الكلمات المفتاحية...'
                  : 'Search title, author, reactor, country, keywords, excerpts...'
              }
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-xs sm:text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium ${
              onlyFavorites
                ? 'border-sky-600 bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>{isAr ? `المفضلة (${favorites.length})` : `Favorites (${favorites.length})`}</span>
          </button>
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-500'}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-500'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
          <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5">
            <option value="all">{isAr ? 'جميع الدول' : 'All Countries'}</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select value={reactorTypeFilter} onChange={(e) => setReactorTypeFilter(e.target.value)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5">
            <option value="all">{isAr ? 'كل أنواع المفاعلات' : 'All Reactor Types'}</option>
            {reactorTypes.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select value={componentFilter} onChange={(e) => setComponentFilter(e.target.value)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5">
            <option value="all">{isAr ? 'كل المكونات الهندسية' : 'All Components'}</option>
            {REACTOR_COMPONENTS.map((c) => (
              <option key={c.id} value={c.id}>{c.name[language]}</option>
            ))}
          </select>
          <select value={fileTypeFilter} onChange={(e) => setFileTypeFilter(e.target.value)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5">
            <option value="all">{isAr ? 'كل صيغ المواد' : 'All Formats'}</option>
            <option value="pdf">{isAr ? 'ملفات PDF مرفوعة' : 'Uploaded PDFs'}</option>
            <option value="uploaded">{isAr ? 'ملفات مخزنة محلياً' : 'Locally Stored Files'}</option>
            <option value="external">{isAr ? 'روابط مصادر خارجية' : 'External References'}</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5">
            <option value="featured">{isAr ? 'الترتيب: الأكثر أهمية' : 'Sort: Featured / Relevant'}</option>
            <option value="newest">{isAr ? 'الترتيب: الأحدث نشراً' : 'Sort: Newest'}</option>
            <option value="title">{isAr ? 'الترتيب: الأبجدي' : 'Sort: Title'}</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span>{isAr ? `النتائج المعروضة: ${filteredItems.length}` : `Showing ${filteredItems.length} records`}</span>
            <span>·</span>
            <select value={langFilter} onChange={(e) => setLangFilter(e.target.value)} className="bg-transparent text-slate-600 dark:text-slate-300 focus:outline-none">
              <option value="all">{isAr ? 'جميع اللغات' : 'All Languages'}</option>
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="bilingual">Bilingual</option>
            </select>
          </div>
          {sources.length > 0 && (
            <span>
              {isAr ? 'مصادر موثقة:' : 'Verified sources:'}{' '}
              {sources.slice(0, 5).map((s) => s.acronym).join(' · ')}
            </span>
          )}
        </div>
      </div>

      {/* Loading / Error / Empty */}
      {loading && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
          {isAr ? 'جاري تحميل فهرس المكتبة النووية الرقمية...' : 'Loading Nuclear Digital Library catalog...'}
        </div>
      )}
      {loadError && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-6 text-sm text-rose-800 dark:text-rose-200">
          {loadError}
        </div>
      )}
      {!loading && !loadError && filteredItems.length === 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isAr ? 'لا توجد مواد مطابقة لمعايير البحث الحالية.' : 'No bibliographic records match the current filters.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCollection('all');
              setCountryFilter('all');
              setReactorTypeFilter('all');
              setComponentFilter('all');
              setFileTypeFilter('all');
              setLangFilter('all');
              setOnlyFavorites(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
          >
            <Plus className="h-3.5 w-3.5 rotate-45" />
            <span>{isAr ? 'إعادة ضبط البحث' : 'Reset Filters'}</span>
          </button>
        </div>
      )}

      {/* Results Grid / List */}
      {!loading && !loadError && filteredItems.length > 0 && (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden hover:border-sky-500/70 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveItemId(item.id)}
                    className="block aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-start"
                  >
                    <LibraryCoverImage
                      src={item.coverUrl}
                      alt={item.title[language]}
                      fallbackLabel={COLLECTION_LABELS[item.collection][language]}
                      lazy
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {item.country} · {item.reactorType} · {item.year}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.id)}
                        aria-label={isAr ? 'حفظ في المفضلة' : 'Bookmark'}
                        className="p-1 text-slate-400 hover:text-sky-600"
                      >
                        {isFav ? <BookmarkCheck className="h-4 w-4 text-sky-600 dark:text-sky-400" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveItemId(item.id)}
                      className="mt-1.5 text-start text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors line-clamp-2"
                    >
                      {item.title[language]}
                    </button>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
                      {item.description[language]}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500 truncate">{item.sourceName}</span>
                      <button
                        type="button"
                        onClick={() => setActiveItemId(item.id)}
                        className="font-semibold text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                      >
                        {isAr ? 'عرض السجل ←' : 'Open Record →'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 divide-y divide-slate-200 dark:divide-slate-800">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">
                    {COLLECTION_LABELS[item.collection][language]} · {item.country} · {item.reactorName} · {item.year}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveItemId(item.id)}
                    className="mt-0.5 text-start text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
                  >
                    {item.title[language]}
                  </button>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {item.authors.join(', ')} — {item.sourceName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItemId(item.id)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                >
                  {isAr ? 'فتح السجل' : 'Open Record'}
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {showAdmin && (
        <LibraryAdminModal
          language={language}
          stats={stats}
          categories={categories}
          items={items}
          editingItem={editingItem}
          token={adminToken}
          onSetToken={setAdminToken}
          onRefresh={fetchCatalog}
          onClose={() => {
            setShowAdmin(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
};
