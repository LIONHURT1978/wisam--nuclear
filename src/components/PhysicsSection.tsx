import React, { useState } from 'react';
import { Language } from '../types';
import { PHYSICS_TOPICS } from '../data/knowledge';

interface PhysicsSectionProps {
  language: Language;
}

export const PhysicsSection: React.FC<PhysicsSectionProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [moderatorChoice, setModeratorChoice] = useState<'d2o' | 'h2o'>('d2o');

  const isD2O = moderatorChoice === 'd2o';

  return (
    <div className="space-y-10">
      {/* Interactive Moderator Physics Comparison */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
              {isAr ? 'تجربة مفاهيمية تفاعلية' : 'Interactive Conceptual Explorer'}
            </p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {isAr
                ? 'مقارنة الماء الثقيل (D₂O) مقابل الماء العادي (H₂O) في تهدئة النيوترونات'
                : 'Comparing Heavy Water (D₂O) vs. Light Water (H₂O) Moderation'}
            </h3>
          </div>
          <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
            <button
              type="button"
              onClick={() => setModeratorChoice('d2o')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                isD2O
                  ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {isAr ? 'ماء ثقيل (D₂O)' : 'Heavy Water (D₂O)'}
            </button>
            <button
              type="button"
              onClick={() => setModeratorChoice('h2o')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                !isD2O
                  ? 'bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {isAr ? 'ماء عادي (H₂O)' : 'Light Water (H₂O)'}
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'مقطع الامتصاص الحراري (σₐ)' : 'Absorption Cross-Section (σₐ)'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {isD2O ? '0.0013' : '0.66'}{' '}
              <span className="text-xs font-normal text-slate-500">barn</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isD2O
                ? isAr ? 'امتصاص شبه معدوم للنيوترونات' : 'Ultra-low parasitic capture'
                : isAr ? 'امتصاص مرتفع (~500–600× أعلى)' : '~500–600× higher capture'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'عدد التصادمات اللازم للتهدئة' : 'Collisions to Thermalize'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {isD2O ? '~25' : '~18'}{' '}
              <span className="text-xs font-normal text-slate-500">
                {isAr ? 'تصادم' : 'hits'}
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isD2O
                ? isAr ? 'يحتاج حجم قلب أوسع قليلاً' : 'Requires wider lattice pitch'
                : isAr ? 'يسمح بقلب مدمج جداً' : 'Compact core geometry'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'نسبة التهدئة (Moderating Ratio)' : 'Moderating Ratio'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-sky-700 dark:text-sky-400 tabular-nums">
              {isD2O ? '~5,670' : '~71'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isD2O
                ? isAr ? 'أعلى كفاءة بين المهدئات السائلة' : 'Highest among liquid moderators'
                : isAr ? 'كافية مع الوقود المخصب' : 'Sufficient with enriched fuel'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'متطلبات تخصيب اليورانيوم' : 'Typical Fuel Requirement'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {isD2O ? '0.71%' : '3–5%'}{' '}
              <span className="text-xs font-normal text-slate-500">U-235</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isD2O
                ? isAr ? 'يورانيوم طبيعي مباشر' : 'Natural uranium directly'
                : isAr ? 'تخصيب نظائري مطلوب' : 'Isotopic enrichment required'}
            </p>
          </div>
        </div>

        {/* Visual bar comparison */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-300">
                {isAr ? 'نسبة بقاء النيوترونات دون امتصاص طفيلي في المهدئ' : 'Relative Neutron Survival (Low Parasitic Capture)'}
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                {isD2O ? '99.8%' : '~78%'}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${isD2O ? 'w-[99%] bg-sky-600 dark:bg-sky-400' : 'w-[78%] bg-amber-600 dark:bg-amber-400'}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Physics Topics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PHYSICS_TOPICS.map((topic, index) => (
          <article
            key={topic.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 flex flex-col"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              0{index + 1}. {isAr ? 'الفيزياء النووية والهندسة الحرارية' : 'Reactor Physics & Thermal Hydraulics'}
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-slate-100">
              {topic.title[language]}
            </h3>
            {topic.equation && (
              <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-center" dir="ltr">
                <code className="text-sm sm:text-base font-mono font-semibold text-sky-800 dark:text-sky-300">
                  {topic.equation}
                </code>
                {topic.equationLabel && (
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {topic.equationLabel[language]}
                  </p>
                )}
              </div>
            )}
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {topic.summary[language]}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {topic.detailedExplanation[language]}
            </p>
            {topic.variables && (
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                {topic.variables.map((v) => (
                  <div key={v.symbol} className="flex items-start gap-2">
                    <dt className="font-mono font-semibold text-sky-700 dark:text-sky-400 shrink-0" dir="ltr">
                      {v.symbol}
                    </dt>
                    <dd className="text-slate-600 dark:text-slate-300">{v.meaning[language]}</dd>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
              {topic.keyTakeaways[language].map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
};
