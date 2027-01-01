import React from 'react';
import { Language } from '../types';

export type SchematicId =
  | 'plant'
  | 'core'
  | 'channel'
  | 'pht'
  | 'rankine'
  | 'sg'
  | 'moderator'
  | 'control'
  | 'energy-flow';

interface SchematicProps {
  id: SchematicId;
  language: Language;
  animate?: boolean;
}

export const EngineeringSchematicSVG: React.FC<SchematicProps> = ({
  id,
  language,
  animate = true,
}) => {
  const isAr = language === 'ar';
  const flowCls = animate ? 'flow-animate' : 'flow-paused';
  const slowCls = animate ? 'flow-animate-slow' : 'flow-paused';

  const txt = (ar: string, en: string) => (isAr ? ar : en);

  if (id === 'core' || id === 'channel') {
    return (
      <svg viewBox="0 0 820 420" className="w-full h-auto" role="img" aria-label={txt('مقطع قلب المفاعل', 'Reactor core cross-section')}>
        <defs>
          <linearGradient id="modGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        {/* Shield tank outer border */}
        <rect x="60" y="40" width="700" height="340" rx="10" className="fill-slate-100 dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
        <text x="410" y="66" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-medium">
          {txt('خزان الدرع المائي والخرساني (Shield Tank / Vault)', 'Water-Filled Biological Shield Tank')}
        </text>
        {/* Calandria vessel */}
        <ellipse cx="410" cy="215" rx="220" ry="125" fill="url(#modGrad)" className="stroke-sky-700 dark:stroke-sky-400" strokeWidth="3" />
        <text x="410" y="114" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-semibold">
          {txt('وعاء الكالاندريا — ماء ثقيل مهدئ D₂O (~70°م)', 'Calandria Vessel — Cool D₂O Moderator (~70°C)')}
        </text>
        {/* Horizontal fuel channels */}
        {[155, 195, 235, 275].map((y, idx) => (
          <g key={y}>
            {/* Calandria tube */}
            <rect x="130" y={y - 12} width="560" height="24" rx="4" className="fill-slate-200 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" />
            {/* Pressure tube */}
            <rect x="112" y={y - 8} width="596" height="16" rx="2" className="fill-amber-500/20 stroke-amber-700 dark:stroke-amber-400" strokeWidth="1.5" />
            {/* Fuel bundles inside */}
            {[205, 265, 325, 385, 445, 505, 565].map((bx) => (
              <rect key={bx} x={bx} y={y - 5} width="46" height="10" rx="1.5" className="fill-amber-600/80 dark:fill-amber-400/80" />
            ))}
            {/* Coolant direction indicator */}
            <line
              x1={idx % 2 === 0 ? 115 : 705}
              y1={y}
              x2={idx % 2 === 0 ? 705 : 115}
              y2={y}
              stroke="#d97706"
              strokeWidth="2"
              strokeDasharray="6 6"
              className={flowCls}
            />
          </g>
        ))}
        {/* Vertical control/shutdown rods */}
        {[310, 410, 510].map((rx) => (
          <g key={rx}>
            <rect x={rx - 4} y="30" width="8" height="105" rx="2" className="fill-slate-700 dark:fill-slate-300" />
            <circle cx={rx} cy="30" r="6" className="fill-rose-600 dark:fill-rose-400" />
          </g>
        ))}
        {/* Legend callouts */}
        <text x="110" y="348" className="fill-slate-700 dark:fill-slate-300 text-[11px]">
          {txt('أنابيب الضغط Zr-2.5%Nb + حزم الوقود UO₂ (~310°م)', 'Zr-2.5%Nb Pressure Tubes + UO₂ Fuel (~310°C)')}
        </text>
        <text x="530" y="348" className="fill-sky-800 dark:fill-sky-300 text-[11px]">
          {txt('قنوات متعاكسة التدفق', 'Bidirectional Coolant Flow')}
        </text>
        <text x="410" y="20" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-medium">
          {txt('آليات التحكم والإيقاف العمودية (SDS1 / Adjusters)', 'Vertical Reactivity & SDS1 Shutoff Rods')}
        </text>
        {/* Cross-section inset */}
        <g transform="translate(650, 290)">
          <circle cx="52" cy="40" r="30" className="fill-sky-500/20 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" />
          <circle cx="52" cy="40" r="21" className="fill-slate-100 dark:fill-slate-900 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" />
          <circle cx="52" cy="40" r="12" className="fill-amber-600/80" />
          <text x="52" y="82" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
            {txt('مقطع القناة: فجوة غازية', 'Channel: Gas Annulus')}
          </text>
        </g>
      </svg>
    );
  }

  if (id === 'sg') {
    return (
      <svg viewBox="0 0 820 420" className="w-full h-auto" role="img" aria-label={txt('مخطط مولد البخار', 'Steam generator schematic')}>
        {/* Outer steel shell */}
        <path d="M 330 370 L 330 160 L 300 120 L 300 60 Q 410 30 520 60 L 520 120 L 490 160 L 490 370 Z" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500 dark:stroke-slate-400" strokeWidth="3" />
        {/* Secondary water fill */}
        <rect x="334" y="185" width="152" height="175" className="fill-sky-400/20 dark:fill-sky-500/20" />
        {/* U-tube bundle */}
        {[360, 385, 410, 435].map((x) => (
          <path
            key={x}
            d={`M ${x} 370 L ${x} 210 Q 410 155 ${820 - x} 210 L ${820 - x} 370`}
            fill="none"
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="3"
          />
        ))}
        {/* Flow dashes inside outer U tube */}
        <path d="M 360 370 L 360 210 Q 410 155 460 210 L 460 370" fill="none" stroke="#fef3c7" strokeWidth="1.5" strokeDasharray="6 6" className={flowCls} />
        {/* Steam separators */}
        <rect x="325" y="95" width="170" height="24" rx="4" className="fill-slate-300 dark:fill-slate-700 stroke-slate-500" strokeWidth="1.5" />
        <text x="410" y="111" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">
          {txt('فواصل الرطوبة والمجففات', 'Moisture Separators')}
        </text>
        {/* Top steam outlet */}
        <path d="M 410 46 L 410 20 L 620 20" fill="none" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="6" />
        <path d="M 410 46 L 410 20 L 620 20" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        <text x="632" y="25" className="fill-cyan-800 dark:fill-cyan-300 text-[12px] font-semibold">
          {txt('بخار مشبع إلى التوربين (~260°م)', 'Saturated Steam to Turbine (~260°C)')}
        </text>
        {/* Secondary feedwater inlet */}
        <path d="M 150 225 L 330 225" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="6" />
        <path d="M 150 225 L 330 225" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={slowCls} />
        <text x="140" y="220" textAnchor="end" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-medium">
          {txt('مياه تغذية H₂O', 'H₂O Feedwater')}
        </text>
        {/* Primary hot inlet */}
        <path d="M 160 355 L 355 355 L 355 395" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="7" />
        <text x="150" y="360" textAnchor="end" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-semibold">
          {txt('دخول D₂O ساخن (~310°م)', 'Hot D₂O Inlet (~310°C)')}
        </text>
        {/* Primary cold outlet */}
        <path d="M 465 395 L 465 355 L 650 355" fill="none" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="7" />
        <text x="660" y="360" className="fill-orange-700 dark:fill-orange-300 text-[11px] font-semibold">
          {txt('خروج D₂O (~266°م)', 'Cooled D₂O Outlet (~266°C)')}
        </text>
        <text x="410" y="405" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
          {txt('الأنابيب U المصنوعة من Incoloy 800 تفصل الدائرة الأولية عن الثانوية تماماً', 'Alloy 800 U-Tubes isolate primary D₂O from secondary H₂O')}
        </text>
      </svg>
    );
  }

  if (id === 'moderator') {
    return (
      <svg viewBox="0 0 820 380" className="w-full h-auto" role="img" aria-label={txt('منظومة المهدئ', 'Moderator cooling system')}>
        {/* Calandria */}
        <rect x="90" y="90" width="210" height="190" rx="18" className="fill-sky-500/20 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.5" />
        <text x="195" y="175" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-semibold">
          {txt('وعاء الكالاندريا', 'Calandria Vessel')}
        </text>
        <text x="195" y="198" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px]">
          {txt('D₂O (~70°م)', 'D₂O (~70°C)')}
        </text>
        {/* Loop piping */}
        <path d="M 300 135 L 490 135 L 490 185" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="6" />
        <path d="M 300 135 L 490 135 L 490 185" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        <path d="M 490 250 L 490 295 L 300 295 L 300 245" fill="none" className="stroke-sky-700 dark:stroke-sky-500" strokeWidth="6" />
        <path d="M 490 250 L 490 295 L 300 295 L 300 245" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        {/* Moderator pump */}
        <circle cx="385" cy="135" r="22" className="fill-white dark:fill-slate-900 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
        <text x="385" y="139" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">P</text>
        <text x="385" y="102" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
          {txt('مضخة المهدئ', 'Moderator Pump')}
        </text>
        {/* Heat exchanger */}
        <rect x="435" y="185" width="110" height="65" rx="6" className="fill-slate-100 dark:fill-slate-800 stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
        <text x="490" y="213" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          {txt('مبادل حراري', 'Heat Exchanger')}
        </text>
        <text x="490" y="230" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[10px]">
          {txt('~5% من حرارة القلب', '~5% Core Heat')}
        </text>
        {/* Service water loop */}
        <path d="M 545 200 L 700 200" fill="none" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="4" />
        <path d="M 700 235 L 545 235" fill="none" className="stroke-teal-500 dark:stroke-teal-300" strokeWidth="4" />
        <text x="640" y="188" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11px]">
          {txt('مياه التبريد المعادة', 'Service Cooling Water')}
        </text>
        {/* Purification & Recombiner side branch */}
        <rect x="130" y="315" width="145" height="42" rx="6" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400" strokeWidth="1.5" />
        <text x="202" y="340" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-medium">
          {txt('تنقية D₂O + إعادة اتحاد D₂/O₂', 'D₂O Purification & Recombiner')}
        </text>
        <line x1="195" y1="280" x2="195" y2="315" className="stroke-slate-400" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (id === 'control') {
    return (
      <svg viewBox="0 0 820 380" className="w-full h-auto" role="img" aria-label={txt('أنظمة التحكم والحماية', 'Control and shutdown systems')}>
        {/* Core box */}
        <rect x="290" y="130" width="240" height="175" rx="14" className="fill-sky-500/15 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.5" />
        <text x="410" y="218" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-semibold">
          {txt('قلب المفاعل والكالاندريا', 'Reactor Core & Calandria')}
        </text>
        {/* SDS1 top rods */}
        <rect x="330" y="35" width="160" height="46" rx="6" className="fill-rose-500/15 stroke-rose-600 dark:stroke-rose-400" strokeWidth="2" />
        <text x="410" y="55" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[11px] font-semibold">
          {txt('SDS1: قضبان إيقاف ميكانيكية', 'SDS1: Gravity Shutoff Rods')}
        </text>
        <text x="410" y="70" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px]">
          {txt('إسقاط بالجاذبية (~1–2 ثانية)', 'Drop time ~1–2 s')}
        </text>
        {[355, 385, 435, 465].map((x) => (
          <line key={x} x1={x} y1="81" x2={x} y2="175" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="4" />
        ))}
        {/* SDS2 side injection */}
        <rect x="40" y="170" width="180" height="90" rx="6" className="fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
        <text x="130" y="200" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-semibold">
          {txt('SDS2: حقن سائل ماص', 'SDS2: Liquid Poison Injection')}
        </text>
        <text x="130" y="218" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px]">
          {txt('نترات الغادولينيوم + هيليوم', 'Gadolinium Nitrate + Helium')}
        </text>
        <text x="130" y="236" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">
          {txt('مستقل تماماً عن SDS1', 'Fully diverse from SDS1')}
        </text>
        <line x1="220" y1="215" x2="290" y2="215" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="5" />
        <line x1="220" y1="215" x2="290" y2="215" stroke="#fef3c7" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        {/* Dual control computers & 2-out-of-3 logic */}
        <rect x="600" y="110" width="180" height="72" rx="6" className="fill-slate-100 dark:fill-slate-800 stroke-slate-500" strokeWidth="1.8" />
        <text x="690" y="138" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
          {txt('حواسيب التحكم المزدوجة (DCC)', 'Dual Control Computers')}
        </text>
        <text x="690" y="158" textAnchor="middle" className="fill-slate-500 dark:text-slate-400 text-[10px]">
          {txt('حجرات التحكم النطاقي (14)', '14 Liquid Zone Controllers')}
        </text>
        <rect x="600" y="220" width="180" height="72" rx="6" className="fill-emerald-500/10 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
        <text x="690" y="248" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-semibold">
          {txt('منطق التصويت 2 من 3', '2-out-of-3 Safety Voting')}
        </text>
        <text x="690" y="268" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[10px]">
          {txt('منفصل مادياً عن التحكم', 'Isolated from normal control')}
        </text>
        <line x1="530" y1="150" x2="600" y2="150" className="stroke-slate-500" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="530" y1="255" x2="600" y2="255" className="stroke-emerald-600" strokeWidth="2" strokeDasharray="4 4" />
        <text x="410" y="346" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
          {txt('فصل فيزيائي وكهربائي صارم بين أنظمة التحكم التشغيلية وأنظمة الحماية النووية', 'Strict physical & electrical separation between operational control and shutdown logic')}
        </text>
      </svg>
    );
  }

  if (id === 'pht') {
    return (
      <svg viewBox="0 0 820 390" className="w-full h-auto" role="img" aria-label={txt('منظومة نقل الحرارة الأولية بشكل رقم 8', 'Figure-of-eight primary heat transport loop')}>
        {/* Title note */}
        <text x="410" y="26" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-semibold">
          {txt('دورة نقل الحرارة الأولية (D₂O) بتكوين رقم 8 ثنائي المرور', 'Primary Heat Transport (D₂O) — Figure-of-Eight Bidirectional Passes')}
        </text>
        {/* Left Steam Generator */}
        <rect x="115" y="55" width="90" height="115" rx="12" className="fill-slate-100 dark:fill-slate-800 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="2.5" />
        <text x="160" y="108" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">{txt('مولد بخار 1', 'Steam Gen 1')}</text>
        <text x="160" y="124" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[9px]">H₂O → {txt('بخار', 'Steam')}</text>
        {/* Right Steam Generator */}
        <rect x="615" y="55" width="90" height="115" rx="12" className="fill-slate-100 dark:fill-slate-800 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="2.5" />
        <text x="660" y="108" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">{txt('مولد بخار 2', 'Steam Gen 2')}</text>
        <text x="660" y="124" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[9px]">H₂O → {txt('بخار', 'Steam')}</text>
        {/* Pressurizer connected at top */}
        <rect x="368" y="48" width="84" height="58" rx="10" className="fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
        <text x="410" y="75" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-semibold">{txt('الضاغط', 'Pressurizer')}</text>
        <text x="410" y="90" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9px]">~10 MPa</text>
        <line x1="410" y1="106" x2="410" y2="148" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" strokeDasharray="4 4" />
        {/* Core vessel in center */}
        <rect x="315" y="210" width="190" height="120" rx="12" className="fill-sky-500/15 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.5" />
        <text x="410" y="232" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-semibold">{txt('قلب المفاعل (قنوات متعاكسة)', 'Reactor Core (Bidirectional)')}</text>
        {/* Pass 1 (upper) L -> R */}
        <line x1="305" y1="258" x2="515" y2="258" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="5" />
        <line x1="305" y1="258" x2="515" y2="258" stroke="#fef3c7" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        {/* Pass 2 (lower) R -> L */}
        <line x1="515" y1="298" x2="305" y2="298" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="5" />
        <line x1="515" y1="298" x2="305" y2="298" stroke="#ffedd5" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        {/* Hot header left -> SG1 -> Pump -> Core lower */}
        <path d="M 515 258 L 575 258 L 575 148 L 615 148" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" />
        <path d="M 515 258 L 575 258 L 575 148 L 615 148" fill="none" stroke="#fef3c7" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        <path d="M 705 148 L 748 148 L 748 298 L 515 298" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="6" />
        <path d="M 705 148 L 748 148 L 748 298 L 515 298" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={slowCls} />
        {/* Left return loop */}
        <path d="M 305 298 L 245 298 L 245 148 L 205 148" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" />
        <path d="M 305 298 L 245 298 L 245 148 L 205 148" fill="none" stroke="#fef3c7" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        <path d="M 115 148 L 72 148 L 72 258 L 305 258" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="6" />
        <path d="M 115 148 L 72 148 L 72 258 L 305 258" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={slowCls} />
        {/* Balance line from pressurizer to hot header */}
        <line x1="245" y1="148" x2="575" y2="148" className="stroke-amber-500/60" strokeWidth="2" strokeDasharray="5 5" />
        {/* Pumps */}
        <circle cx="72" cy="215" r="18" className="fill-white dark:fill-slate-900 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.2" />
        <text x="72" y="219" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">P1</text>
        <circle cx="748" cy="215" r="18" className="fill-white dark:fill-slate-900 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.2" />
        <text x="748" y="219" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">P2</text>
        {/* Header labels */}
        <text x="160" y="346" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-medium">
          {txt('دخول بارد ~266°م (RIH)', 'Cold Inlet Header ~266°C')}
        </text>
        <text x="660" y="346" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-medium">
          {txt('خروج ساخن ~310°م (ROH)', 'Hot Outlet Header ~310°C')}
        </text>
        <text x="410" y="370" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          {txt('يسمح التصميم ثنائي المرور بتبريد متوازن وإمكانية إعادة التزود بالوقود أثناء التشغيل', 'Bidirectional figure-of-eight layout balances flux & enables online refueling')}
        </text>
      </svg>
    );
  }

  if (id === 'rankine') {
    return (
      <svg viewBox="0 0 820 380" className="w-full h-auto" role="img" aria-label={txt('الدورة الحرارية رانكين', 'Steam-water Rankine thermal cycle')}>
        <text x="410" y="26" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-semibold">
          {txt('الدورة الحرارية الثانوية (دورة رانكين — بخار مشبع ~260°م / 4.7 MPa)', 'Secondary Steam–Water Rankine Cycle (~260°C / 4.7 MPa Saturated Steam)')}
        </text>
        {/* Steam Generator */}
        <rect x="65" y="95" width="110" height="170" rx="12" className="fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
        <text x="120" y="175" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-semibold">{txt('مولد البخار', 'Steam Generator')}</text>
        <text x="120" y="195" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px]">4.7 MPa</text>
        {/* HP Turbine */}
        <polygon points="270,82 355,68 355,134 270,120" className="fill-sky-500/15 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
        <text x="312" y="105" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">{txt('توربين عالي الضغط', 'HP Turbine')}</text>
        {/* Moisture Separator Reheater */}
        <rect x="405" y="75" width="112" height="54" rx="8" className="fill-cyan-500/15 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="2" />
        <text x="461" y="99" textAnchor="middle" className="fill-cyan-900 dark:fill-cyan-200 text-[10px] font-semibold">{txt('فاصل الرطوبة', 'Moisture Sep.')}</text>
        <text x="461" y="114" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[9px]">{txt('وإعادة التسخين', '& Reheater')}</text>
        {/* LP Turbine */}
        <polygon points="565,68 655,54 655,148 565,134" className="fill-sky-500/20 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
        <text x="610" y="105" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">{txt('توربين منخفض الضغط', 'LP Turbine')}</text>
        {/* Generator */}
        <rect x="695" y="76" width="90" height="50" rx="8" className="fill-emerald-500/15 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
        <text x="740" y="105" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10px] font-semibold">{txt('مولد كهربائي', 'Generator')}</text>
        {/* Condenser */}
        <rect x="520" y="232" width="180" height="72" rx="10" className="fill-teal-500/15 stroke-teal-700 dark:stroke-teal-400" strokeWidth="2.5" />
        <text x="610" y="264" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[11px] font-semibold">{txt('المكثف (Condenser)', 'Condenser')}</text>
        <text x="610" y="283" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[9px]">{txt('طرد الحرارة إلى مياه التبريد', 'Heat rejection sink')}</text>
        {/* Condensate / Feedwater Pump & Heater */}
        <circle cx="405" cy="268" r="22" className="fill-white dark:fill-slate-900 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
        <text x="405" y="272" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">FP</text>
        <text x="405" y="308" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">{txt('مضخة التغذية', 'Feed Pump')}</text>
        <rect x="240" y="242" width="108" height="52" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-500" strokeWidth="1.8" />
        <text x="294" y="272" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">{txt('مسخنات مياه التغذية', 'Feed Heaters')}</text>
        {/* Connecting steam lines */}
        <path d="M 120 95 L 120 101 L 270 101" fill="none" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="6" />
        <path d="M 120 95 L 120 101 L 270 101" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        <line x1="355" y1="101" x2="405" y2="101" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="5" />
        <line x1="517" y1="101" x2="565" y2="101" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="5" />
        <line x1="655" y1="101" x2="695" y2="101" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="5" />
        {/* Exhaust to condenser */}
        <line x1="610" y1="142" x2="610" y2="232" className="stroke-cyan-500 dark:stroke-cyan-400" strokeWidth="6" />
        <line x1="610" y1="142" x2="610" y2="232" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
        {/* Return feedwater line */}
        <path d="M 520 268 L 427 268" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="5" />
        <path d="M 383 268 L 348 268" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="5" />
        <path d="M 240 268 L 120 268 L 120 265" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="5" />
        <path d="M 520 268 L 120 268" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="6 6" className={slowCls} />
        <text x="410" y="352" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
          {txt('كفاءة كهربائية صافية نموذجية لمفاعلات الماء الثقيل: ~30–31% بسبب طبيعة البخار المشبع', 'Typical net electrical efficiency for HWR saturated-steam Rankine cycle: ~30–31%')}
        </text>
      </svg>
    );
  }

  if (id === 'energy-flow') {
    const stages = [
      { x: 35, title: txt('1. الانشطار النووي', '1. Nuclear Fission'), sub: 'UO₂ · ~200 MeV', val: '100% Th', color: 'stroke-amber-600 fill-amber-500/10' },
      { x: 195, title: txt('2. التبريد الأولي', '2. Primary D₂O'), sub: '310°C · 10 MPa', val: '~95% Heat', color: 'stroke-orange-600 fill-orange-500/10' },
      { x: 355, title: txt('3. مولد البخار', '3. Steam Generator'), sub: 'H₂O · 260°C', val: '4.7 MPa', color: 'stroke-cyan-600 fill-cyan-500/10' },
      { x: 515, title: txt('4. التوربين البخاري', '4. Steam Turbine'), sub: txt('طاقة ميكانيكية', 'Mechanical'), val: 'Rankine', color: 'stroke-sky-600 fill-sky-500/10' },
      { x: 675, title: txt('5. المولد الكهربائي', '5. Generator'), sub: txt('كهرباء للشبكة', 'Grid Power'), val: '~30–31% Net', color: 'stroke-emerald-600 fill-emerald-500/10' },
    ];
    return (
      <svg viewBox="0 0 820 260" className="w-full h-auto" role="img" aria-label={txt('تدفق الطاقة', 'Energy conversion flow')}>
        {stages.map((st, idx) => (
          <g key={st.x}>
            <rect x={st.x} y="55" width="122" height="106" rx="8" className={`${st.color}`} strokeWidth="2" />
            <text x={st.x + 61} y="90" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
              {st.title}
            </text>
            <text x={st.x + 61} y="114" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              {st.sub}
            </text>
            <text x={st.x + 61} y="140" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[11px] font-semibold">
              {st.val}
            </text>
            {idx < stages.length - 1 && (
              <>
                <line x1={st.x + 122} y1="108" x2={st.x + 160} y2="108" className="stroke-slate-500" strokeWidth="3" />
                <line x1={st.x + 122} y1="108" x2={st.x + 160} y2="108" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" className={flowCls} />
              </>
            )}
          </g>
        ))}
        {/* Heat rejection note */}
        <path d="M 576 161 L 576 212 L 415 212 L 415 161" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" strokeDasharray="5 5" />
        <text x="495" y="232" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px]">
          {txt('المكثف ومياه التبريد (~65–69% حرارة مهدرة وفق قوانين الديناميكا الحرارية)', 'Condenser & Cooling Sink (~65–69% heat rejected per Second Law of Thermodynamics)')}
        </text>
      </svg>
    );
  }

  // Default: 'plant' general schematic
  return (
    <svg viewBox="0 0 860 400" className="w-full h-auto" role="img" aria-label={txt('المخطط العام لمحطة مفاعل الماء الثقيل', 'General HWR plant schematic')}>
      {/* Containment dome */}
      <path d="M 40 350 L 40 130 Q 250 15 460 130 L 460 350 Z" className="fill-slate-100/70 dark:fill-slate-900/70 stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" strokeDasharray="8 4" />
      <text x="250" y="68" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-semibold">
        {txt('مبنى الاحتواء النووي (Containment)', 'Reactor Containment Building')}
      </text>
      {/* Calandria & Core */}
      <rect x="95" y="195" width="145" height="105" rx="12" className="fill-sky-500/20 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.5" />
      {[215, 238, 261, 282].map((y) => (
        <line key={y} x1="88" y1={y} x2="247" y2={y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="4" />
      ))}
      <text x="167" y="183" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-semibold">
        {txt('قلب المفاعل والكالاندريا', 'Calandria & Core')}
      </text>
      {/* Primary D2O loop to Steam Generator */}
      <path d="M 240 218 L 305 218 L 305 148 L 350 148" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" />
      <path d="M 240 218 L 305 218 L 305 148 L 350 148" fill="none" stroke="#fef3c7" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
      <path d="M 350 265 L 305 265 L 305 278 L 240 278" fill="none" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="6" />
      <path d="M 350 265 L 305 265 L 305 278 L 240 278" fill="none" stroke="#ffedd5" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
      {/* Primary Pump */}
      <circle cx="290" cy="278" r="15" className="fill-white dark:fill-slate-900 stroke-orange-600" strokeWidth="2" />
      <text x="290" y="282" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">P</text>
      {/* Steam Generator */}
      <rect x="348" y="110" width="76" height="175" rx="14" className="fill-slate-200 dark:fill-slate-800 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="2.5" />
      <text x="386" y="198" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
        {txt('مولد البخار', 'Steam Gen')}
      </text>
      {/* Secondary Steam Line out to Turbine */}
      <path d="M 386 110 L 386 92 L 560 92 L 560 142" fill="none" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="5" />
      <path d="M 386 110 L 386 92 L 560 92 L 560 142" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeDasharray="6 6" className={flowCls} />
      {/* Turbine */}
      <polygon points="515,142 615,125 615,195 515,178" className="fill-slate-200 dark:fill-slate-800 stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" />
      <text x="565" y="164" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
        {txt('التوربين', 'Turbine')}
      </text>
      {/* Shaft to Generator */}
      <line x1="615" y1="160" x2="668" y2="160" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="5" />
      <rect x="668" y="132" width="110" height="56" rx="8" className="fill-emerald-500/15 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
      <text x="723" y="156" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-semibold">
        {txt('المولد الكهربائي', 'Generator')}
      </text>
      <text x="723" y="174" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px]">
        {txt('الشبكة الوطنية', 'Power Grid')}
      </text>
      {/* Condenser */}
      <rect x="515" y="252" width="110" height="62" rx="6" className="fill-sky-500/15 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
      <text x="570" y="286" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-semibold">
        {txt('المكثف', 'Condenser')}
      </text>
      <line x1="565" y1="190" x2="565" y2="252" className="stroke-cyan-600" strokeWidth="4" />
      {/* Return feedwater */}
      <path d="M 515 283 L 430 283 L 430 245 L 424 245" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="5" />
      <path d="M 515 283 L 430 283 L 430 245 L 424 245" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="6 6" className={slowCls} />
      {/* Cooling water external loop */}
      <line x1="625" y1="270" x2="770" y2="270" className="stroke-teal-600" strokeWidth="3.5" />
      <line x1="770" y1="296" x2="625" y2="296" className="stroke-teal-500" strokeWidth="3.5" />
      <text x="710" y="320" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[10px]">
        {txt('مياه التبريد الخارجية (نهر/بحيرة/بحر)', 'External Cooling Water (Lake/River/Sea)')}
      </text>
      <text x="250" y="375" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px]">
        {txt('الدائرة الأولية: ماء ثقيل D₂O (~10 MPa)', 'Primary Loop: Heavy Water D₂O (~10 MPa)')}
      </text>
      <text x="610" y="375" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px]">
        {txt('الدائرة الثانوية: ماء عادي H₂O (~4.7 MPa)', 'Secondary Loop: Light Water H₂O (~4.7 MPa)')}
      </text>
    </svg>
  );
};
