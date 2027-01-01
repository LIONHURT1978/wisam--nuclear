import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Language, SectionId } from '../types';
import { REACTOR_TYPES } from '../data/reactorTypes';
import { COUNTRIES_DATA } from '../data/countries';
import { REACTOR_COMPONENTS } from '../data/components';
import { GLOSSARY_TERMS, FUEL_CYCLE_STAGES, PHYSICS_TOPICS } from '../data/knowledge';

interface SearchModalProps {
  language: Language;
  onClose: () => void;
  onSelect: (section: SectionId, itemId?: string) => void;
}

interface SearchHit {
  id: string;
  section: SectionId;
  itemId?: string;
  category: string;
  title: string;
  snippet: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  language,
  onClose,
  onSelect,
}) => {
  const isAr = language === 'ar';
  const [query, setQuery] = useState('');

  const allDocs = useMemo<SearchHit[]>(() => {
    const docs: SearchHit[] = [];
    for (const r of REACTOR_TYPES) {
      docs.push({
        id: `t-${r.id}`,
        section: 'types',
        itemId: r.id,
        category: isAr ? 'أنواع المفاعلات' : 'Reactor Types',
        title: r.title[language],
        snippet: r.summary[language],
      });
    }
    for (const c of COUNTRIES_DATA) {
      docs.push({
        id: `c-${c.id}`,
        section: 'countries',
        itemId: c.id,
        category: isAr ? 'الدول والمحطات' : 'Countries',
        title: c.name[language],
        snippet: c.currentStatus[language],
      });
    }
    for (const comp of REACTOR_COMPONENTS) {
      docs.push({
        id: `comp-${comp.id}`,
        section: 'components',
        itemId: comp.id,
        category: isAr ? 'المكونات الهندسية' : 'Components',
        title: `${comp.name[language]} (${comp.englishTechnicalName})`,
        snippet: comp.primaryFunction[language],
      });
    }
    for (const st of FUEL_CYCLE_STAGES) {
      docs.push({
        id: `fc-${st.id}`,
        section: 'fuel-cycle',
        itemId: st.id,
        category: isAr ? 'دورة الوقود النووي' : 'Fuel Cycle',
        title: `${st.stepNumber}. ${st.title[language]}`,
        snippet: st.summary[language],
      });
    }
    for (const p of PHYSICS_TOPICS) {
      docs.push({
        id: `ph-${p.id}`,
        section: 'physics',
        category: isAr ? 'الفيزياء النووية' : 'Nuclear Physics',
        title: p.title[language],
        snippet: p.summary[language],
      });
    }
    for (const g of GLOSSARY_TERMS) {
      docs.push({
        id: `gl-${g.id}`,
        section: 'learn',
        itemId: 'glossary',
        category: isAr ? 'القاموس' : 'Glossary',
        title: isAr ? `${g.termAr} (${g.termEn})` : `${g.termEn} (${g.termAr})`,
        snippet: g.definition[language],
      });
    }
    docs.push({
      id: 'nav-library',
      section: 'library',
      category: isAr ? 'المكتبة الرقمية' : 'Digital Library',
      title: isAr ? 'المكتبة النووية الرقمية (الكتب، الأبحاث، الصور، المخططات)' : 'Nuclear Digital Library (Books, Research, Photos, Schematics)',
      snippet: isAr ? 'محرك بحث متقدم وقارئ PDF ومساعد بحث علمي.' : 'Advanced repository search, PDF reader, and research assistant.',
    });
    docs.push({
      id: 'nav-dimona',
      section: 'dimona',
      category: isAr ? 'ملفات موسوعية' : 'Encyclopedia Dossier',
      title: isAr
        ? 'مفاعل ديمونة الإسرائيلي (IRR-2) – مركز الأبحاث النووية في النقب'
        : 'Dimona Nuclear Reactor (IRR-2) — Negev Nuclear Research Center',
      snippet: isAr
        ? 'توثيق تاريخي وهندسي ومقارنة دولية وخلفية الضمانات والرقابة الدولية ومرجع المصادر المفتوحة.'
        : 'Documented historical, engineering, comparative, safeguards, and open-source analysis.',
    });
    docs.push({
      id: 'nav-pioneers',
      section: 'pioneers',
      category: isAr ? 'الشركات والعلماء' : 'Industry & Pioneers',
      title: isAr
        ? 'الشركات المصنعة والعلماء والمهندسون لمفاعلات الماء الثقيل'
        : 'Heavy Water Reactor Industry & Pioneers',
      snippet: isAr
        ? 'AtkinsRéalis وAECL وNPCIL وBARC وCNNC وأبرز الرواد.'
        : 'AtkinsRéalis, AECL, NPCIL, BARC, CNNC, and key pioneers.',
    });
    return docs;
  }, [language, isAr]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allDocs.slice(0, 8);
    return allDocs
      .filter((d) => `${d.title} ${d.snippet} ${d.category}`.toLowerCase().includes(q))
      .slice(0, 14);
  }, [allDocs, query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 sm:pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث في الموسوعة: CANDU، كالاندريا، أنابيب الضغط، الهند، أتوتشا...'
                : 'Search encyclopedia: CANDU, calandria, pressure tubes, India, Atucha...'
            }
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-900">
          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              {isAr ? 'لا توجد نتائج مطابقة.' : 'No matching encyclopedia entries.'}
            </p>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  onSelect(hit.section, hit.itemId);
                  onClose();
                }}
                className="w-full px-4 py-3 text-start hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                <p className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  {hit.category}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {hit.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                  {hit.snippet}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
