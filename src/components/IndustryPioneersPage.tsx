import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Trash2,
  Upload,
  Users,
  X,
  Edit3,
  BookOpen,
} from 'lucide-react';
import { Language } from '../types';
import {
  IndustryCompany,
  IndustryPioneer,
  OrganizationCategory,
  PioneerDiscipline,
} from '../data/industryTypes';

interface IndustryPioneersPageProps {
  language: Language;
}

const ORG_CATEGORY_OPTIONS: { value: OrganizationCategory; ar: string; en: string }[] = [
  { value: 'oem-steward', ar: 'المورد الأصلي الحالي', en: 'Current OEM Steward' },
  { value: 'historic-developer', ar: 'المطور التاريخي ومالك الملكية', en: 'Historic Developer & IP Owner' },
  { value: 'utility-developer', ar: 'مطور ومشغل وطني', en: 'National Utility & Builder' },
  { value: 'research-institute', ar: 'مركز أبحاث نووية', en: 'Research Institute' },
  { value: 'operator-utility', ar: 'مشغل محطات', en: 'Station Operator' },
];

const DISCIPLINE_OPTIONS: { value: PioneerDiscipline; ar: string; en: string }[] = [
  { value: 'reactor-engineering', ar: 'هندسة المفاعلات', en: 'Reactor Engineering' },
  { value: 'program-founder', ar: 'تأسيس البرامج النووية', en: 'Program Leadership' },
  { value: 'safety-design', ar: 'التصميم والسلامة', en: 'Safety & Design' },
  { value: 'thermal-hydraulics', ar: 'الهيدروليك الحراري', en: 'Thermal-Hydraulics' },
  { value: 'physics', ar: 'الفيزياء النووية', en: 'Nuclear Physics' },
];

function ImageWithFallback({
  src,
  fallbackSrc,
  alt,
  className,
}: {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || '');
  const [failed, setFailed] = useState(!src && !fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc || '');
    setFailed(!src && !fallbackSrc);
  }, [src, fallbackSrc]);

  if (failed || !currentSrc) return null;
  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

export const IndustryPioneersPage: React.FC<IndustryPioneersPageProps> = ({
  language,
}) => {
  const isAr = language === 'ar';
  const [companies, setCompanies] = useState<IndustryCompany[]>([]);
  const [pioneers, setPioneers] = useState<IndustryPioneer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tab, setTab] = useState<'companies' | 'pioneers'>('companies');
  const [search, setSearch] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');
  const [subFilter, setSubFilter] = useState('all');

  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [selectedPioneerId, setSelectedPioneerId] = useState<string | null>(null);
  const [zoomedPortrait, setZoomedPortrait] = useState<{
    url: string;
    fallbackUrl?: string;
    title: string;
    caption?: string;
    credit?: string;
    license?: string;
    sourceUrl?: string;
  } | null>(null);

  // Admin CMS state (token strictly in React memory)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminSetupRequired, setAdminSetupRequired] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [showCmsModal, setShowCmsModal] = useState(false);
  const [cmsMode, setCmsMode] = useState<'company' | 'pioneer'>('company');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [cmsBusy, setCmsBusy] = useState(false);
  const [cmsError, setCmsError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // Shared CMS form fields
  const [cForm, setCForm] = useState({
    name: '',
    acronym: '',
    countryAr: '',
    countryEn: '',
    countryCode: 'CA',
    category: 'oem-steward' as OrganizationCategory,
    roleTitleAr: '',
    roleTitleEn: '',
    clarificationAr: '',
    clarificationEn: '',
    summaryAr: '',
    summaryEn: '',
    detailedRoleAr: '',
    detailedRoleEn: '',
    reactorTechnologies: '',
    foundedYear: '',
    website: '',
    nuclearPageUrl: '',
    contactEmail: 'غير منشور',
    phone: 'غير منشور',
    headquarters: '',
    secondaryOffice: '',
    milestonesAr: '',
    milestonesEn: '',
    imageUrl: '',
    imageCaptionAr: '',
    imageCaptionEn: '',
    sourceLabel: '',
    sourceUrl: '',
    published: true,
  });

  const [pForm, setPForm] = useState({
    name: '',
    arabicName: '',
    lifespan: 'غير منشور',
    countryAr: '',
    countryEn: '',
    countryCode: 'IN',
    institutionAr: '',
    institutionEn: '',
    discipline: 'reactor-engineering' as PioneerDiscipline,
    contributionTypeAr: '',
    contributionTypeEn: '',
    reactorFocus: '',
    roleSummaryAr: '',
    roleSummaryEn: '',
    biographyAr: '',
    biographyEn: '',
    contributionsAr: '',
    contributionsEn: '',
    publications: '',
    photoUrl: '',
    photoCaptionAr: '',
    photoCaptionEn: '',
    photoCredit: '',
    photoLicense: '',
    photoSourceUrl: '',
    sourceLabel: '',
    sourceUrl: '',
    published: true,
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = {};
      if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
      const res = await fetch('/api/industry/bootstrap', { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setCompanies(Array.isArray(data.companies) ? data.companies : []);
      setPioneers(Array.isArray(data.pioneers) ? data.pioneers : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر تحميل قاعدة بيانات الشركات والعلماء.'
            : 'Unable to load industry & pioneers database.',
      );
    } finally {
      setLoading(false);
    }
  }, [adminToken, isAr]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetch('/api/library/bootstrap')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.stats?.adminSetupRequired) setAdminSetupRequired(true);
      })
      .catch(() => {});
  }, []);

  const visibleCompanies = useMemo(
    () => (adminToken ? companies : companies.filter((c) => c.published)),
    [companies, adminToken],
  );
  const visiblePioneers = useMemo(
    () => (adminToken ? pioneers : pioneers.filter((p) => p.published)),
    [pioneers, adminToken],
  );

  const countries = useMemo(() => {
    const list =
      tab === 'companies'
        ? visibleCompanies.map((c) => c.country.en)
        : visiblePioneers.map((p) => p.country.en);
    return Array.from(new Set(list));
  }, [tab, visibleCompanies, visiblePioneers]);

  const filteredCompanies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visibleCompanies.filter((c) => {
      if (countryFilter !== 'all' && c.country.en !== countryFilter) return false;
      if (subFilter !== 'all' && c.category !== subFilter) return false;
      if (!q) return true;
      const hay = [
        c.name,
        c.acronym,
        c.country.ar,
        c.country.en,
        c.roleTitle.ar,
        c.roleTitle.en,
        c.summary.ar,
        c.summary.en,
        c.reactorTechnologies.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [visibleCompanies, search, countryFilter, subFilter]);

  const filteredPioneers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visiblePioneers.filter((p) => {
      if (countryFilter !== 'all' && p.country.en !== countryFilter) return false;
      if (subFilter !== 'all' && p.discipline !== subFilter) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.arabicName,
        p.country.ar,
        p.country.en,
        p.institution.ar,
        p.institution.en,
        p.contributionType.ar,
        p.contributionType.en,
        p.roleSummary.ar,
        p.roleSummary.en,
        p.reactorFocus.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [visiblePioneers, search, countryFilter, subFilter]);

  const selectedCompany = visibleCompanies.find((c) => c.id === selectedCompanyId) || null;
  const selectedPioneer = visiblePioneers.find((p) => p.id === selectedPioneerId) || null;

  const handleLogin = async (e: React.FormEvent) => {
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
      if (!res.ok) throw new Error(data?.error || 'Login failed');
      setAdminToken(data.token);
      setAdminSetupRequired(false);
      setShowAuthModal(false);
      setPasscode('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const openAddCompany = () => {
    setCmsMode('company');
    setEditingId(null);
    setCmsError(null);
    setCForm({
      name: '',
      acronym: '',
      countryAr: '',
      countryEn: '',
      countryCode: 'CA',
      category: 'oem-steward',
      roleTitleAr: '',
      roleTitleEn: '',
      clarificationAr: '',
      clarificationEn: '',
      summaryAr: '',
      summaryEn: '',
      detailedRoleAr: '',
      detailedRoleEn: '',
      reactorTechnologies: 'CANDU-6',
      foundedYear: '',
      website: '',
      nuclearPageUrl: '',
      contactEmail: 'غير منشور',
      phone: 'غير منشور',
      headquarters: '',
      secondaryOffice: '',
      milestonesAr: '',
      milestonesEn: '',
      imageUrl: '',
      imageCaptionAr: '',
      imageCaptionEn: '',
      sourceLabel: '',
      sourceUrl: '',
      published: true,
    });
    setShowCmsModal(true);
  };

  const openEditCompany = (c: IndustryCompany) => {
    setCmsMode('company');
    setEditingId(c.id);
    setCmsError(null);
    setCForm({
      name: c.name,
      acronym: c.acronym,
      countryAr: c.country.ar,
      countryEn: c.country.en,
      countryCode: c.countryCode,
      category: c.category,
      roleTitleAr: c.roleTitle.ar,
      roleTitleEn: c.roleTitle.en,
      clarificationAr: c.currentStatusClarification.ar,
      clarificationEn: c.currentStatusClarification.en,
      summaryAr: c.summary.ar,
      summaryEn: c.summary.en,
      detailedRoleAr: c.detailedRole.ar,
      detailedRoleEn: c.detailedRole.en,
      reactorTechnologies: c.reactorTechnologies.join(', '),
      foundedYear: c.foundedYear,
      website: c.website,
      nuclearPageUrl: c.nuclearPageUrl || '',
      contactEmail: c.contactEmail || 'غير منشور',
      phone: c.phone || 'غير منشور',
      headquarters: c.headquarters.en,
      secondaryOffice: c.secondaryOffice?.en || '',
      milestonesAr: c.keyMilestones.ar.join('\n'),
      milestonesEn: c.keyMilestones.en.join('\n'),
      imageUrl: c.imageUrl || '',
      imageCaptionAr: c.imageCaption?.ar || '',
      imageCaptionEn: c.imageCaption?.en || '',
      sourceLabel: c.sources[0]?.label.en || '',
      sourceUrl: c.sources[0]?.url || '',
      published: c.published,
    });
    setShowCmsModal(true);
  };

  const openAddPioneer = () => {
    setCmsMode('pioneer');
    setEditingId(null);
    setCmsError(null);
    setPForm({
      name: '',
      arabicName: '',
      lifespan: 'غير منشور',
      countryAr: '',
      countryEn: '',
      countryCode: 'IN',
      institutionAr: '',
      institutionEn: '',
      discipline: 'reactor-engineering',
      contributionTypeAr: '',
      contributionTypeEn: '',
      reactorFocus: 'PHWR',
      roleSummaryAr: '',
      roleSummaryEn: '',
      biographyAr: '',
      biographyEn: '',
      contributionsAr: '',
      contributionsEn: '',
      publications: '',
      photoUrl: '',
      photoCaptionAr: '',
      photoCaptionEn: '',
      photoCredit: '',
      photoLicense: '',
      photoSourceUrl: '',
      sourceLabel: '',
      sourceUrl: '',
      published: true,
    });
    setShowCmsModal(true);
  };

  const openEditPioneer = (p: IndustryPioneer) => {
    setCmsMode('pioneer');
    setEditingId(p.id);
    setCmsError(null);
    setPForm({
      name: p.name,
      arabicName: p.arabicName,
      lifespan: p.lifespan,
      countryAr: p.country.ar,
      countryEn: p.country.en,
      countryCode: p.countryCode,
      institutionAr: p.institution.ar,
      institutionEn: p.institution.en,
      discipline: p.discipline,
      contributionTypeAr: p.contributionType.ar,
      contributionTypeEn: p.contributionType.en,
      reactorFocus: p.reactorFocus.join(', '),
      roleSummaryAr: p.roleSummary.ar,
      roleSummaryEn: p.roleSummary.en,
      biographyAr: p.biography.ar,
      biographyEn: p.biography.en,
      contributionsAr: p.keyContributions.ar.join('\n'),
      contributionsEn: p.keyContributions.en.join('\n'),
      publications: p.notablePublications.join('\n'),
      photoUrl: p.photoUrl || '',
      photoCaptionAr: p.photoCaption?.ar || '',
      photoCaptionEn: p.photoCaption?.en || '',
      photoCredit: p.photoCredit || '',
      photoLicense: p.photoLicense || '',
      photoSourceUrl: p.photoSourceUrl || '',
      sourceLabel: p.sources[0]?.label.en || '',
      sourceUrl: p.sources[0]?.url || '',
      published: p.published,
    });
    setShowCmsModal(true);
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !adminToken) return;
    setCmsBusy(true);
    setCmsError(null);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch('/api/industry/upload-image', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Upload failed.');
      if (cmsMode === 'company') {
        setCForm((prev) => ({ ...prev, imageUrl: data.url }));
      } else {
        setPForm((prev) => ({ ...prev, photoUrl: data.url }));
      }
    } catch (err) {
      setCmsError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setCmsBusy(false);
      e.target.value = '';
    }
  };

  const handleSaveCms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setCmsBusy(true);
    setCmsError(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (cmsMode === 'company') {
        const catMeta = ORG_CATEGORY_OPTIONS.find((o) => o.value === cForm.category) || ORG_CATEGORY_OPTIONS[0];
        const payload = {
          name: cForm.name.trim(),
          acronym: cForm.acronym.trim() || cForm.name.trim(),
          country: { ar: cForm.countryAr || cForm.countryEn, en: cForm.countryEn || cForm.countryAr },
          countryCode: cForm.countryCode.trim().toUpperCase() || 'CA',
          category: cForm.category,
          categoryLabel: { ar: catMeta.ar, en: catMeta.en },
          roleTitle: { ar: cForm.roleTitleAr || cForm.roleTitleEn, en: cForm.roleTitleEn || cForm.roleTitleAr },
          currentStatusClarification: {
            ar: cForm.clarificationAr || cForm.summaryAr,
            en: cForm.clarificationEn || cForm.summaryEn,
          },
          summary: { ar: cForm.summaryAr || cForm.summaryEn, en: cForm.summaryEn || cForm.summaryAr },
          detailedRole: { ar: cForm.detailedRoleAr || cForm.summaryAr, en: cForm.detailedRoleEn || cForm.summaryEn },
          reactorTechnologies: cForm.reactorTechnologies.split(',').map((s) => s.trim()).filter(Boolean),
          foundedYear: cForm.foundedYear || 'غير منشور',
          website: cForm.website.trim(),
          nuclearPageUrl: cForm.nuclearPageUrl.trim() || undefined,
          contactEmail: cForm.contactEmail.trim() || 'غير منشور',
          phone: cForm.phone.trim() || 'غير منشور',
          headquarters: { ar: cForm.headquarters || 'غير منشور', en: cForm.headquarters || 'Not published' },
          secondaryOffice: cForm.secondaryOffice ? { ar: cForm.secondaryOffice, en: cForm.secondaryOffice } : undefined,
          keyMilestones: {
            ar: cForm.milestonesAr.split('\n').map((s) => s.trim()).filter(Boolean),
            en: cForm.milestonesEn.split('\n').map((s) => s.trim()).filter(Boolean),
          },
          imageUrl: cForm.imageUrl.trim() || undefined,
          imageCaption:
            cForm.imageCaptionAr || cForm.imageCaptionEn
              ? { ar: cForm.imageCaptionAr || cForm.imageCaptionEn, en: cForm.imageCaptionEn || cForm.imageCaptionAr }
              : undefined,
          sources: cForm.sourceUrl
            ? [{ label: { ar: cForm.sourceLabel || 'مصدر رسمي', en: cForm.sourceLabel || 'Official Source' }, url: cForm.sourceUrl }]
            : [],
          lastReviewed: today,
          published: cForm.published,
        };
        const res = await fetch(
          editingId ? `/api/industry/companies/${editingId}` : '/api/industry/companies',
          {
            method: editingId ? 'PUT' : 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${adminToken}`,
            },
            body: JSON.stringify(payload),
          },
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to save company.');
      } else {
        const discMeta = DISCIPLINE_OPTIONS.find((o) => o.value === pForm.discipline) || DISCIPLINE_OPTIONS[0];
        const payload = {
          name: pForm.name.trim(),
          arabicName: pForm.arabicName.trim() || pForm.name.trim(),
          lifespan: pForm.lifespan.trim() || 'غير منشور',
          country: { ar: pForm.countryAr || pForm.countryEn, en: pForm.countryEn || pForm.countryAr },
          countryCode: pForm.countryCode.trim().toUpperCase() || 'IN',
          institution: { ar: pForm.institutionAr || pForm.institutionEn, en: pForm.institutionEn || pForm.institutionAr },
          discipline: pForm.discipline,
          disciplineLabel: { ar: discMeta.ar, en: discMeta.en },
          contributionType: {
            ar: pForm.contributionTypeAr || pForm.contributionTypeEn,
            en: pForm.contributionTypeEn || pForm.contributionTypeAr,
          },
          reactorFocus: pForm.reactorFocus.split(',').map((s) => s.trim()).filter(Boolean),
          roleSummary: { ar: pForm.roleSummaryAr || pForm.roleSummaryEn, en: pForm.roleSummaryEn || pForm.roleSummaryAr },
          biography: { ar: pForm.biographyAr || pForm.roleSummaryAr, en: pForm.biographyEn || pForm.roleSummaryEn },
          keyContributions: {
            ar: pForm.contributionsAr.split('\n').map((s) => s.trim()).filter(Boolean),
            en: pForm.contributionsEn.split('\n').map((s) => s.trim()).filter(Boolean),
          },
          notablePublications: pForm.publications.split('\n').map((s) => s.trim()).filter(Boolean),
          photoUrl: pForm.photoUrl.trim() || undefined,
          photoCaption:
            pForm.photoCaptionAr || pForm.photoCaptionEn
              ? { ar: pForm.photoCaptionAr || pForm.photoCaptionEn, en: pForm.photoCaptionEn || pForm.photoCaptionAr }
              : undefined,
          photoCredit: pForm.photoCredit.trim() || undefined,
          photoLicense: pForm.photoLicense.trim() || undefined,
          photoSourceUrl: pForm.photoSourceUrl.trim() || undefined,
          sources: pForm.sourceUrl
            ? [{ label: { ar: pForm.sourceLabel || 'مصدر رسمي', en: pForm.sourceLabel || 'Official Source' }, url: pForm.sourceUrl }]
            : [],
          lastReviewed: today,
          published: pForm.published,
        };
        const res = await fetch(
          editingId ? `/api/industry/pioneers/${editingId}` : '/api/industry/pioneers',
          {
            method: editingId ? 'PUT' : 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${adminToken}`,
            },
            body: JSON.stringify(payload),
          },
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to save pioneer.');
      }

      setShowCmsModal(false);
      await fetchData();
    } catch (err) {
      setCmsError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setCmsBusy(false);
    }
  };

  const togglePublish = async (kind: 'companies' | 'pioneers', id: string, published: boolean) => {
    if (!adminToken) return;
    await fetch(`/api/industry/${kind}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ published: !published }),
    });
    await fetchData();
  };

  const deleteEntry = async (kind: 'companies' | 'pioneers', id: string) => {
    if (!adminToken) return;
    await fetch(`/api/industry/${kind}/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (selectedCompanyId === id) setSelectedCompanyId(null);
    if (selectedPioneerId === id) setSelectedPioneerId(null);
    await fetchData();
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  const initialsOf = (name: string) =>
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');

  // ---- DETAIL VIEW: COMPANY ----
  if (selectedCompany) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedCompanyId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            <BackIcon className="h-4 w-4" />
            <span>{isAr ? 'العودة إلى دليل الشركات والمؤسسات' : 'Back to Companies Directory'}</span>
          </button>
          {adminToken && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEditCompany(selectedCompany)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{isAr ? 'تعديل' : 'Edit'}</span>
              </button>
              <button
                type="button"
                onClick={() => togglePublish('companies', selectedCompany.id, selectedCompany.published)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
              >
                {selectedCompany.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{selectedCompany.published ? (isAr ? 'إخفاء' : 'Hide') : (isAr ? 'نشر' : 'Publish')}</span>
              </button>
            </div>
          )}
        </div>

        <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div>
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {selectedCompany.categoryLabel[language]} · {selectedCompany.country[language]}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50" dir="ltr">
                {selectedCompany.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {selectedCompany.roleTitle[language]}
              </p>
            </div>
            <div className="text-end text-xs text-slate-500">
              <p className="font-mono">{selectedCompany.foundedYear}</p>
              <p className="mt-1">
                {isAr ? 'آخر مراجعة:' : 'Last reviewed:'}{' '}
                <span className="font-mono tabular-nums">{selectedCompany.lastReviewed}</span>
              </p>
            </div>
          </div>

          {selectedCompany.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <button
                type="button"
                className="block w-full text-start"
                onClick={() =>
                  setZoomedPortrait({
                    url: selectedCompany.imageUrl!,
                    fallbackUrl: selectedCompany.imageFallbackUrl,
                    title: selectedCompany.name,
                    caption: selectedCompany.imageCaption?.[language],
                    credit: selectedCompany.imageCredit,
                    license: selectedCompany.imageLicense,
                    sourceUrl: selectedCompany.imageSourceUrl,
                  })
                }
              >
                <ImageWithFallback
                  src={selectedCompany.imageUrl}
                  fallbackSrc={selectedCompany.imageFallbackUrl}
                  alt={selectedCompany.name}
                  className="w-full max-h-[380px] object-cover"
                />
              </button>
              {selectedCompany.imageCaption && (
                <div className="px-4 py-2.5 text-[11px] text-slate-600 dark:text-slate-400 flex flex-wrap justify-between gap-2 bg-slate-50 dark:bg-slate-900/70">
                  <span>{selectedCompany.imageCaption[language]}</span>
                  {selectedCompany.imageLicense && (
                    <span className="font-mono">{selectedCompany.imageCredit} · {selectedCompany.imageLicense}</span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Institutional Accuracy Clarification Box */}
          <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/30 p-4 text-xs sm:text-sm leading-relaxed text-sky-950 dark:text-sky-100">
            <strong className="block text-xs font-bold mb-1">
              {isAr ? 'توضيح الدور الحالي والتاريخي' : 'Current vs. Historic Role Clarification'}
            </strong>
            {selectedCompany.currentStatusClarification[language]}
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedCompany.detailedRole[language]}
          </p>

          {/* Verified Contact & Address Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5 text-xs">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-500">{isAr ? 'الموقع الرسمي' : 'Official Website'}</p>
                  <a
                    href={selectedCompany.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-semibold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                  >
                    {selectedCompany.website}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  {selectedCompany.nuclearPageUrl && (
                    <div className="mt-1">
                      <a
                        href={selectedCompany.nuclearPageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 dark:text-slate-300 hover:underline inline-flex items-center gap-1"
                      >
                        {isAr ? 'صفحة القطاع النووي / التواصل' : 'Nuclear Sector / Contact Page'}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-500">{isAr ? 'البريد المنشور' : 'Published Email'}</p>
                  {selectedCompany.contactEmail &&
                  selectedCompany.contactEmail !== 'غير منشور' &&
                  selectedCompany.contactEmail !== 'Not published' ? (
                    <a
                      href={`mailto:${selectedCompany.contactEmail}`}
                      dir="ltr"
                      className="font-mono font-semibold text-slate-900 dark:text-slate-100 hover:text-sky-700"
                    >
                      {selectedCompany.contactEmail}
                    </a>
                  ) : (
                    <span className="text-slate-500">{isAr ? 'غير منشور رسمياً' : 'Not published'}</span>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-500">{isAr ? 'الهاتف' : 'Telephone'}</p>
                  <span className="text-slate-700 dark:text-slate-300" dir="ltr">
                    {selectedCompany.phone === 'غير منشور' && !isAr ? 'Not published' : selectedCompany.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-500">{isAr ? 'المقر الرئيسي' : 'Headquarters'}</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100" dir="ltr">
                    {selectedCompany.headquarters[language]}
                  </p>
                  {selectedCompany.secondaryOffice && (
                    <p className="mt-1.5 text-slate-600 dark:text-slate-400" dir="ltr">
                      {selectedCompany.secondaryOffice[language]}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <p className="text-slate-500 mb-1.5">{isAr ? 'التقنيات والمفاعلات' : 'Reactor Technologies'}</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCompany.reactorTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-0.5 font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold mb-2">{isAr ? 'أبرز المحطات التاريخية والهندسية' : 'Key Milestones'}</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
              {selectedCompany.keyMilestones[language].map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          {selectedCompany.sources.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {isAr ? 'المصادر الموثقة' : 'Verified Sources'}
              </p>
              <div className="flex flex-wrap gap-4">
                {selectedCompany.sources.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    <span>{s.label[language]}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    );
  }

  // ---- DETAIL VIEW: PIONEER / SCIENTIST ----
  if (selectedPioneer) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedPioneerId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            <BackIcon className="h-4 w-4" />
            <span>{isAr ? 'العودة إلى معرض الرواد والعلماء' : 'Back to Pioneers Gallery'}</span>
          </button>
          {adminToken && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEditPioneer(selectedPioneer)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{isAr ? 'تعديل' : 'Edit'}</span>
              </button>
              <button
                type="button"
                onClick={() => togglePublish('pioneers', selectedPioneer.id, selectedPioneer.published)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
              >
                {selectedPioneer.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{selectedPioneer.published ? (isAr ? 'إخفاء' : 'Hide') : (isAr ? 'نشر' : 'Publish')}</span>
              </button>
            </div>
          )}
        </div>

        <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-2">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 aspect-[3/4] flex items-center justify-center">
                {selectedPioneer.photoUrl ? (
                  <button
                    type="button"
                    className="h-full w-full"
                    onClick={() =>
                      setZoomedPortrait({
                        url: selectedPioneer.photoUrl!,
                        fallbackUrl: selectedPioneer.photoFallbackUrl,
                        title: isAr ? selectedPioneer.arabicName : selectedPioneer.name,
                        caption: selectedPioneer.photoCaption?.[language],
                        credit: selectedPioneer.photoCredit,
                        license: selectedPioneer.photoLicense,
                        sourceUrl: selectedPioneer.photoSourceUrl,
                      })
                    }
                  >
                    <ImageWithFallback
                      src={selectedPioneer.photoUrl}
                      fallbackSrc={selectedPioneer.photoFallbackUrl}
                      alt={selectedPioneer.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ) : (
                  <div className="p-6 text-center space-y-3">
                    <div className="mx-auto h-20 w-20 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-2xl font-bold font-mono">
                      {initialsOf(selectedPioneer.name)}
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500">
                      {selectedPioneer.photoStatusNote?.[language] ||
                        (isAr
                          ? 'لا تتوفر صورة بورتريه موثقة بترخيص مفتوح.'
                          : 'No verified open-license portrait available.')}
                    </p>
                  </div>
                )}
              </div>
              {selectedPioneer.photoCaption && (
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {selectedPioneer.photoCaption[language]}
                  {selectedPioneer.photoLicense ? ` (${selectedPioneer.photoLicense})` : ''}
                </p>
              )}
            </div>

            <div className="md:col-span-8 space-y-4">
              <div>
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {selectedPioneer.disciplineLabel[language]} · {selectedPioneer.country[language]}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {isAr ? selectedPioneer.arabicName : selectedPioneer.name}
                </h1>
                <p className="text-sm font-medium text-slate-500" dir="ltr">
                  {selectedPioneer.name}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 text-xs">
                <div>
                  <dt className="text-slate-500">{isAr ? 'المؤسسة' : 'Institution'}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{selectedPioneer.institution[language]}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{isAr ? 'نوع الإسهام' : 'Contribution Type'}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{selectedPioneer.contributionType[language]}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 flex items-center gap-1"><Calendar className="h-3 w-3" />{isAr ? 'الفترة' : 'Years'}</dt>
                  <dd className="mt-0.5 font-mono">
                    {selectedPioneer.lifespan === 'غير منشور' && !isAr ? 'Not published' : selectedPioneer.lifespan}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">{isAr ? 'آخر مراجعة' : 'Last Reviewed'}</dt>
                  <dd className="mt-0.5 font-mono tabular-nums">{selectedPioneer.lastReviewed}</dd>
                </div>
              </dl>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedPioneer.biography[language]}
              </p>

              <div>
                <h2 className="text-sm font-bold mb-2">{isAr ? 'الإسهامات العلمية والهندسية الموثقة' : 'Verified Contributions'}</h2>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {selectedPioneer.keyContributions[language].map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {selectedPioneer.notablePublications.length > 0 && (
                <div>
                  <h2 className="text-sm font-bold mb-2 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-sky-600" />
                    <span>{isAr ? 'أوراق ومنشورات مرجعية' : 'Key Reference Publications'}</span>
                  </h2>
                  <ul className="space-y-1 text-xs font-mono text-slate-600 dark:text-slate-400 list-disc list-inside" dir="ltr">
                    {selectedPioneer.notablePublications.map((pub) => (
                      <li key={pub}>{pub}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 text-xs">
                {selectedPioneer.sources.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    <span>{s.label[language]}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // ---- MAIN DIRECTORY VIEW ----
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400" dir="ltr">
            Heavy Water Reactor Industry & Pioneers
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isAr
              ? 'الشركات المصنعة والعلماء والمهندسون في مفاعلات الماء الثقيل'
              : 'Heavy Water Reactor Industry & Pioneers'}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {isAr
              ? 'موسوعة موثقة للمؤسسات والشركات المطورة والمشغلة لتقنيات CANDU وPHWR، وروّاد الهندسة والفيزياء النووية ببيانات ومصادر رسمية قابلة للتحقق.'
              : 'Documented encyclopedia of the organizations developing and operating CANDU & PHWR technology, alongside pioneering nuclear physicists and engineers.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {adminToken ? (
            <>
              <button
                type="button"
                onClick={tab === 'companies' ? openAddCompany : openAddPioneer}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 dark:bg-sky-500 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>
                  {tab === 'companies'
                    ? isAr
                      ? 'إضافة مؤسسة'
                      : 'Add Company'
                    : isAr
                      ? 'إضافة رائد'
                      : 'Add Pioneer'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setAdminToken(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium"
                title={isAr ? 'تسجيل خروج الإدارة' : 'Sign out admin'}
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setShowAuthModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Lock className="h-3.5 w-3.5 text-slate-500" />
              <span>{isAr ? 'إدارة السجلات' : 'Manage Records'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 w-fit">
        <button
          type="button"
          onClick={() => {
            setTab('companies');
            setCountryFilter('all');
            setSubFilter('all');
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            tab === 'companies'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Building2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <span>{isAr ? `الشركات والمؤسسات (${visibleCompanies.length})` : `Companies & Institutions (${visibleCompanies.length})`}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('pioneers');
            setCountryFilter('all');
            setSubFilter('all');
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            tab === 'pioneers'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Users className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <span>{isAr ? `روّاد علم وهندسة مفاعلات الماء الثقيل (${visiblePioneers.length})` : `Scientists & Engineers (${visiblePioneers.length})`}</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
        <div className="md:col-span-6 relative">
          <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              tab === 'companies'
                ? isAr
                  ? 'ابحث باسم الشركة أو الدولة أو نوع المفاعل...'
                  : 'Search company, country, or reactor technology...'
                : isAr
                  ? 'ابحث باسم العالم أو المؤسسة أو التخصص أو الإسهام...'
                  : 'Search scientist, institution, discipline, or contribution...'
            }
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 ps-9 pe-3 py-2 text-xs focus:outline-none focus:border-sky-600"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs"
          >
            <option value="all">{isAr ? 'جميع الدول' : 'All Countries'}</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={subFilter}
            onChange={(e) => setSubFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs"
          >
            <option value="all">
              {tab === 'companies'
                ? isAr ? 'جميع الأدوار المؤسسية' : 'All Roles'
                : isAr ? 'جميع التخصصات العلمية' : 'All Disciplines'}
            </option>
            {tab === 'companies'
              ? ORG_CATEGORY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{isAr ? o.ar : o.en}</option>
                ))
              : DISCIPLINE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{isAr ? o.ar : o.en}</option>
                ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="py-10 text-center text-sm text-slate-500">
          {isAr ? 'جارٍ تحميل البيانات الموثقة...' : 'Loading verified records...'}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-700 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* COMPANIES GRID */}
      {!loading && tab === 'companies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCompanies.map((comp) => (
            <article
              key={comp.id}
              className={`rounded-2xl border bg-white dark:bg-slate-950 overflow-hidden flex flex-col justify-between transition-colors hover:border-sky-500/70 ${
                !comp.published
                  ? 'border-amber-300 dark:border-amber-800 opacity-75'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                {comp.imageUrl && (
                  <div className="h-44 overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                    <ImageWithFallback
                      src={comp.imageUrl}
                      fallbackSrc={comp.imageFallbackUrl}
                      alt={comp.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                        {comp.categoryLabel[language]}
                      </p>
                      <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100" dir="ltr">
                        {comp.name}
                      </h2>
                      <p className="text-xs text-slate-500">{comp.country[language]}</p>
                    </div>
                    {!comp.published && (
                      <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        {isAr ? 'مخفي' : 'Hidden'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {comp.summary[language]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {comp.reactorTechnologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 font-mono text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCompanyId(comp.id)}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                >
                  {isAr ? 'عرض التفاصيل والمصادر' : 'View Profile & Sources'}
                </button>
                <div className="flex items-center gap-2">
                  <a
                    href={comp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{isAr ? 'الموقع' : 'Website'}</span>
                  </a>
                  {adminToken && (
                    <>
                      <button type="button" onClick={() => openEditCompany(comp)} className="p-1 hover:text-sky-600" title="Edit">
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button type="button" onClick={() => deleteEntry('companies', comp.id)} className="p-1 hover:text-rose-600" title="Delete">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* PIONEERS GALLERY */}
      {!loading && tab === 'pioneers' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPioneers.map((p) => (
            <article
              key={p.id}
              className={`rounded-2xl border bg-white dark:bg-slate-950 overflow-hidden flex flex-col justify-between transition-colors hover:border-sky-500/70 ${
                !p.published
                  ? 'border-amber-300 dark:border-amber-800 opacity-75'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                  {p.photoUrl ? (
                    <ImageWithFallback
                      src={p.photoUrl}
                      fallbackSrc={p.photoFallbackUrl}
                      alt={p.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <div className="mx-auto h-16 w-16 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xl font-bold font-mono">
                        {initialsOf(p.name)}
                      </div>
                      <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto">
                        {isAr ? 'لا تتوفر صورة بترخيص مفتوح موثقة' : 'No verified open-license portrait'}
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-2.5">
                  <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    {p.disciplineLabel[language]}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? p.arabicName : p.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500" dir="ltr">
                    {p.name}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {p.country[language]} · {p.institution[language]}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                    {p.roleSummary[language]}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedPioneerId(p.id)}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                >
                  {isAr ? 'السيرة والمصادر' : 'Biography & Sources'}
                </button>
                {adminToken && (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => openEditPioneer(p)} className="p-1 hover:text-sky-600" title="Edit">
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => deleteEntry('pioneers', p.id)} className="p-1 hover:text-rose-600" title="Delete">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Portrait / Photo Lightbox */}
      {zoomedPortrait && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomedPortrait(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-3 text-slate-100"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold truncate">{zoomedPortrait.title}</h3>
              <button type="button" onClick={() => setZoomedPortrait(null)} className="p-1.5 rounded hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ImageWithFallback
              src={zoomedPortrait.url}
              fallbackSrc={zoomedPortrait.fallbackUrl}
              alt={zoomedPortrait.title}
              className="w-full max-h-[70vh] object-contain rounded-lg bg-black"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{zoomedPortrait.caption}</span>
              {zoomedPortrait.sourceUrl && (
                <a
                  href={zoomedPortrait.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                >
                  {zoomedPortrait.credit} ({zoomedPortrait.license})
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Auth Modal */}
      {showAuthModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setShowAuthModal(false)}
        >
          <form
            onSubmit={handleLogin}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">
                {adminSetupRequired
                  ? isAr ? 'إعداد رمز الإدارة' : 'Configure Admin Passcode'
                  : isAr ? 'دخول لوحة إدارة الشركات والعلماء' : 'Industry CMS Login'}
              </h3>
              <button type="button" onClick={() => setShowAuthModal(false)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-4 w-4" />
              </button>
            </div>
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
              className="w-full rounded-lg bg-sky-700 dark:bg-sky-500 py-2 text-xs font-semibold text-white dark:text-slate-950"
            >
              {authBusy ? (isAr ? 'جارٍ التحقق...' : 'Verifying...') : isAr ? 'دخول' : 'Sign In'}
            </button>
          </form>
        </div>
      )}

      {/* Admin CMS Create/Edit Modal */}
      {showCmsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setShowCmsModal(false)}
        >
          <form
            onSubmit={handleSaveCms}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold">
                {cmsMode === 'company'
                  ? editingId
                    ? isAr ? 'تعديل بيانات الشركة / المؤسسة' : 'Edit Company'
                    : isAr ? 'إضافة شركة أو مؤسسة جديدة' : 'Add Company'
                  : editingId
                    ? isAr ? 'تعديل بيانات العالم / المهندس' : 'Edit Pioneer'
                    : isAr ? 'إضافة عالم أو مهندس جديد' : 'Add Pioneer'}
              </h3>
              <button type="button" onClick={() => setShowCmsModal(false)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-4 w-4" />
              </button>
            </div>

            <input ref={fileRef} type="file" accept="image/jpeg,image/png" className="hidden" onChange={handleUploadImage} />

            {cmsMode === 'company' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input required placeholder={isAr ? 'اسم الشركة (إنجليزي)' : 'Company Name'} value={cForm.name} onChange={(e) => setCForm({ ...cForm, name: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'الاختصار' : 'Acronym'} value={cForm.acronym} onChange={(e) => setCForm({ ...cForm, acronym: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'الدولة (عربي)' : 'Country (AR)'} value={cForm.countryAr} onChange={(e) => setCForm({ ...cForm, countryAr: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'الدولة (إنجليزي)' : 'Country (EN)'} value={cForm.countryEn} onChange={(e) => setCForm({ ...cForm, countryEn: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <select value={cForm.category} onChange={(e) => setCForm({ ...cForm, category: e.target.value as OrganizationCategory })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2">
                  {ORG_CATEGORY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{isAr ? o.ar : o.en}</option>)}
                </select>
                <input placeholder={isAr ? 'سنة التأسيس' : 'Founded Year'} value={cForm.foundedYear} onChange={(e) => setCForm({ ...cForm, foundedYear: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input required type="url" placeholder={isAr ? 'الموقع الرسمي https://...' : 'Official Website'} value={cForm.website} onChange={(e) => setCForm({ ...cForm, website: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <input placeholder={isAr ? 'البريد المنشور (أو غير منشور)' : 'Email (or Not published)'} value={cForm.contactEmail} onChange={(e) => setCForm({ ...cForm, contactEmail: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <input placeholder={isAr ? 'الهاتف (أو غير منشور)' : 'Phone (or Not published)'} value={cForm.phone} onChange={(e) => setCForm({ ...cForm, phone: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <input placeholder={isAr ? 'العنوان / المقر الرئيسي' : 'Headquarters'} value={cForm.headquarters} onChange={(e) => setCForm({ ...cForm, headquarters: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <input placeholder={isAr ? 'التقنيات (مفصولة بفاصلة)' : 'Technologies (comma-separated)'} value={cForm.reactorTechnologies} onChange={(e) => setCForm({ ...cForm, reactorTechnologies: e.target.value })} className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'ملخص عربي' : 'Summary (AR)'} value={cForm.summaryAr} onChange={(e) => setCForm({ ...cForm, summaryAr: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'ملخص إنجليزي' : 'Summary (EN)'} value={cForm.summaryEn} onChange={(e) => setCForm({ ...cForm, summaryEn: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'توضيح الدور الحالي والتاريخي (عربي)' : 'Role Clarification (AR)'} value={cForm.clarificationAr} onChange={(e) => setCForm({ ...cForm, clarificationAr: e.target.value })} className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <div className="sm:col-span-2 flex items-center gap-2">
                  <input placeholder={isAr ? 'رابط صورة المنشأة' : 'Facility image URL'} value={cForm.imageUrl} onChange={(e) => setCForm({ ...cForm, imageUrl: e.target.value })} className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                  <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 font-medium">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                  </button>
                </div>
                <input type="url" placeholder={isAr ? 'رابط مصدر موثق' : 'Verified source URL'} value={cForm.sourceUrl} onChange={(e) => setCForm({ ...cForm, sourceUrl: e.target.value })} className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <label className="sm:col-span-2 flex items-center gap-2">
                  <input type="checkbox" checked={cForm.published} onChange={(e) => setCForm({ ...cForm, published: e.target.checked })} />
                  <span>{isAr ? 'منشور للزوار' : 'Published publicly'}</span>
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input required placeholder={isAr ? 'الاسم الإنجليزي الكامل' : 'Full Name (EN)'} value={pForm.name} onChange={(e) => setPForm({ ...pForm, name: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <input required placeholder={isAr ? 'الاسم بالعربية' : 'Name (AR)'} value={pForm.arabicName} onChange={(e) => setPForm({ ...pForm, arabicName: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'الدولة (عربي)' : 'Country (AR)'} value={pForm.countryAr} onChange={(e) => setPForm({ ...pForm, countryAr: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'الدولة (إنجليزي)' : 'Country (EN)'} value={pForm.countryEn} onChange={(e) => setPForm({ ...pForm, countryEn: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'المؤسسة (عربي)' : 'Institution (AR)'} value={pForm.institutionAr} onChange={(e) => setPForm({ ...pForm, institutionAr: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <input placeholder={isAr ? 'المؤسسة (إنجليزي)' : 'Institution (EN)'} value={pForm.institutionEn} onChange={(e) => setPForm({ ...pForm, institutionEn: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <select value={pForm.discipline} onChange={(e) => setPForm({ ...pForm, discipline: e.target.value as PioneerDiscipline })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2">
                  {DISCIPLINE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{isAr ? o.ar : o.en}</option>)}
                </select>
                <input placeholder={isAr ? 'الفترة (أو غير منشور)' : 'Lifespan (or Not published)'} value={pForm.lifespan} onChange={(e) => setPForm({ ...pForm, lifespan: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'ملخص الدور (عربي)' : 'Role summary (AR)'} value={pForm.roleSummaryAr} onChange={(e) => setPForm({ ...pForm, roleSummaryAr: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'ملخص الدور (إنجليزي)' : 'Role summary (EN)'} value={pForm.roleSummaryEn} onChange={(e) => setPForm({ ...pForm, roleSummaryEn: e.target.value })} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" />
                <textarea rows={2} placeholder={isAr ? 'المنشورات المرجعية (سطر لكل منشور)' : 'Notable publications (one per line)'} value={pForm.publications} onChange={(e) => setPForm({ ...pForm, publications: e.target.value })} className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 font-mono" dir="ltr" />
                <div className="sm:col-span-2 flex items-center gap-2">
                  <input placeholder={isAr ? 'رابط صورة البورتريه الموثقة' : 'Verified portrait URL'} value={pForm.photoUrl} onChange={(e) => setPForm({ ...pForm, photoUrl: e.target.value })} className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                  <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 font-medium">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                  </button>
                </div>
                <input type="url" placeholder={isAr ? 'رابط مصدر موثق' : 'Verified source URL'} value={pForm.sourceUrl} onChange={(e) => setPForm({ ...pForm, sourceUrl: e.target.value })} className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2" dir="ltr" />
                <label className="sm:col-span-2 flex items-center gap-2">
                  <input type="checkbox" checked={pForm.published} onChange={(e) => setPForm({ ...pForm, published: e.target.checked })} />
                  <span>{isAr ? 'منشور للزوار' : 'Published publicly'}</span>
                </label>
              </div>
            )}

            {cmsError && <p className="text-xs text-rose-600">{cmsError}</p>}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => setShowCmsModal(false)} className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-medium">
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button type="submit" disabled={cmsBusy} className="rounded-lg bg-sky-700 dark:bg-sky-500 px-5 py-2 text-xs font-semibold text-white dark:text-slate-950 disabled:opacity-60">
                {cmsBusy ? (isAr ? 'جارٍ الحفظ...' : 'Saving...') : isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
