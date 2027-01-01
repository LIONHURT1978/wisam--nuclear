import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  XCircle,
  Printer,
  ExternalLink,
  ChevronDown,
  Trash2,
} from 'lucide-react';
import { BookmarkItem, Language, LearnTab, SectionId } from '../types';
import {
  GLOSSARY_TERMS,
  HISTORICAL_TIMELINE,
  OFFICIAL_REFERENCES,
  QUIZ_CHAPTERS,
  SCIENTIFIC_QA,
} from '../data/knowledge';

interface LearningHubProps {
  language: Language;
  activeTab: LearnTab;
  onChangeTab: (tab: LearnTab) => void;
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
  onNavigate: (section: SectionId, itemId?: string) => void;
}

export const LearningHub: React.FC<LearningHubProps> = ({
  language,
  activeTab,
  onChangeTab,
  bookmarks,
  onRemoveBookmark,
  onNavigate,
}) => {
  const isAr = language === 'ar';
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCat, setGlossaryCat] = useState<string>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [openQaIdx, setOpenQaIdx] = useState<number | null>(0);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (glossaryCat !== 'all' && t.category !== glossaryCat) return false;
      if (!q) return true;
      return `${t.termAr} ${t.termEn} ${t.definition.ar} ${t.definition.en} ${t.symbol || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [glossaryQuery, glossaryCat]);

  const handlePrintGuide = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 no-print">
        {[
          { id: 'glossary', ar: 'قاموس المصطلحات', en: 'Glossary' },
          { id: 'quizzes', ar: 'الاختبارات التفاعلية', en: 'Quizzes' },
          { id: 'qa', ar: 'أسئلة وأجوبة علمية', en: 'Scientific Q&A' },
          { id: 'timeline', ar: 'الخط الزمني', en: 'Timeline' },
          { id: 'guides', ar: 'ملفات تعليمية للطباعة/PDF', en: 'Study Sheets (PDF)' },
          { id: 'references', ar: 'المصادر والمراجع', en: 'References' },
          { id: 'bookmarks', ar: `المفضلة (${bookmarks.length})`, en: `Bookmarks (${bookmarks.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeTab(tab.id as LearnTab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {isAr ? tab.ar : tab.en}
          </button>
        ))}
      </div>

      {/* Glossary */}
      {activeTab === 'glossary' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 absolute top-2.5 start-3 text-slate-400" />
              <input
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في المصطلحات بالعربية أو الإنجليزية...' : 'Search Arabic or English nuclear terms...'}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 ps-9 pe-3 py-2 text-sm"
              />
            </div>
            <select
              value={glossaryCat}
              onChange={(e) => setGlossaryCat(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs"
            >
              <option value="all">{isAr ? 'جميع التصنيفات' : 'All Categories'}</option>
              <option value="physics">{isAr ? 'الفيزياء النووية' : 'Physics'}</option>
              <option value="engineering">{isAr ? 'الهندسة والمكونات' : 'Engineering'}</option>
              <option value="fuel">{isAr ? 'دورة الوقود' : 'Fuel Cycle'}</option>
              <option value="safety">{isAr ? 'السلامة والرقابة' : 'Safety'}</option>
              <option value="institutions">{isAr ? 'الهيئات والمراجع' : 'Institutions'}</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((g) => (
              <div key={g.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? g.termAr : g.termEn}
                  </h3>
                  {g.symbol && (
                    <span className="font-mono text-xs text-sky-700 dark:text-sky-400" dir="ltr">
                      {g.symbol}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{isAr ? g.termEn : g.termAr}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {g.definition[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quizzes */}
      {activeTab === 'quizzes' && (
        <div className="space-y-8">
          {QUIZ_CHAPTERS.map((ch) => {
            const answered = ch.questions.filter((q) => quizAnswers[q.id] !== undefined).length;
            const correct = ch.questions.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
            return (
              <section key={ch.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {ch.title[language]}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{ch.description[language]}</p>
                  </div>
                  <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400 tabular-nums">
                    {isAr ? `النتيجة: ${correct} / ${ch.questions.length}` : `Score: ${correct} / ${ch.questions.length}`}
                    {answered < ch.questions.length ? ` (${answered} ${isAr ? 'مجاب' : 'answered'})` : ''}
                  </p>
                </div>
                <div className="space-y-6">
                  {ch.questions.map((q, qi) => {
                    const picked = quizAnswers[q.id];
                    return (
                      <div key={q.id} className="space-y-2.5">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {qi + 1}. {q.question[language]}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => {
                            const isPicked = picked === oi;
                            const isRight = oi === q.correctIndex;
                            let cls =
                              'border-slate-200 dark:border-slate-800 hover:border-sky-500 text-slate-700 dark:text-slate-200';
                            if (picked !== undefined) {
                              if (isRight) {
                                cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200';
                              } else if (isPicked) {
                                cls = 'border-rose-600 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200';
                              }
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                                className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-start text-xs font-medium transition-colors ${cls}`}
                              >
                                <span>{opt[language]}</span>
                                {picked !== undefined && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                                {picked !== undefined && isPicked && !isRight && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                        {picked !== undefined && (
                          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                            {q.explanation[language]}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Scientific Q&A */}
      {activeTab === 'qa' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 divide-y divide-slate-200 dark:divide-slate-800">
          {SCIENTIFIC_QA.map((item, idx) => {
            const open = openQaIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenQaIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-start hover:bg-slate-50 dark:hover:bg-slate-900/40"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                    {item.q[language]}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.a[language]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Historical Timeline */}
      {activeTab === 'timeline' && (
        <div className="space-y-4">
          {HISTORICAL_TIMELINE.map((ev) => (
            <div
              key={ev.year}
              className="grid grid-cols-1 sm:grid-cols-12 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5"
            >
              <div className="sm:col-span-2">
                <p className="font-mono text-lg font-bold text-sky-700 dark:text-sky-400 tabular-nums">
                  {ev.year}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{ev.country[language]}</p>
              </div>
              <div className="sm:col-span-10">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {ev.title[language]}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {ev.description[language]}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {ev.significance[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Printable PDF Study Guides */}
      {activeTab === 'guides' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 no-print">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAr ? 'ملخصات هندسية جاهزة للقراءة والطباعة بصيغة PDF' : 'Readable & Printable PDF Study Guides'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr ? 'اضغط "طباعة / حفظ كـ PDF" لتصدير الملخص العلمي الكامل بتنسيق طباعي نظيف.' : 'Use "Print / Save as PDF" to export clean formatted reference sheets.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrintGuide}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950"
            >
              <Printer className="h-4 w-4" />
              <span>{isAr ? 'طباعة / حفظ كـ PDF' : 'Print / Save as PDF'}</span>
            </button>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-5 print-break-avoid">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <p className="text-xs font-mono text-slate-500">WISAM NUCLEAR ACADEMY — Study Guide 01</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                {isAr ? 'الدليل المرجعي السريع لمفاعلات الماء الثقيل (CANDU & PHWR)' : 'Quick Engineering Reference: Heavy Water Reactors (CANDU & PHWR)'}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {isAr ? '1. الأرقام الاسمية النموذجية (CANDU-6)' : '1. Typical Nominal Parameters (CANDU-6)'}
                </h4>
                <ul className="space-y-1 text-xs font-mono list-disc list-inside">
                  <li>Channels: 380 horizontal Zr-2.5%Nb tubes</li>
                  <li>Fuel: Natural UO₂ (0.71% U-235), 12 bundles/channel</li>
                  <li>Bundle length: ~495.3 mm · OD: ~102.4 mm</li>
                  <li>Primary D₂O: ~10 MPa · ~266°C → ~310°C</li>
                  <li>Moderator D₂O: Near atmospheric · ~70°C</li>
                  <li>Secondary Steam: H₂O · ~4.7 MPa · ~260°C</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {isAr ? '2. معايير السلامة الأساسية' : '2. Core Safety Foundations'}
                </h4>
                <ul className="space-y-1 text-xs list-disc list-inside">
                  <li>{isAr ? 'نظاما إيقاف مستقلان: SDS1 (قضبان) وSDS2 (غادولينيوم).' : 'Dual diverse shutdown: SDS1 (rods) & SDS2 (liquid poison).'}</li>
                  <li>{isAr ? 'معيار التسرب قبل الكسر (LBB) في أنابيب الضغط.' : 'Leak-Before-Break (LBB) surveillance on pressure tubes.'}</li>
                  <li>{isAr ? 'حواجز الدفاع في العمق الخمسة.' : 'Five levels of Defense in Depth (IAEA INSAG-10).'}</li>
                  <li>{isAr ? 'التمييز بين كندا (مصمم أصلي) والهند (مطور وطني) وبقية المشغلين.' : 'Distinguish originators (Canada/Siemens-KWU) from adapters & operators.'}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official References */}
      {activeTab === 'references' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OFFICIAL_REFERENCES.map((ref) => (
            <div key={ref.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-500">{ref.org} · {ref.year}</p>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">{ref.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ref.scope[language]}
                </p>
              </div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                <span>{isAr ? 'زيارة المصدر الرسمي' : 'Visit Official Reference'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Saved Bookmarks */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarks.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
              {isAr ? 'لم تقم بحفظ أي مقالات في المفضلة بعد. اضغط زر الحفظ داخل أي قسم.' : 'No saved encyclopedia bookmarks yet. Use the Save button inside any article.'}
            </div>
          ) : (
            bookmarks.map((bm) => (
              <div key={bm.id} className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
                <button
                  type="button"
                  onClick={() => onNavigate(bm.section, bm.itemId)}
                  className="text-start min-w-0 flex-1"
                >
                  <p className="text-xs text-slate-500">{bm.category[language]}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 hover:underline truncate">
                    {bm.title[language]}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveBookmark(bm.id)}
                  aria-label="Remove bookmark"
                  className="p-1.5 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
