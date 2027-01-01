import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
  Layers,
  Info,
} from 'lucide-react';
import { Language } from '../types';
import { REACTOR_COMPONENTS } from '../data/components';

interface VirtualReactorLabProps {
  language: Language;
  onOpenComponent: (componentId: string) => void;
}

interface LabHotspot {
  id: string;
  labelAr: string;
  labelEn: string;
  roleAr: string;
  roleEn: string;
  connectedAr: string;
  connectedEn: string;
  thermalNoteAr: string;
  thermalNoteEn: string;
}

const LAB_NODES: LabHotspot[] = [
  {
    id: 'calandria-vessel',
    labelAr: 'وعاء الكالاندريا والمهدئ',
    labelEn: 'Calandria & Moderator',
    roleAr: 'يحتضن الماء الثقيل البارد (~70°م) عند ضغط قريب من الجوي لإبطاء النيوترونات السريعة.',
    roleEn: 'Holds cool D₂O moderator (~70°C) near atmospheric pressure to thermalize fast neutrons.',
    connectedAr: 'يتصل بحلقة تبريد المهدئ والمبادل الحراري وأنظمة SDS1 وSDS2.',
    connectedEn: 'Connects to moderator cooling loop, heat exchanger, and SDS1/SDS2.',
    thermalNoteAr: 'يمتص ~5% من إجمالي الطاقة الحرارية ويعمل كمشتت حراري سلبي احتياطي.',
    thermalNoteEn: 'Absorbs ~5% of total thermal power and acts as a backup passive heat sink.',
  },
  {
    id: 'pressure-tubes',
    labelAr: 'أنابيب الضغط والوقود',
    labelEn: 'Pressure Tubes & Fuel',
    roleAr: 'تضم حزم الوقود (UO₂) ومبرد الماء الثقيل الساخن عند ضغط مرتفع (~10 MPa).',
    roleEn: 'House natural UO₂ bundles and pressurized D₂O coolant (~10 MPa).',
    connectedAr: 'ترتبط بالمجمعات (Headers) وبمولدات البخار وآلات تبديل الوقود أثناء التشغيل.',
    connectedEn: 'Joined to reactor headers, steam generators, and opposing fuelling machines.',
    thermalNoteAr: 'يرتفع المبرد هنا من ~266°م إلى ~310°م حاملاً ~95% من طاقة الانشطار.',
    thermalNoteEn: 'Heats primary D₂O from ~266°C to ~310°C, carrying ~95% of fission energy.',
  },
  {
    id: 'steam-generators',
    labelAr: 'مولدات البخار (U-Tube)',
    labelEn: 'Steam Generators',
    roleAr: 'تنقل الحرارة من D₂O الأولي إلى ماء عادي H₂O لإنتاج بخار مشبع جاف.',
    roleEn: 'Transfer heat from primary D₂O across U-tubes to boil secondary H₂O steam.',
    connectedAr: 'الحاجز الفيزيائي الفاصل بين الدائرة الأولية المشعة وقاعة التوربينات.',
    connectedEn: 'Physical boundary isolating primary heavy water from the turbine hall.',
    thermalNoteAr: 'بخار مشبع عند ضغط ~4.7 MPa وحرارة ~260°م متجه إلى التوربين.',
    thermalNoteEn: 'Generates dry saturated steam at ~4.7 MPa, ~260°C for the turbine.',
  },
  {
    id: 'pumps',
    labelAr: 'مضخات التبريد الرئيسية',
    labelEn: 'Primary Coolant Pumps',
    roleAr: 'تحافظ على التدفق القسري المستمر للماء الثقيل عبر قنوات الوقود ومولدات البخار.',
    roleEn: 'Drive forced D₂O circulation across horizontal channels and steam generators.',
    connectedAr: 'مزودة بعجلات موازنة ثقيلة (Flywheels) لحماية التبريد عند انقطاع الكهرباء.',
    connectedEn: 'Fitted with heavy flywheels providing coast-down inertia on power loss.',
    thermalNoteAr: 'تستمر دورة التبريد الطبيعي (Thermosyphoning) عند توقف المضخات.',
    thermalNoteEn: 'Elevation above the core allows passive natural circulation when stopped.',
  },
  {
    id: 'shutdown-systems',
    labelAr: 'نظاما الإيقاف SDS1 وSDS2',
    labelEn: 'Shutdown Systems (SDS1 & SDS2)',
    roleAr: 'يوقفان التفاعل المتسلسل تلقائياً وبسرعة (~1–2 ثانية) بمبدأين فيزيائيين مختلفين.',
    roleEn: 'Terminate criticality within ~1–2 s using two physically diverse methods.',
    connectedAr: 'SDS1 عبر قضبان علوية بالجاذبية، وSDS2 عبر حقن نترات الغادولينيوم السائل جانبياً.',
    connectedEn: 'SDS1 gravity-drops cadmium rods; SDS2 injects liquid gadolinium poison.',
    thermalNoteAr: 'مفصولان مادياً وكهربائياً عن حواسيب التحكم التشغيلية.',
    thermalNoteEn: 'Fully isolated physically and electrically from normal control computers.',
  },
  {
    id: 'containment',
    labelAr: 'مبنى الاحتواء والمنظومة المساعدة',
    labelEn: 'Containment & Balance of Plant',
    roleAr: 'يشكل القبة الخرسانية المسبقة الإجهاد التي تمنع تسرب المواد المشعة، وتخرج منها خطوط البخار إلى التوربين والمولد.',
    roleEn: 'Prestressed concrete dome enclosing primary loops while clean steam feeds the turbine-generator.',
    connectedAr: 'يتصل بنظام التبريد الطارئ (ECCS) والتكثيف النهائي ومياه التبريد الخارجية.',
    connectedEn: 'Linked to ECCS, condenser cooling water, and the electrical grid.',
    thermalNoteAr: 'يحول التوربين والمولد ~30–31% من الحرارة الكلية إلى طاقة كهربائية صافية.',
    thermalNoteEn: 'Turbine-generator converts ~30–31% of thermal energy into net electricity.',
  },
];

export const VirtualReactorLab: React.FC<VirtualReactorLabProps> = ({
  language,
  onOpenComponent,
}) => {
  const isAr = language === 'ar';
  const [selectedId, setSelectedId] = useState<string>('pressure-tubes');
  const [isAnimating, setIsAnimating] = useState(true);
  const [flowConceptualPct, setFlowConceptualPct] = useState(75);
  const [layers, setLayers] = useState({
    primary: true,
    moderator: true,
    secondary: true,
    safety: true,
  });

  const activeNode = LAB_NODES.find((n) => n.id === selectedId) || LAB_NODES[0];
  const fullComponent = REACTOR_COMPONENTS.find((c) => c.id === activeNode.id);

  // Conceptual educational temperatures (explicitly illustrative, NOT operational simulation)
  const coolantOutTemp = Math.round(255 + (flowConceptualPct / 100) * 55);
  const steamTemp = Math.round(215 + (flowConceptualPct / 100) * 45);
  const conceptualMWe = Math.round((flowConceptualPct / 100) * 650);

  const flowStyle = {
    animationDuration: `${Math.max(0.55, 2.2 - (flowConceptualPct / 100) * 1.4)}s`,
    animationPlayState: isAnimating ? ('running' as const) : ('paused' as const),
  };

  return (
    <div className="space-y-6">
      {/* Educational Scope Disclaimer */}
      <div className="flex items-start gap-3 rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
        <Info className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0 mt-0.5" />
        <p>
          {isAr
            ? 'مختبر افتراضي تعليمي مفاهيمي: يوضح هذا النموذج مواقع المكونات الرئيسية وعلاقتها ومسارات تدفق الحرارة والطاقة بصورة مبسطة لأغراض الفهم الهندسي فقط، ولا يمثل محاكاة حقيقية لإجراءات تشغيل المفاعل.'
            : 'Conceptual educational visualizer: illustrates component locations, system relationships, and simplified heat/energy pathways for academic learning only — not a real reactor operations simulator.'}
        </p>
      </div>

      {/* Two-zone sandbox layout (65% Stage / 35% Concept Deck) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Stage */}
        <div className="xl:col-span-8 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3 bg-slate-50/80 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{isAr ? 'طبقات العرض:' : 'Visible Layers:'}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'primary', ar: 'التبريد الأولي D₂O', en: 'Primary D₂O' },
                { key: 'moderator', ar: 'المهدئ D₂O', en: 'Moderator' },
                { key: 'secondary', ar: 'البخار الثانوي H₂O', en: 'Secondary Steam' },
                { key: 'safety', ar: 'SDS1 / SDS2', en: 'Safety SDS' },
              ].map((l) => {
                const k = l.key as keyof typeof layers;
                const active = layers[k];
                return (
                  <button
                    key={l.key}
                    type="button"
                    onClick={() => setLayers((prev) => ({ ...prev, [k]: !prev[k] }))}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-sky-700 text-white border-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {isAr ? l.ar : l.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SVG Cutaway Canvas */}
          <div className="relative flex-1 p-4 sm:p-6 blueprint-grid flex items-center justify-center min-h-[360px]">
            <svg
              viewBox="0 0 900 440"
              className="w-full h-auto max-h-[460px]"
              role="img"
              aria-label={isAr ? 'نموذج تفاعلي لمفاعل الماء الثقيل' : 'Interactive Heavy Water Reactor Lab'}
            >
              {/* Containment Dome */}
              <g
                onClick={() => setSelectedId('containment')}
                className="cursor-pointer transition-opacity hover:opacity-100"
              >
                <path
                  d="M 45 385 L 45 140 Q 260 10 475 140 L 475 385 Z"
                  className={`transition-colors ${
                    selectedId === 'containment'
                      ? 'fill-sky-500/10 stroke-sky-600 dark:stroke-sky-400'
                      : 'fill-slate-100/60 dark:fill-slate-900/60 stroke-slate-400 dark:stroke-slate-700'
                  }`}
                  strokeWidth={selectedId === 'containment' ? 3 : 2}
                  strokeDasharray="8 5"
                />
                <text x="260" y="72" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-semibold">
                  {isAr ? 'مبنى الاحتواء النووي (اضغط للاستكشاف)' : 'Containment Structure (Click to inspect)'}
                </text>
              </g>

              {/* Calandria & Moderator */}
              <g onClick={() => setSelectedId('calandria-vessel')} className="cursor-pointer">
                <rect
                  x="105"
                  y="195"
                  width="175"
                  height="135"
                  rx="16"
                  className={`transition-colors ${
                    layers.moderator
                      ? selectedId === 'calandria-vessel'
                        ? 'fill-sky-500/35 stroke-sky-700 dark:stroke-sky-300'
                        : 'fill-sky-500/20 stroke-sky-600 dark:stroke-sky-400'
                      : 'fill-slate-200/30 dark:fill-slate-800/30 stroke-slate-400'
                  }`}
                  strokeWidth={selectedId === 'calandria-vessel' ? 3.5 : 2}
                />
                <text x="192" y="182" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-semibold">
                  {isAr ? 'الكالاندريا / المهدئ D₂O' : 'Calandria / D₂O Moderator'}
                </text>
                {layers.moderator && (
                  <path
                    d="M 192 330 L 192 365 L 330 365 L 330 340"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                    className="flow-animate-slow"
                    style={flowStyle}
                  />
                )}
              </g>

              {/* Horizontal Pressure Tubes + Fuel */}
              <g onClick={() => setSelectedId('pressure-tubes')} className="cursor-pointer">
                {[220, 248, 276, 304].map((y, idx) => (
                  <g key={y}>
                    <rect
                      x="92"
                      y={y - 7}
                      width="202"
                      height="14"
                      rx="3"
                      className={
                        selectedId === 'pressure-tubes'
                          ? 'fill-amber-500/40 stroke-amber-600 dark:stroke-amber-300'
                          : 'fill-amber-500/20 stroke-amber-600/80'
                      }
                      strokeWidth={selectedId === 'pressure-tubes' ? 2.5 : 1.5}
                    />
                    {layers.primary && (
                      <line
                        x1={idx % 2 === 0 ? 96 : 290}
                        y1={y}
                        x2={idx % 2 === 0 ? 290 : 96}
                        y2={y}
                        stroke="#d97706"
                        strokeWidth="3"
                        strokeDasharray="7 5"
                        className="flow-animate"
                        style={flowStyle}
                      />
                    )}
                  </g>
                ))}
              </g>

              {/* SDS1 & SDS2 */}
              {layers.safety && (
                <g onClick={() => setSelectedId('shutdown-systems')} className="cursor-pointer">
                  {[150, 192, 234].map((rx) => (
                    <g key={rx}>
                      <rect
                        x={rx - 3.5}
                        y="112"
                        width="7"
                        height="102"
                        rx="2"
                        className={
                          selectedId === 'shutdown-systems'
                            ? 'fill-rose-600 dark:fill-rose-400'
                            : 'fill-rose-600/75 dark:fill-rose-500/75'
                        }
                      />
                      <circle cx={rx} cy="112" r="6" className="fill-rose-700 dark:fill-rose-300" />
                    </g>
                  ))}
                  {/* SDS2 side tank */}
                  <rect x="60" y="245" width="26" height="44" rx="4" className="fill-rose-500/20 stroke-rose-600" strokeWidth="1.8" />
                  <line x1="86" y1="266" x2="105" y2="266" stroke="#e11d48" strokeWidth="3" />
                  <text x="192" y="100" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-semibold">
                    {isAr ? 'SDS1 (قضبان) · SDS2 (حقن سائل)' : 'SDS1 Rods · SDS2 Liquid Poison'}
                  </text>
                </g>
              )}

              {/* Primary Piping */}
              {layers.primary && (
                <>
                  <path d="M 294 235 L 335 235 L 335 162 L 372 162" fill="none" stroke="#d97706" strokeWidth="7" />
                  <path d="M 294 235 L 335 235 L 335 162 L 372 162" fill="none" stroke="#fef3c7" strokeWidth="2.5" strokeDasharray="8 6" className="flow-animate" style={flowStyle} />
                  <path d="M 372 285 L 335 285 L 335 292 L 294 292" fill="none" stroke="#ea580c" strokeWidth="7" />
                  <path d="M 372 285 L 335 285 L 335 292 L 294 292" fill="none" stroke="#ffedd5" strokeWidth="2.5" strokeDasharray="8 6" className="flow-animate" style={flowStyle} />
                </>
              )}

              {/* Primary Pump */}
              <g onClick={() => setSelectedId('pumps')} className="cursor-pointer">
                <circle
                  cx="335"
                  cy="292"
                  r="19"
                  className={`fill-white dark:fill-slate-900 ${
                    selectedId === 'pumps' ? 'stroke-amber-600' : 'stroke-slate-600 dark:stroke-slate-400'
                  }`}
                  strokeWidth={selectedId === 'pumps' ? 3.5 : 2}
                />
                <text x="335" y="296" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">
                  PHT
                </text>
              </g>

              {/* Steam Generator */}
              <g onClick={() => setSelectedId('steam-generators')} className="cursor-pointer">
                <rect
                  x="372"
                  y="128"
                  width="76"
                  height="182"
                  rx="16"
                  className={`transition-colors ${
                    selectedId === 'steam-generators'
                      ? 'fill-cyan-500/25 stroke-cyan-600 dark:stroke-cyan-300'
                      : 'fill-slate-200 dark:fill-slate-800 stroke-cyan-700 dark:stroke-cyan-400'
                  }`}
                  strokeWidth={selectedId === 'steam-generators' ? 3.5 : 2}
                />
                <text x="410" y="218" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
                  {isAr ? 'مولد البخار' : 'Steam Gen'}
                </text>
                <text x="410" y="236" textAnchor="middle" className="fill-cyan-800 dark:fill-cyan-300 font-mono text-[9px]">
                  {steamTemp}°C
                </text>
              </g>

              {/* Secondary Steam Cycle */}
              {layers.secondary && (
                <>
                  <path d="M 410 128 L 410 100 L 590 100 L 590 155" fill="none" stroke="#0891b2" strokeWidth="6" />
                  <path d="M 410 128 L 410 100 L 590 100 L 590 155" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeDasharray="8 6" className="flow-animate" style={flowStyle} />
                  <path d="M 540 315 L 460 315 L 460 268 L 448 268" fill="none" stroke="#0284c7" strokeWidth="5" />
                  <path d="M 540 315 L 460 315 L 460 268 L 448 268" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="7 5" className="flow-animate-slow" style={flowStyle} />
                </>
              )}

              {/* Turbine */}
              <g onClick={() => setSelectedId('containment')} className="cursor-pointer">
                <polygon points="535,155 645,134 645,212 535,191" className="fill-slate-200 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
                <text x="590" y="177" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
                  {isAr ? 'التوربين البخاري' : 'Steam Turbine'}
                </text>
              </g>

              {/* Shaft & Generator */}
              <line x1="645" y1="173" x2="705" y2="173" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="5" />
              <g onClick={() => setSelectedId('containment')} className="cursor-pointer">
                <rect x="705" y="142" width="140" height="62" rx="10" className="fill-emerald-500/15 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
                <text x="775" y="168" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-semibold">
                  {isAr ? 'المولد الكهربائي' : 'Generator'}
                </text>
                <text x="775" y="188" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[11px] font-semibold">
                  ~{conceptualMWe} MWe
                </text>
              </g>

              {/* Condenser */}
              <rect x="540" y="280" width="118" height="64" rx="8" className="fill-sky-500/15 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
              <line x1="590" y1="202" x2="590" y2="280" stroke="#0891b2" strokeWidth="4" />
              <text x="599" y="316" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-semibold">
                {isAr ? 'المكثف (H₂O)' : 'Condenser'}
              </text>

              {/* External Lake/River water */}
              <line x1="658" y1="298" x2="845" y2="298" stroke="#0d9488" strokeWidth="3.5" />
              <line x1="845" y1="326" x2="658" y2="326" stroke="#14b8a6" strokeWidth="3.5" />
              <text x="752" y="350" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[10px]">
                {isAr ? 'مياه تبريد خارجية' : 'External Cooling Water'}
              </text>
            </svg>
          </div>

          {/* Playback & Conceptual Flow Controls */}
          <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-3.5 bg-slate-50/80 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAnimating((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
              >
                {isAnimating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isAnimating ? (isAr ? 'إيقاف التدفق' : 'Pause Flow') : (isAr ? 'تشغيل التدفق' : 'Play Flow')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlowConceptualPct(75);
                  setLayers({ primary: true, moderator: true, secondary: true, safety: true });
                  setSelectedId('pressure-tubes');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isAr ? 'إعادة الضبط' : 'Reset'}</span>
              </button>
            </div>
            <div className="flex items-center gap-3 flex-1 min-w-[220px] max-w-sm">
              <label htmlFor="conceptual-heat-slider" className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {isAr ? 'مستوى التدفق التعليمي:' : 'Illustrative Load:'}
              </label>
              <input
                id="conceptual-heat-slider"
                type="range"
                min={20}
                max={100}
                value={flowConceptualPct}
                onChange={(e) => setFlowConceptualPct(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
              <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums w-10 text-end">
                {flowConceptualPct}%
              </span>
            </div>
          </div>
        </div>

        {/* Concept Inspector Deck */}
        <div className="xl:col-span-4 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {isAr ? 'المكوّن المحدد للاستكشاف' : 'Selected Subsystem'}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
            {isAr ? activeNode.labelAr : activeNode.labelEn}
          </h3>

          {/* Selector tabs */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {LAB_NODES.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelectedId(n.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  selectedId === n.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? n.labelAr.split(' ')[0] + ' ' + (n.labelAr.split(' ')[1] || '') : n.labelEn.split(' ')[0] + ' ' + (n.labelEn.split(' ')[1] || '')}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <div>
              <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
                {isAr ? 'الوظيفة الأساسية' : 'Primary Function'}
              </h4>
              <p>{isAr ? activeNode.roleAr : activeNode.roleEn}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
                {isAr ? 'علاقته ببقية الأنظمة' : 'System Coupling'}
              </h4>
              <p>{isAr ? activeNode.connectedAr : activeNode.connectedEn}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
                {isAr ? 'دوره في انتقال الحرارة والطاقة' : 'Heat & Energy Role'}
              </h4>
              <p>{isAr ? activeNode.thermalNoteAr : activeNode.thermalNoteEn}</p>
            </div>

            {/* Conceptual Readouts */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'مخرج D₂O' : 'D₂O Out'}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  ~{coolantOutTemp}°C
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'حرارة البخار' : 'Steam'}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  ~{steamTemp}°C
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'قدرة تقريبية' : 'Illustrative'}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {conceptualMWe} MWe
                </p>
              </div>
            </div>
          </div>

          {fullComponent && (
            <button
              type="button"
              onClick={() => onOpenComponent(fullComponent.id)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-700 dark:border-sky-400 px-4 py-2 text-xs font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50 transition-colors"
            >
              <span>{isAr ? 'فتح البطاقة الهندسية الكاملة للمكوّن' : 'Open Full Component Encyclopedia Entry'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
