import React, { useEffect, useRef, useState } from 'react';
import {
  Atom,
  BookOpen,
  Check,
  Copy,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { Language, SectionId } from '../types';

interface AboutPageProps {
  language: Language;
  onNavigate: (section: SectionId) => void;
}

const DEFAULT_FOUNDER_PHOTO = '/src/assets/photos/founder-wisam.jpg';
const FOUNDER_NAME_AR = 'وسام';
const FOUNDER_NAME_EN = 'Wisam';
const FOUNDER_PHONE = '07812636447';
const FOUNDER_EMAIL = 'iipswisam@gmail.com';

export const AboutPage: React.FC<AboutPageProps> = ({
  language,
  onNavigate,
}) => {
  const isAr = language === 'ar';
  const [photoSrc, setPhotoSrc] = useState<string>(DEFAULT_FOUNDER_PHOTO);
  const [photoLoaded, setPhotoLoaded] = useState<boolean>(true);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  // Admin photo upload state (token in memory only)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [adminSetupRequired, setAdminSetupRequired] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch('/api/about/photo')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.url) {
          setPhotoSrc(`${data.url}?v=${Date.now()}`);
          setPhotoLoaded(true);
        }
      })
      .catch(() => {
        // Use bundled founder photo
      });

    fetch('/api/library/bootstrap')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.stats?.adminSetupRequired) setAdminSetupRequired(true);
      })
      .catch(() => {});
  }, []);

  const copyValue = async (val: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored inside restricted iframe
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);
    try {
      const endpoint = adminSetupRequired
        ? '/api/library/admin/setup'
        : '/api/library/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Authentication failed.');
      setAdminToken(data.token);
      setAdminSetupRequired(false);
      setShowAuthModal(false);
      setPasscode('');
      setTimeout(() => fileInputRef.current?.click(), 120);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !adminToken) return;
    setUploadBusy(true);
    setUploadStatus(null);
    try {
      const fd = new FormData();
      fd.append('photo', file);
      const res = await fetch('/api/about/photo', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Upload failed.');
      setPhotoSrc(`${data.url}?v=${Date.now()}`);
      setPhotoLoaded(true);
      setUploadStatus(
        isAr ? 'تم تحديث الصورة الشخصية وحفظها بنجاح.' : 'Portrait updated and saved successfully.',
      );
    } catch (err) {
      setUploadStatus(
        err instanceof Error
          ? err.message
          : isAr
            ? 'فشل رفع الصورة.'
            : 'Failed to upload image.',
      );
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          {isAr
            ? 'الهوية والرسالة العلمية ومعلومات المؤسس والتواصل'
            : 'Platform Mission, Academic Identity & Founder Contact'}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {isAr ? 'عن موقع WISAM NUCLEAR ACADEMY' : 'About WISAM NUCLEAR ACADEMY'}
        </h1>
      </div>

      {/* Founder Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 items-center">
        <div className="lg:col-span-4 flex flex-col items-center gap-4">
          <div className="relative w-56 sm:w-64 aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 shadow-sm">
            {photoLoaded ? (
              <img
                src={photoSrc}
                alt={isAr ? FOUNDER_NAME_AR : FOUNDER_NAME_EN}
                className="h-full w-full object-cover object-top"
                onError={() => {
                  if (photoSrc !== DEFAULT_FOUNDER_PHOTO) {
                    setPhotoSrc(DEFAULT_FOUNDER_PHOTO);
                  } else {
                    setPhotoLoaded(false);
                  }
                }}
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center text-slate-500">
                <div className="h-16 w-16 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center text-2xl font-bold mb-3">
                  W
                </div>
                <p className="text-xs">
                  {isAr ? 'اضغط على تحديث الصورة لرفع صورة شخصية.' : 'Click Update Photo to upload a portrait.'}
                </p>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={handleFileSelected}
          />
          <button
            type="button"
            disabled={uploadBusy}
            onClick={() => {
              if (adminToken) {
                fileInputRef.current?.click();
              } else {
                setShowAuthModal(true);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-60"
          >
            {adminToken ? <Upload className="h-3.5 w-3.5 text-sky-600" /> : <Lock className="h-3.5 w-3.5 text-slate-500" />}
            <span>
              {uploadBusy
                ? isAr
                  ? 'جارٍ الرفع...'
                  : 'Uploading...'
                : isAr
                  ? 'تحديث الصورة الشخصية (للإدارة)'
                  : 'Update Portrait (Admin)'}
            </span>
          </button>
          {uploadStatus && (
            <p className="text-xs text-sky-700 dark:text-sky-400 text-center max-w-xs">
              {uploadStatus}
            </p>
          )}
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div>
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              {isAr ? 'مؤسس المنصة والمشرف العلمي' : 'Platform Founder & Curator'}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
              {isAr ? FOUNDER_NAME_AR : FOUNDER_NAME_EN}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400" dir="ltr">
              WISAM NUCLEAR ACADEMY — Advanced Nuclear Engineering & Education
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr
              ? 'أُسست منصة WISAM NUCLEAR ACADEMY لتكون مرجعاً عربياً وإنجليزياً متخصصاً وموثقاً في علم وهندسة المفاعلات النووية التي تعمل بالماء الثقيل (CANDU وPHWR)، يجمع بين الشرح الهندسي الدقيق، والمختبر الافتراضي التعليمي، والمكتبة النووية الرقمية، وقاعدة بيانات الصور الحقيقية والمخططات، وموسوعة الشركات والرواد.'
              : 'WISAM NUCLEAR ACADEMY was founded as an authoritative bilingual educational encyclopedia dedicated to Heavy Water Nuclear Reactors (CANDU & PHWR) — uniting verified engineering documentation, real archival photography, an interactive virtual lab, a digital nuclear library, and an industry pioneers directory.'}
          </p>

          {/* Direct Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-sky-600" />
                  <span>{isAr ? 'رقم الهاتف' : 'Phone Number'}</span>
                </p>
                <a
                  href={`tel:${FOUNDER_PHONE}`}
                  dir="ltr"
                  className="mt-1 block font-mono text-base font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 tabular-nums"
                >
                  {FOUNDER_PHONE}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(FOUNDER_PHONE, 'phone')}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                title={isAr ? 'نسخ رقم الهاتف' : 'Copy phone number'}
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" />
                )}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-sky-600" />
                  <span>{isAr ? 'البريد الإلكتروني' : 'Email Address'}</span>
                </p>
                <a
                  href={`mailto:${FOUNDER_EMAIL}`}
                  dir="ltr"
                  className="mt-1 block font-mono text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 truncate"
                >
                  {FOUNDER_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(FOUNDER_EMAIL, 'email')}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                title={isAr ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-2.5">
          <Atom className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'دقة علمية ومصادر رسمية' : 'Verified Scientific Accuracy'}
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {isAr
              ? 'جميع البيانات والأرقام والمقارنات مستندة إلى مصادر دولية رسمية (IAEA PRIS, CNSC, WNA, CNL, OECD/NEA, AtkinsRéalis, NPCIL, BARC) مع تمييز واضح بين المطور الأصلي والمشغل.'
              : 'All fleet figures, designs, and references are sourced from IAEA PRIS, CNSC, WNA, CNL, OECD/NEA, AtkinsRéalis, NPCIL, and BARC, distinguishing originators from operators.'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-2.5">
          <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'الاستخدام السلمي والأمان' : 'Peaceful Civil Purpose'}
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {isAr
              ? 'المنصة مخصصة حصراً للتعليم الهندسي السلمي، وفيزياء المفاعلات، ومبادئ السلامة النووية، وحماية البيئة، دون أي محتوى تشغيلي خارج النطاق الأكاديمي المدني.'
              : 'Dedicated strictly to peaceful nuclear engineering education, reactor physics, safety philosophy, and environmental stewardship.'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-2.5">
          <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'أرشيف وسائط دائم وموثوق' : 'Permanent Local Media Archive'}
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {isAr
              ? 'تُحفظ الصور الفوتوغرافية الحقيقية والمخططات المرجعية محلياً مع توثيق الترخيص والمصدر الأصلي ورابط بديل احتياطي لضمان استمرارية العرض دون انقطاع.'
              : 'Real photographs and reference schematics are archived locally with full licensing, attribution, and external fallback links for reliable long-term display.'}
          </p>
        </div>
      </section>

      {/* Quick Explore Links */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('pioneers')}
          className="rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
        >
          {isAr ? 'الشركات والعلماء والمهندسون' : 'Industry & Pioneers'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {isAr ? 'قاعدة بيانات الصور الحقيقية' : 'Verified Image Database'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {isAr ? 'المكتبة النووية الرقمية' : 'Nuclear Digital Library'}
        </button>
      </div>

      {/* Admin Passcode Modal for Portrait Update */}
      {showAuthModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setShowAuthModal(false)}
        >
          <form
            onSubmit={handleAuthSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {adminSetupRequired
                  ? isAr
                    ? 'إعداد رمز الإدارة'
                    : 'Set Admin Passcode'
                  : isAr
                    ? 'دخول الإدارة لتحديث الصورة'
                    : 'Admin Login'}
              </h3>
              <button type="button" onClick={() => setShowAuthModal(false)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isAr
                ? 'أدخل رمز إدارة المنصة للتحقق قبل استبدال الصورة الشخصية.'
                : 'Enter the platform admin passcode to upload a replacement founder portrait.'}
            </p>
            <input
              type="password"
              required
              minLength={adminSetupRequired ? 6 : 1}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={isAr ? 'رمز الإدارة' : 'Admin passcode'}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
            />
            {authError && <p className="text-xs text-rose-600">{authError}</p>}
            <button
              type="submit"
              disabled={authBusy}
              className="w-full rounded-lg bg-sky-700 dark:bg-sky-500 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 disabled:opacity-60"
            >
              {authBusy ? (isAr ? 'جارٍ التحقق...' : 'Verifying...') : isAr ? 'متابعة' : 'Continue'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
