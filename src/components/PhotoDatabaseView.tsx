import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Grid,
  RefreshCw,
  Search,
  ShieldCheck,
  Table as TableIcon,
  AlertCircle,
  ZoomIn,
} from 'lucide-react';
import { Language, PhotoCategory, PhotoRecord } from '../types';
import { PHOTO_LIBRARY } from '../data/media';
import { VerifiedPhoto } from './VerifiedPhoto';

interface ImageHealthItem {
  filename: string;
  sizeBytes: number;
  mime: string;
  ok: boolean;
}

interface ImageHealthResponse {
  total: number;
  okCount: number;
  totalBytes: number;
  checkedAt: string;
  files: ImageHealthItem[];
}

interface PhotoDatabaseViewProps {
  language: Language;
  onZoom: (photo: PhotoRecord) => void;
}

const CATEGORY_LABELS: Record<PhotoCategory, { ar: string; en: string }> = {
  station: { ar: 'محطات الطاقة النووية', en: 'Power Stations' },
  component: { ar: 'المكونات الهندسية', en: 'Engineering Components' },
  interior: { ar: 'القاعات الداخلية والصيانة', en: 'Interiors & Maintenance' },
  'control-room': { ar: 'غرف التحكم والمراقبة', en: 'Control Rooms' },
  historic: { ar: 'الأرشيف التاريخي', en: 'Historical Archives' },
  research: { ar: 'المفاعلات البحثية', en: 'Research Reactors' },
  safety: { ar: 'السلامة والتبريد والطوارئ', en: 'Safety & Cooling' },
  schematic: { ar: 'المخططات المرجعية', en: 'Reference Schematics' },
};

export const PhotoDatabaseView: React.FC<PhotoDatabaseViewProps> = ({
  language,
  onZoom,
}) => {
  const isAr = language === 'ar';
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [health, setHealth] = useState<ImageHealthResponse | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [healthError, setHealthError] = useState<string | null>(null);

  const countries = useMemo(
    () => Array.from(new Set(PHOTO_LIBRARY.map((p) => p.country.en))),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHOTO_LIBRARY.filter((p) => {
      if (countryFilter !== 'all' && p.country.en !== countryFilter) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = [
        p.title.ar,
        p.title.en,
        p.stationName.ar,
        p.stationName.en,
        p.sectionLabel.ar,
        p.sectionLabel.en,
        p.country.ar,
        p.country.en,
        p.caption.ar,
        p.caption.en,
        p.source,
        p.credit,
        p.license,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, countryFilter, categoryFilter]);

  const runHealthCheck = async () => {
    setCheckingHealth(true);
    setHealthError(null);
    try {
      const res = await fetch('/api/images/health');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ImageHealthResponse;
      setHealth(data);
    } catch (err) {
      setHealthError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر فحص ملفات الصور المحلية.'
            : 'Unable to verify local image files.',
      );
    } finally {
      setCheckingHealth(false);
    }
  };

  const healthByName = useMemo(() => {
    const map = new Map<string, ImageHealthItem>();
    if (health?.files) {
      for (const f of health.files) map.set(f.filename, f);
    }
    return map;
  }, [health]);

  const formatKB = (bytes: number) => `${(bytes / 1024).toFixed(0)} KB`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {isAr
              ? 'صور حقيقية محفوظة محلياً ومفهرسة مع بيانات المصدر والترخيص والتحقق'
              : 'Locally Archived Real Photographs Indexed with Source, License & Verification'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isAr
              ? 'معرض الصور الحقيقية وقاعدة بيانات الوسائط'
              : 'Real Photo Gallery & Media Database'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={runHealthCheck}
            disabled={checkingHealth}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-sky-600 ${checkingHealth ? 'animate-spin' : ''}`} />
            <span>
              {checkingHealth
                ? isAr
                  ? 'جارٍ الفحص...'
                  : 'Verifying...'
                : isAr
                  ? 'فحص سلامة التخزين المحلي'
                  : 'Verify Local Storage'}
            </span>
          </button>

          <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>{isAr ? 'شبكة الصور' : 'Gallery Grid'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" />
              <span>{isAr ? 'قاعدة البيانات' : 'Database Table'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live storage verification banner */}
      {health && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-semibold">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>
              {isAr
                ? `تم التحقق من سلامة ${health.okCount} من أصل ${health.total} ملفاً محفوظاً محلياً (${(health.totalBytes / (1024 * 1024)).toFixed(1)} MB)`
                : `Verified ${health.okCount} of ${health.total} local media files (${(health.totalBytes / (1024 * 1024)).toFixed(1)} MB)`}
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
            {new Date(health.checkedAt).toLocaleString(isAr ? 'ar-IQ' : 'en-US')}
          </span>
        </div>
      )}
      {healthError && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 flex items-center gap-2 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{healthError}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
        <div className="md:col-span-5 relative">
          <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث بالاسم أو المحطة أو المكون أو المصدر...'
                : 'Search title, station, component, credit, license...'
            }
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 ps-9 pe-3 py-2 text-xs focus:outline-none focus:border-sky-600"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs"
          >
            <option value="all">{isAr ? 'جميع الأقسام العلمية' : 'All Scientific Sections'}</option>
            {(Object.keys(CATEGORY_LABELS) as PhotoCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat][language]}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs"
          >
            <option value="all">{isAr ? 'جميع الدول' : 'All Countries'}</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-1 flex items-center justify-center font-mono text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
          {filtered.length}/{PHOTO_LIBRARY.length}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
          {isAr
            ? 'لا توجد صور مطابقة لمعايير البحث الحالية.'
            : 'No photographs match your current filters.'}
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && filtered.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((photo) => {
            const fileName = photo.url.split('/').pop() || '';
            const hItem = healthByName.get(fileName);
            return (
              <article
                key={photo.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <VerifiedPhoto
                    photo={photo}
                    language={language}
                    aspectClass="aspect-[4/3]"
                    fit={photo.category === 'schematic' ? 'contain' : 'cover'}
                    onZoom={onZoom}
                  />
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {photo.caption[language]}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-900 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>{photo.sectionLabel[language]}</span>
                  <span className="font-mono tabular-nums">
                    {hItem ? `${formatKB(hItem.sizeBytes)} · ` : ''}
                    {photo.dimensions}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Database Table View (All 8 Required Fields) */}
      {viewMode === 'table' && filtered.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          <table className="w-full text-xs text-start border-collapse min-w-[1060px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300">
                <th className="p-3 text-start font-semibold">{isAr ? 'معاينة' : 'Preview'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '1. اسم الصورة' : '1. Image Name'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '2. القسم العلمي' : '2. Scientific Section'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '3. المفاعل / الجهاز' : '3. Reactor / Device'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '4. الوصف العلمي' : '4. Scientific Description'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '5. المصدر الأصلي' : '5. Original Source'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '6. الحقوق والترخيص' : '6. License / Rights'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '7. تاريخ الإضافة' : '7. Date Added'}</th>
                <th className="p-3 text-start font-semibold">{isAr ? '8. حالة التحقق' : '8. Verification'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((photo) => {
                const fileName = photo.url.split('/').pop() || '';
                const hItem = healthByName.get(fileName);
                return (
                  <tr key={photo.id} className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() => onZoom(photo)}
                        className="group relative block h-14 w-20 overflow-hidden rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900"
                        title={isAr ? 'تكبير الصورة' : 'Zoom photo'}
                      >
                        <img
                          src={photo.url}
                          alt={photo.title[language]}
                          className={`h-full w-full ${photo.category === 'schematic' ? 'object-contain p-0.5' : 'object-cover'}`}
                          loading="lazy"
                        />
                        <span className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <ZoomIn className="h-4 w-4 text-white" />
                        </span>
                      </button>
                    </td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-slate-100 min-w-[160px]">
                      <div>{photo.title[language]}</div>
                      <div className="mt-0.5 font-mono text-[10px] font-normal text-slate-500">
                        {photo.dimensions}
                        {hItem ? ` · ${formatKB(hItem.sizeBytes)}` : ''}
                      </div>
                    </td>
                    <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {photo.sectionLabel[language]}
                    </td>
                    <td className="p-3 text-slate-700 dark:text-slate-300 min-w-[140px]">
                      <div>{photo.stationName[language]}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{photo.country[language]}</div>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-400 max-w-[260px] leading-relaxed">
                      {photo.caption[language]}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <a
                        href={photo.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline font-medium"
                      >
                        <span>{photo.source}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <div className="text-[10px] text-slate-500 mt-0.5">{photo.credit}</div>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                        {photo.license}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-600 dark:text-slate-400 whitespace-nowrap tabular-nums">
                      {photo.addedDate}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          {photo.verificationStatus === 'verified'
                            ? isAr
                              ? 'موثّقة ومحفوظة محلياً'
                              : 'Verified Local'
                            : isAr
                              ? 'قيد المراجعة'
                              : 'Pending'}
                        </span>
                      </span>
                      {hItem && !hItem.ok && (
                        <div className="text-[10px] text-rose-600 mt-0.5">
                          {isAr ? 'مفقود محلياً' : 'Missing locally'}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
