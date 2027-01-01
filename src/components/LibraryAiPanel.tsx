import React, { useState } from 'react';
import { BookOpen, Loader2, Send, AlertCircle, X, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { LibraryItem } from '../data/libraryTypes';

interface Citation {
  code: string;
  id: string;
  title: { ar: string; en: string };
  sourceName: string;
  sourceUrl: string;
  year: number;
}

interface LibraryAiPanelProps {
  language: Language;
  items: LibraryItem[];
  preselectedItemIds?: string[];
  onOpenItem: (id: string) => void;
  onClose?: () => void;
}

export const LibraryAiPanel: React.FC<LibraryAiPanelProps> = ({
  language,
  items,
  preselectedItemIds = [],
  onOpenItem,
  onClose,
}) => {
  const isAr = language === 'ar';
  const [mode, setMode] = useState<'ask' | 'summarize' | 'terms' | 'compare' | 'explain-diagram'>('ask');
  const [selectedIds, setSelectedIds] = useState<string[]>(preselectedItemIds);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [citations, setCitations] = useState<Citation[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev,
    );
  };

  const runAssistant = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (mode === 'ask' && !question.trim()) return;
    setLoading(true);
    setError(null);
    setAnswer(null);
    setCitations([]);
    try {
      const res = await fetch('/api/library/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          question: question.trim(),
          language,
          itemIds: selectedIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || (isAr ? 'تعذر إتمام الطلب العلمي.' : 'Research request failed.'));
        return;
      }
      setAnswer(data.answer || '');
      setCitations(Array.isArray(data.citations) ? data.citations : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر الاتصال بخادم المكتبة.'
            : 'Unable to reach library server.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {isAr ? 'مساعد البحث العلمي المستند إلى الوثائق' : 'Document-Grounded Research Assistant'}
          </p>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {isAr ? 'تحليل واستخلاص المراجع من المكتبة' : 'Library Literature Synthesis & Q&A'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isAr
              ? 'يجيب المساعد حصراً بناءً على السجلات والمقتطفات المفهرسة ويميز بين الحقائق المنشورة والاستنتاجات.'
              : 'Answers strictly from indexed library records and clearly separates published facts from analytical inferences.'}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900">
        {[
          { id: 'ask', ar: 'سؤال بحثي', en: 'Ask Documents' },
          { id: 'summarize', ar: 'تلخيص الوثائق', en: 'Summarize' },
          { id: 'terms', ar: 'استخراج المصطلحات', en: 'Extract Terms' },
          { id: 'compare', ar: 'مقارنة الدراسات', en: 'Compare' },
          { id: 'explain-diagram', ar: 'شرح مخطط', en: 'Explain Diagram' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id as typeof mode)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === m.id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {isAr ? m.ar : m.en}
          </button>
        ))}
      </div>

      {/* Optional document selector (up to 4) */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {isAr
              ? `تحديد وثائق مرجعية (اختياري — بحد أقصى 4، المحدد: ${selectedIds.length})`
              : `Pin Reference Documents (optional, max 4 — selected: ${selectedIds.length})`}
          </span>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-sky-700 dark:text-sky-400 hover:underline"
            >
              {isAr ? 'مسح التحديد' : 'Clear'}
            </button>
          )}
        </div>
        <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-900">
          {items.slice(0, 14).map((it) => {
            const checked = selectedIds.includes(it.id);
            return (
              <label
                key={it.id}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 ${
                  checked ? 'bg-sky-50/70 dark:bg-sky-950/30' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleSelect(it.id)}
                  className="accent-sky-600"
                />
                <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                  {it.title[language]}
                </span>
                <span className="ms-auto text-[11px] text-slate-500 shrink-0 tabular-nums">
                  {it.country} · {it.year}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={runAssistant} className="space-y-3">
        {mode === 'ask' && (
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            placeholder={
              isAr
                ? 'مثال: ما الفروق الرئيسية بين تصميم أنابيب الضغط في CANDU والوعاء الضغطي في أتوتشا وفقاً لتقارير IAEA؟'
                : 'e.g., What distinguishes CANDU pressure-tube cores from Atucha pressure-vessel PHWRs according to indexed IAEA reports?'
            }
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
        )}
        <button
          type="submit"
          disabled={loading || (mode === 'ask' && !question.trim())}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-700 dark:bg-sky-500 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:bg-sky-800 dark:hover:bg-sky-400 disabled:opacity-50 transition-colors"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          <span>{loading ? (isAr ? 'جاري التحليل...' : 'Analyzing...') : (isAr ? 'تنفيذ التحليل العلمي' : 'Run Literature Analysis')}</span>
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Grounded Answer */}
      {answer && (
        <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-4">
          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 p-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
            {answer}
          </div>
          {citations.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>{isAr ? 'الوثائق المرجعية التي استُند إليها:' : 'Cited Library Records:'}</span>
              </h4>
              <div className="space-y-1.5">
                {citations.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-semibold text-sky-700 dark:text-sky-400 me-2">
                        [{c.code}]
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenItem(c.id)}
                        className="font-medium text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 hover:underline text-start"
                      >
                        {c.title[language]}
                      </button>
                      <span className="text-slate-500 ms-2">
                        {c.sourceName} · {c.year}
                      </span>
                    </div>
                    {c.sourceUrl && (
                      <a
                        href={c.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                      >
                        <span>{isAr ? 'المصدر' : 'Source'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
