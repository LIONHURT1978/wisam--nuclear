import React, { useState } from 'react';
import {
  X,
  Upload,
  Lock,
  Plus,
  Trash2,
  FileSpreadsheet,
  DatabaseBackup,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { Language } from '../types';
import {
  COLLECTION_LABELS,
  LibraryCatalogStats,
  LibraryCategory,
  LibraryCollectionType,
  LibraryItem,
  LicenseStatus,
} from '../data/libraryTypes';
import { REACTOR_COMPONENTS } from '../data/components';

interface LibraryAdminModalProps {
  language: Language;
  stats: LibraryCatalogStats | null;
  categories: LibraryCategory[];
  items: LibraryItem[];
  editingItem?: LibraryItem | null;
  token: string | null;
  onSetToken: (token: string | null) => void;
  onRefresh: () => Promise<void>;
  onClose: () => void;
}

export const LibraryAdminModal: React.FC<LibraryAdminModalProps> = ({
  language,
  stats,
  categories,
  items,
  editingItem,
  token,
  onSetToken,
  onRefresh,
  onClose,
}) => {
  const isAr = language === 'ar';
  const [activeTab, setActiveTab] = useState<'item' | 'csv' | 'taxonomy' | 'ops'>(
    editingItem ? 'item' : 'item',
  );
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Item form state
  const [titleAr, setTitleAr] = useState(editingItem?.title.ar || '');
  const [titleEn, setTitleEn] = useState(editingItem?.title.en || '');
  const [descriptionAr, setDescriptionAr] = useState(editingItem?.description.ar || '');
  const [descriptionEn, setDescriptionEn] = useState(editingItem?.description.en || '');
  const [collection, setCollection] = useState<LibraryCollectionType>(editingItem?.collection || 'documents');
  const [categoryId, setCategoryId] = useState(editingItem?.categoryId || categories[0]?.id || 'cat-doc-iaea');
  const [subcategory, setSubcategory] = useState(editingItem?.subcategory || '');
  const [country, setCountry] = useState(editingItem?.country || 'Canada');
  const [reactorName, setReactorName] = useState(editingItem?.reactorName || '');
  const [reactorType, setReactorType] = useState(editingItem?.reactorType || 'CANDU');
  const [componentId, setComponentId] = useState(editingItem?.componentId || '');
  const [authors, setAuthors] = useState(editingItem?.authors.join(', ') || '');
  const [publisher, setPublisher] = useState(editingItem?.publisher || '');
  const [year, setYear] = useState(String(editingItem?.year || 2026));
  const [itemLang, setItemLang] = useState<'ar' | 'en' | 'bilingual'>(editingItem?.language || 'en');
  const [keywords, setKeywords] = useState(editingItem?.keywords.join(', ') || '');
  const [sourceName, setSourceName] = useState(editingItem?.sourceName || 'IAEA');
  const [sourceUrl, setSourceUrl] = useState(editingItem?.sourceUrl || '');
  const [coverUrl, setCoverUrl] = useState(editingItem?.coverUrl || '');
  const [licenseStatus, setLicenseStatus] = useState<LicenseStatus>(editingItem?.licenseStatus || 'reference-only');
  const [pageCount, setPageCount] = useState(editingItem?.pageCount ? String(editingItem.pageCount) : '');
  const [searchableExcerpt, setSearchableExcerpt] = useState(editingItem?.searchableExcerpt || '');
  const [featured, setFeatured] = useState(Boolean(editingItem?.featured));
  const [reviewStatus, setReviewStatus] = useState<'published' | 'pending-review'>(
    editingItem?.reviewStatus || 'published',
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // CSV & Taxonomy & Ops state
  const [csvText, setCsvText] = useState(
    'title_en,title_ar,collection,country,reactor_name,reactor_type,authors,year,source_url,description\n"CANDU-6 Refurbishment Overview","نظرة عامة على إعادة تأهيل CANDU-6","research","Romania","Cernavoda-1","CANDU-6","Nuclearelectrica","2025","https://pris.iaea.org/","Life extension summary for Cernavoda Unit 1."',
  );
  const [newCatAr, setNewCatAr] = useState('');
  const [newCatEn, setNewCatEn] = useState('');
  const [newCatCol, setNewCatCol] = useState<LibraryCollectionType>('research');
  const [verifyUrlInput, setVerifyUrlInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<string | null>(null);
  const [backups, setBackups] = useState<{ name: string; sizeBytes: number; createdAt: string }[]>([]);
  const [dupReport, setDupReport] = useState<{ titleDuplicates: LibraryItem[][]; fileDuplicates: LibraryItem[][] } | null>(null);

  const authHeaders = (): Record<string, string> =>
    token ? { Authorization: `Bearer ${token}` } : {};

  const handleSetupOrLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setBusy(true);
    try {
      const endpoint = stats?.adminSetupRequired
        ? '/api/library/admin/setup'
        : '/api/library/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed');
        return;
      }
      onSetToken(data.token);
      setPasscode('');
      await onRefresh();
    } catch {
      setAuthError(isAr ? 'تعذر الاتصال بالخادم.' : 'Server connection error.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMsg(null);
    try {
      const payload = {
        title: { ar: titleAr || titleEn, en: titleEn || titleAr },
        description: { ar: descriptionAr || descriptionEn, en: descriptionEn || descriptionAr },
        collection,
        categoryId,
        subcategory,
        country,
        reactorName,
        reactorType,
        componentId: componentId || undefined,
        authors: authors.split(',').map((s) => s.trim()).filter(Boolean),
        publisher,
        year: Number(year) || 2026,
        language: itemLang,
        keywords: keywords.split(',').map((s) => s.trim()).filter(Boolean),
        sourceName,
        sourceUrl,
        coverUrl: coverUrl || undefined,
        licenseStatus,
        licenseLabel: licenseStatus,
        pageCount: pageCount ? Number(pageCount) : undefined,
        searchableExcerpt,
        featured,
        reviewStatus,
      };

      let res: Response;
      if (editingItem) {
        res = await fetch(`/api/library/items/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeaders() },
          body: JSON.stringify(payload),
        });
        if (res.ok && selectedFile) {
          const fd = new FormData();
          fd.append('file', selectedFile);
          const rep = await fetch(`/api/library/items/${editingItem.id}/replace-file`, {
            method: 'POST',
            headers: authHeaders(),
            body: fd,
          });
          if (!rep.ok) {
            const errData = await rep.json();
            throw new Error(errData.error || 'File replacement failed.');
          }
        }
      } else {
        const fd = new FormData();
        fd.append('metadata', JSON.stringify(payload));
        if (selectedFile) fd.append('file', selectedFile);
        res = await fetch('/api/library/items', {
          method: 'POST',
          headers: authHeaders(),
          body: fd,
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed.');
      await onRefresh();
      setStatusMsg({
        type: 'ok',
        text: editingItem
          ? isAr ? 'تم تحديث السجل الببليوغرافي بنجاح.' : 'Bibliographic record updated.'
          : isAr ? 'تمت إضافة المادة إلى المكتبة بنجاح.' : 'Item added to the Nuclear Digital Library.',
      });
      if (!editingItem) {
        setTitleAr('');
        setTitleEn('');
        setDescriptionAr('');
        setDescriptionEn('');
        setSelectedFile(null);
      }
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Save error' });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/library/items/${id}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Delete failed');
      }
      await onRefresh();
      setStatusMsg({ type: 'ok', text: isAr ? 'تم حذف المادة.' : 'Item deleted.' });
      if (editingItem?.id === id) onClose();
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed' });
    } finally {
      setBusy(false);
    }
  };

  const handleCsvImport = async () => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/library/import-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ csvText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      await onRefresh();
      setStatusMsg({
        type: 'ok',
        text: isAr
          ? `تم استيراد ${data.importedCount} مادة (قيد المراجعة). تم تخطي ${data.skipped?.length || 0}.`
          : `Imported ${data.importedCount} record(s) for review. Skipped ${data.skipped?.length || 0}.`,
      });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'CSV error' });
    } finally {
      setBusy(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/library/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ nameAr: newCatAr, nameEn: newCatEn, collection: newCatCol }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setNewCatAr('');
      setNewCatEn('');
      await onRefresh();
      setStatusMsg({ type: 'ok', text: isAr ? 'تم إنشاء التصنيف الجديد.' : 'Category created.' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Error' });
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyUrl = async () => {
    setVerifyResult(null);
    try {
      const res = await fetch('/api/library/verify-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ url: verifyUrlInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Verification failed');
      setVerifyResult(data.note);
    } catch (err) {
      setVerifyResult(err instanceof Error ? err.message : 'Invalid URL');
    }
  };

  const loadOps = async () => {
    try {
      const [bRes, dRes] = await Promise.all([
        fetch('/api/library/backups', { headers: authHeaders() }),
        fetch('/api/library/duplicates', { headers: authHeaders() }),
      ]);
      if (bRes.ok) {
        const bData = await bRes.json();
        setBackups(bData.backups || []);
      }
      if (dRes.ok) {
        setDupReport(await dRes.json());
      }
    } catch {
      // ignore
    }
  };

  const createBackup = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/library/backups', {
        method: 'POST',
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMsg({ type: 'ok', text: isAr ? `تم إنشاء نسخة احتياطية: ${data.backupName}` : `Backup created: ${data.backupName}` });
        await loadOps();
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-sky-700 dark:text-sky-400" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {isAr ? 'لوحة إدارة المكتبة النووية الرقمية' : 'Nuclear Digital Library Administration'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={() => onSetToken(null)}
                className="text-xs font-medium text-slate-500 hover:text-rose-600 px-2 py-1"
              >
                {isAr ? 'تسجيل الخروج' : 'Sign Out'}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!token ? (
            <form onSubmit={handleSetupOrLogin} className="max-w-md mx-auto py-8 space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Lock className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                <h3 className="text-lg font-bold">
                  {stats?.adminSetupRequired
                    ? isAr ? 'إعداد كلمة مرور المدير لأول مرة' : 'First-Run Admin Setup'
                    : isAr ? 'تسجيل دخول مدير المكتبة' : 'Library Admin Sign In'}
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {stats?.adminSetupRequired
                  ? isAr
                    ? 'لم تُضبط كلمة مرور للمكتبة بعد. اختر كلمة مرور (6 أحرف على الأقل) لتأمين عمليات الإضافة والتعديل والنسخ الاحتياطي، أو اضبط LIBRARY_ADMIN_PASSCODE في إعدادات الأسرار.'
                    : 'No admin passcode is configured yet. Claim a first-run passcode (min. 6 chars) to protect uploads, edits, and backups — or set LIBRARY_ADMIN_PASSCODE in Settings > Secrets.'
                  : isAr
                    ? 'أدخل كلمة مرور إدارة المكتبة لإضافة أو تعديل الملفات واستيراد البيانات.'
                    : 'Enter the admin passcode to manage bibliographic records, file uploads, and backups.'}
              </p>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                minLength={stats?.adminSetupRequired ? 6 : 1}
                placeholder={isAr ? 'كلمة المرور' : 'Admin passcode'}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm"
              />
              {authError && (
                <p className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {authError}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-lg bg-sky-700 dark:bg-sky-500 py-2.5 text-sm font-semibold text-white dark:text-slate-950 hover:opacity-90 disabled:opacity-50"
              >
                {stats?.adminSetupRequired
                  ? isAr ? 'حفظ كلمة المرور والدخول' : 'Claim Passcode & Enter'
                  : isAr ? 'دخول لوحة الإدارة' : 'Unlock Admin Panel'}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Admin Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
                {[
                  { id: 'item', ar: editingItem ? 'تعديل مادة' : 'إضافة مادة ورفع ملف', en: editingItem ? 'Edit Record' : 'Add Record / Upload' },
                  { id: 'csv', ar: 'استيراد CSV دفعة واحدة', en: 'CSV Bulk Import' },
                  { id: 'taxonomy', ar: 'التصنيفات والتحقق من الروابط', en: 'Categories & URL Check' },
                  { id: 'ops', ar: 'الإحصائيات والنسخ الاحتياطي', en: 'Stats, Duplicates & Backups' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id as typeof activeTab);
                      if (t.id === 'ops') loadOps();
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === t.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {isAr ? t.ar : t.en}
                  </button>
                ))}
              </div>

              {statusMsg && (
                <div
                  className={`flex items-center gap-2 rounded-lg p-3 text-xs border ${
                    statusMsg.type === 'ok'
                      ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                      : 'border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {statusMsg.type === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              {activeTab === 'item' && (
                <form onSubmit={handleSaveItem} className="space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {isAr ? 'العنوان (عربي) *' : 'Title (Arabic)'}
                      </span>
                      <input value={titleAr} onChange={(e) => setTitleAr(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {isAr ? 'العنوان (إنجليزي) *' : 'Title (English) *'}
                      </span>
                      <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} required className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'الوصف (عربي)' : 'Description (Arabic)'}</span>
                      <textarea rows={2} value={descriptionAr} onChange={(e) => setDescriptionAr(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'الوصف (إنجليزي)' : 'Description (English)'}</span>
                      <textarea rows={2} value={descriptionEn} onChange={(e) => setDescriptionEn(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'نوع المادة' : 'Collection'}</span>
                      <select value={collection} onChange={(e) => setCollection(e.target.value as LibraryCollectionType)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        {Object.entries(COLLECTION_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>{v[language]}</option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'التصنيف الرئيسي' : 'Category'}</span>
                      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name[language]}</option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'الدولة' : 'Country'}</span>
                      <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'سنة النشر' : 'Year'}</span>
                      <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'اسم المفاعل' : 'Reactor Name'}</span>
                      <input value={reactorName} onChange={(e) => setReactorName(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'نوع المفاعل' : 'Reactor Type'}</span>
                      <input value={reactorType} onChange={(e) => setReactorType(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'المكوّن المرتبط' : 'Linked Component'}</span>
                      <select value={componentId} onChange={(e) => setComponentId(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        <option value="">{isAr ? '— بدون ربط —' : '— None —'}</option>
                        {REACTOR_COMPONENTS.map((c) => (
                          <option key={c.id} value={c.id}>{c.name[language]}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'المؤلفون (مفصول بفاصلة)' : 'Authors (comma-separated)'}</span>
                      <input value={authors} onChange={(e) => setAuthors(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'الجهة الناشرة' : 'Publisher'}</span>
                      <input value={publisher} onChange={(e) => setPublisher(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'الكلمات المفتاحية' : 'Keywords'}</span>
                      <input value={keywords} onChange={(e) => setKeywords(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'اسم المصدر' : 'Source Name'}</span>
                      <input value={sourceName} onChange={(e) => setSourceName(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'رابط المصدر الأصلي (https)' : 'Source URL (https)'}</span>
                      <input type="url" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'رابط صورة الغلاف (اختياري)' : 'Cover URL (optional)'}</span>
                      <input type="url" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'حقوق الاستخدام والترخيص' : 'Copyright / License'}</span>
                      <select value={licenseStatus} onChange={(e) => setLicenseStatus(e.target.value as LicenseStatus)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        <option value="open-access">Open Access</option>
                        <option value="cc-by">CC BY</option>
                        <option value="public-domain">Public Domain</option>
                        <option value="reference-only">Reference Only</option>
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'اللغة' : 'Language'}</span>
                      <select value={itemLang} onChange={(e) => setItemLang(e.target.value as typeof itemLang)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                        <option value="bilingual">Bilingual</option>
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'عدد الصفحات' : 'Page Count'}</span>
                      <input type="number" value={pageCount} onChange={(e) => setPageCount(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs" />
                    </label>
                    <label className="space-y-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{isAr ? 'حالة المراجعة' : 'Review Status'}</span>
                      <select value={reviewStatus} onChange={(e) => setReviewStatus(e.target.value as typeof reviewStatus)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs">
                        <option value="published">{isAr ? 'منشور' : 'Published'}</option>
                        <option value="pending-review">{isAr ? 'قيد المراجعة' : 'Pending Review'}</option>
                      </select>
                    </label>
                  </div>

                  <label className="space-y-1 block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {isAr ? 'مقتطف نصي قابل للبحث وأرقام الصفحات (يُستخدم في البحث ومساعد البحث)' : 'Searchable Text Excerpt & Page Citations (used by Search & AI Assistant)'}
                    </span>
                    <textarea rows={3} value={searchableExcerpt} onChange={(e) => setSearchableExcerpt(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                  </label>

                  {/* File Upload */}
                  <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                      <Upload className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <div>
                        <p className="font-medium">
                          {editingItem
                            ? isAr ? 'استبدال الملف المرفق (اختياري)' : 'Replace attached file (optional)'
                            : isAr ? 'رفع الملف الأصلي (PDF, PNG, JPG, SVG, TXT, DXF — حد 20 MB)' : 'Upload original file (PDF, PNG, JPG, SVG, TXT, DXF — max 20 MB)'}
                        </p>
                        {selectedFile && <p className="text-sky-700 dark:text-sky-400 mt-0.5">{selectedFile.name}</p>}
                      </div>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.svg,.txt,.dxf"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="accent-sky-600" />
                      <span>{isAr ? 'تمييز هذه المادة كمادة مهمة' : 'Mark as featured record'}</span>
                    </label>
                    <div className="flex items-center gap-2">
                      {editingItem && (
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(editingItem.id)}
                          disabled={busy}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 dark:border-rose-800 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{isAr ? 'حذف' : 'Delete'}</span>
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={busy}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 dark:bg-sky-500 px-5 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 disabled:opacity-50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{editingItem ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'إضافة إلى المكتبة' : 'Add to Library')}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {activeTab === 'csv' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <FileSpreadsheet className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>
                      {isAr
                        ? 'ألصق بيانات CSV (حتى 200 سجل دفعة واحدة). تُضاف السجلات المستوردة بحالة "قيد المراجعة" لمنع التكرار أو النشر قبل التدقيق.'
                        : 'Paste CSV rows (up to 200 per batch). Imported items enter "pending-review" status with duplicate title checking.'}
                    </span>
                  </div>
                  <textarea
                    rows={8}
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    dir="ltr"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 font-mono text-xs"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleCsvImport}
                    className="rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
                  >
                    {isAr ? 'استيراد السجلات' : 'Import CSV Records'}
                  </button>
                </div>
              )}

              {activeTab === 'taxonomy' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddCategory} className="space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isAr ? 'إنشاء تصنيف جديد' : 'Create New Category'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input value={newCatAr} onChange={(e) => setNewCatAr(e.target.value)} placeholder={isAr ? 'اسم التصنيف بالعربية' : 'Arabic name'} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                      <input value={newCatEn} onChange={(e) => setNewCatEn(e.target.value)} placeholder={isAr ? 'اسم التصنيف بالإنجليزية' : 'English name'} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs" />
                      <select value={newCatCol} onChange={(e) => setNewCatCol(e.target.value as LibraryCollectionType)} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs">
                        {Object.entries(COLLECTION_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>{v[language]}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" disabled={busy} className="rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-900">
                      {isAr ? 'إضافة التصنيف' : 'Add Category'}
                    </button>
                  </form>

                  <div className="space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isAr ? 'التحقق من روابط المستودعات العلمية المفتوحة' : 'Open Scientific Source URL Verification'}
                    </h4>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={verifyUrlInput}
                        onChange={(e) => setVerifyUrlInput(e.target.value)}
                        placeholder="https://www.iaea.org/..."
                        dir="ltr"
                        className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                      <button type="button" onClick={handleVerifyUrl} className="rounded-lg border border-sky-700 dark:border-sky-400 px-4 py-2 text-xs font-semibold text-sky-700 dark:text-sky-300">
                        {isAr ? 'تحقق' : 'Verify'}
                      </button>
                    </div>
                    {verifyResult && <p className="text-xs text-slate-600 dark:text-slate-300">{verifyResult}</p>}
                  </div>
                </div>
              )}

              {activeTab === 'ops' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                      <p className="text-xs text-slate-500">{isAr ? 'إجمالي المواد' : 'Total Records'}</p>
                      <p className="font-mono text-xl font-bold tabular-nums">{stats?.totalItems ?? items.length}</p>
                    </div>
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                      <p className="text-xs text-slate-500">{isAr ? 'قيد المراجعة' : 'Pending Review'}</p>
                      <p className="font-mono text-xl font-bold tabular-nums">{stats?.pendingReview ?? 0}</p>
                    </div>
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                      <p className="text-xs text-slate-500">{isAr ? 'ملفات مرفوعة' : 'Stored Files'}</p>
                      <p className="font-mono text-xl font-bold tabular-nums">{stats?.totalUploadedFiles ?? 0}</p>
                    </div>
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                      <p className="text-xs text-slate-500">{isAr ? 'النسخ الاحتياطية' : 'Backups'}</p>
                      <p className="font-mono text-xl font-bold tabular-nums">{backups.length || stats?.backupCount || 0}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                      <DatabaseBackup className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <span>{isAr ? 'إنشاء نسخة احتياطية فورية لفهرس المكتبة (JSON)' : 'Create timestamped catalog backup snapshot'}</span>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={loadOps} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs">
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                      </button>
                      <button type="button" onClick={createBackup} disabled={busy} className="rounded-lg bg-sky-700 dark:bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-slate-950">
                        {isAr ? 'نسخ احتياطي الآن' : 'Backup Now'}
                      </button>
                    </div>
                  </div>

                  {dupReport && (
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-2">
                      <h4 className="font-bold text-slate-900 dark:text-slate-100">
                        {isAr ? 'تقرير فحص التكرارات' : 'Duplicate Check Report'}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400">
                        {isAr
                          ? `عناوين مكررة: ${dupReport.titleDuplicates.length} · ملفات مكررة (SHA-256): ${dupReport.fileDuplicates.length}`
                          : `Duplicate titles: ${dupReport.titleDuplicates.length} · Duplicate files (SHA-256): ${dupReport.fileDuplicates.length}`}
                      </p>
                    </div>
                  )}

                  {backups.length > 0 && (
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                      {backups.slice(0, 6).map((b) => (
                        <div key={b.name} className="flex items-center justify-between px-3 py-2 font-mono">
                          <span className="truncate">{b.name}</span>
                          <span className="text-slate-500 shrink-0 ms-3">{(b.sizeBytes / 1024).toFixed(1)} KB</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
