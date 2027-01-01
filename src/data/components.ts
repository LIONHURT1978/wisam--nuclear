import { ReactorComponentEntry } from '../types';

export const REACTOR_COMPONENTS: ReactorComponentEntry[] = [
  {
    id: 'core',
    code: 'C-01',
    name: { ar: 'قلب المفاعل النووي', en: 'Nuclear Reactor Core' },
    englishTechnicalName: 'Nuclear Reactor Core',
    subsystem: 'core',
    subsystemLabel: { ar: 'القلب والمهدئ', en: 'Core & Moderator' },
    location: {
      ar: 'المركز الهندسي لمبنى المفاعل داخل الدرع الإشعاعي الخرساني وخزان الكالاندريا.',
      en: 'Geometric center of the reactor vault, surrounded by biological concrete shielding and housed inside the calandria.',
    },
    primaryFunction: {
      ar: 'احتواء حزم الوقود النووي وتهيئة البيئة الفيزيائية لاستدامة التفاعل الانشطاري المتسلسل المتحكم به وتحويل الطاقة النووية إلى حرارة.',
      en: 'Houses the fuel assemblies and maintains the neutron geometry required for a controlled, self-sustaining fission chain reaction producing thermal energy.',
    },
    operatingPrinciple: {
      ar: 'تنقسم ذرات U-235 عند امتصاص نيوترونات حرارية، فتُطلق طاقة حرارية (~200 MeV لكل انشطار) ونيوترونات سريعة يُبطئها الماء الثقيل المحيط بقنوات الوقود لإدامة الدورة.',
      en: 'Thermal neutrons induce U-235 fission releasing ~200 MeV per event and fast neutrons, which are slowed in the surrounding D₂O moderator to sustain criticality.',
    },
    materials: {
      ar: 'أقراص ثاني أكسيد اليورانيوم (UO₂)، سبائك الزركونيوم (زيركالوي-4 وZr-2.5%Nb)، فولاذ مقاوم للصدأ للكالاندريا، والماء الثقيل (D₂O).',
      en: 'Natural UO₂ pellets, zirconium alloys (Zircaloy-4, Zr-2.5%Nb), stainless steel structural shell, and high-purity D₂O.',
    },
    safetySignificance: {
      ar: 'يمثل القلب المصدر الأساسي للحرارة والطاقة المشعة؛ ولذلك يخضع لمفهوم الدفاع في العمق عبر حواجز فيزيائية متعددة وأنظمة إيقاف مستقلة.',
      en: 'Concentrates nuclear fission energy and fission products; protected by multi-barrier Defense in Depth and independent shutdown systems.',
    },
    educationalFailureModes: {
      ar: [
        'عدم توازن الفيض النيوتروني الموضعي مما يسبب نقاطاً ساخنة إن لم يُضبط بنظام التحكم النطاقي.',
        'ارتفاع حرارة أغلفة الوقود في حالات فقدان المبرد الافتراضية دون تفعيل أنظمة الطوارئ.',
        'تراكم نواتج الانشطار الغازية داخل أقراص الوقود مع زيادة زمن الاحتراق.',
      ],
      en: [
        'Spatial neutron flux tilts if zonal control levels drift without correction.',
        'Fuel sheath overheating during postulated loss-of-coolant events without emergency cooling.',
        'Gradual fission-gas buildup inside fuel elements at high burnup.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'بخلاف قلب مفاعل PWR الرأسي المدمج داخل وعاء فولاذي واحد، يتميز قلب CANDU بأبعاد أكبر وأفقية وتباعد أوسع بين قنوات الوقود لتعظيم تهدئة النيوترونات.',
      en: 'Unlike compact vertical PWR cores inside a steel vessel, CANDU cores are larger, horizontal, and widely latticed to maximize neutron thermalization.',
    },
    nominalSpecs: [
      { label: { ar: 'عدد القنوات (CANDU-6)', en: 'Fuel Channels (CANDU-6)' }, value: '380' },
      { label: { ar: 'القدرة الحرارية التقريبية', en: 'Approx. Thermal Power' }, value: '~2,064 MWth' },
      { label: { ar: 'الاتجاه الهندسي', en: 'Orientation' }, value: 'Horizontal' },
    ],
    relatedComponentIds: ['calandria-vessel', 'pressure-tubes', 'moderator', 'control-rods'],
    photoId: 'candu-fuel-bundles',
    photoNote: {
      ar: 'تُظهر الصورة حزم الوقود الحقيقية المستخدمة داخل قلب مفاعلات CANDU (مصدر: AECL / Wikimedia Commons).',
      en: 'Photograph shows actual CANDU fuel bundles loaded into the horizontal reactor core (Credit: AECL / Wikimedia Commons).',
    },
    diagramType: 'core',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'pressure-tubes',
    code: 'C-02',
    name: { ar: 'أنابيب الضغط', en: 'Pressure Tubes' },
    englishTechnicalName: 'Pressure Tubes (PT)',
    subsystem: 'core',
    subsystemLabel: { ar: 'القلب والمهدئ', en: 'Core & Moderator' },
    location: {
      ar: 'يمتد كل أنبوب أفقياً داخل أنبوب كالاندريا محيط به، عابراً وعاء الكالاندريا ومثبتاً بأطراف التغذية (End Fittings).',
      en: 'Run horizontally through concentric calandria tubes spanning the calandria vessel, joined to stainless-steel end fittings.',
    },
    primaryFunction: {
      ar: 'احتواء حزم الوقود الـ 12 وحمل الماء الثقيل المبرد الساخن تحت ضغط مرتفع (~10 ميغاباسكال) بأمان.',
      en: 'Serve as the individual pressure boundary housing 12 fuel bundles and high-pressure (~10 MPa), ~310°C D₂O coolant.',
    },
    operatingPrinciple: {
      ar: 'يحل مئات أنابيب الضغط الفردية محل وعاء الضغط الفولاذي الضخم الواحد؛ مما يجعل الفحص والاستبدال الانتقائي ممكناً خلال إعادة التأهيل.',
      en: 'Replaces a single massive pressure vessel with modular pressure boundaries that can be individually inspected and replaced during refurbishment.',
    },
    materials: {
      ar: 'سبيكة زركونيوم-نيوبيوم المشغولة على البارد (Cold-Worked Zr-2.5%Nb) لمقاومة الضغط وامتصاص النيوترونات المنخفض.',
      en: 'Cold-worked Zirconium–2.5% Niobium (Zr-2.5%Nb) alloy combining high tensile strength with low neutron absorption.',
    },
    safetySignificance: {
      ar: 'تخضع لمعيار "التسرب قبل الكسر" (Leak-Before-Break) وفحوصات دورية بالموجات فوق الصوتية تشرف عليها الهيئات الرقابية مثل CNSC.',
      en: 'Engineered to Leak-Before-Break (LBB) criteria with mandatory periodic ultrasonic inspections mandated by regulators like CNSC.',
    },
    educationalFailureModes: {
      ar: [
        'الاستطالة المحورية والزحف الإشعاعي (Creep & Growth) نتيجة الفيض النيوتروني العالي.',
        'امتصاص الديوتيريوم بمرور الزمن مما قد يؤدي إلى ظاهرة التقصف الهيدريدي (DHC) إن لم تُراقب.',
        'احتمال تلامس أنبوب الضغط الساخن مع أنبوب الكالاندريا البارد إذا انزاحت حلقات الفصل (Garter Springs).',
      ],
      en: [
        'Irradiation-induced axial elongation and diametral creep over multi-decade exposure.',
        'Deuterium uptake potentially enabling delayed hydride cracking (DHC) if flaws go undetected.',
        'Contact between hot pressure tube and cool calandria tube if garter spring spacers shift.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'لا توجد أنابيب ضغط في مفاعلات PWR أو BWR أو أتوتشا؛ ففي تلك المفاعلات يحل وعاء الضغط الفولاذي الواحد محلها بالكامل.',
      en: 'Absent in PWRs, BWRs, and Atucha PV-PHWRs, which rely on a single thick-walled steel reactor pressure vessel instead.',
    },
    nominalSpecs: [
      { label: { ar: 'القطر الداخلي', en: 'Inner Diameter' }, value: '~103.4 mm' },
      { label: { ar: 'سماكة الجدار', en: 'Wall Thickness' }, value: '~4.2 mm' },
      { label: { ar: 'الطول التقريبي', en: 'Length' }, value: '~6.0 m' },
    ],
    relatedComponentIds: ['calandria-tubes', 'coolant', 'core'],
    photoId: 'embalse-pressure-tubes',
    photoNote: {
      ar: 'صورة تاريخية حقيقية لمبنى المفاعل وهيكل قنوات الضغط الأفقية في محطة إمبالسي (CANDU-6).',
      en: 'Historic real photograph of the Embalse CANDU-6 reactor vault and horizontal pressure-channel structure.',
    },
    diagramType: 'channel',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'calandria-tubes',
    code: 'C-03',
    name: { ar: 'أنابيب الكالاندريا (أنابيب الفصل)', en: 'Calandria Tubes' },
    englishTechnicalName: 'Calandria Tubes (CT)',
    subsystem: 'core',
    subsystemLabel: { ar: 'القلب والمهدئ', en: 'Core & Moderator' },
    location: {
      ar: 'تحيط بكل أنبوب ضغط بشكل متحد المركز داخل خزان الكالاندريا المملوء بالمهدئ البارد.',
      en: 'Surround each pressure tube concentrically inside the moderator-filled calandria vessel.',
    },
    primaryFunction: {
      ar: 'عزل أنبوب الضغط الساخن (~300°م) عن الماء الثقيل المهدئ البارد (~70°م) عبر فجوة غازية عازلة (~5.5–6 ملم).',
      en: 'Create an insulating gas-filled annulus (~5.5–6 mm) thermally isolating the hot pressure tube from the cool D₂O moderator.',
    },
    operatingPrinciple: {
      ar: 'يُمرَّر غاز خامل (مثل CO₂ أو N₂) داخل الفجوة الحلقية لمنع فقدان الحرارة للمهدئ ولكشف أي تسرب رطوبة فوري عبر نظام كشف تسرب الحلقة الغازية.',
      en: 'Circulating dry annulus gas (CO₂/N₂) minimizes parasitic heat loss to the moderator and acts as an early leak-detection monitor.',
    },
    materials: {
      ar: 'سبيكة زيركالوي-2 (Zircaloy-2) أو زيركالوي-4 ذات الامتصاص النيوتروني المنخفض جداً.',
      en: 'Zircaloy-2 or Zircaloy-4 thin-walled zirconium tubing.',
    },
    safetySignificance: {
      ar: 'تشكل حاجزاً هيكلياً ثانوياً حول أنبوب الضغط؛ وفي السيناريوهات النادرة لفقدان التبريد تسمح بنقل جزء من حرارة الوقود المتبقية سلبياً إلى المهدئ المحيط.',
      en: 'Provide a secondary containment boundary around pressure tubes and allow passive radiative heat transfer to the cool moderator during severe accidents.',
    },
    educationalFailureModes: {
      ar: [
        'انخفاض الكفاءة العازلة إذا تسرب سائل أو رطوبة إلى الفجوة الحلقية.',
        'ظهور بقع حرارية أو انتفاخات موضعية في ظروف الحوادث القصوى الافتراضية.',
      ],
      en: [
        'Loss of thermal insulation if moisture enters the annulus gas gap.',
        'Localized thermal strain during postulated severe overheating transients.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'ميزة فريدة لمفاعلات أنابيب الضغط (CANDU/PHWR) لضمان الفصل الحراري بين المبرد والمهدئ، ولا توجد في مفاعلات الماء الخفيف.',
      en: 'Unique to pressure-tube HWRs (CANDU/PHWR); unnecessary in PWR/BWR where coolant and moderator are the same fluid.',
    },
    nominalSpecs: [
      { label: { ar: 'القطر الداخلي', en: 'Inner Diameter' }, value: '~129 mm' },
      { label: { ar: 'الفجوة الغازية الحلقية', en: 'Annulus Gap' }, value: '~5.5–6 mm' },
    ],
    relatedComponentIds: ['pressure-tubes', 'calandria-vessel', 'moderator'],
    photoId: 'atucha-vessel-mount',
    photoNote: {
      ar: 'صورة حقيقية لتجميع أنابيب العزل والقنوات الداخلية في قاعة مفاعل أتوتشا 2.',
      en: 'Real photograph showing internal tube and channel assembly work inside Atucha II.',
    },
    diagramType: 'channel',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'calandria-vessel',
    code: 'C-04',
    name: { ar: 'وعاء الكالاندريا (وعاء المهدئ)', en: 'Calandria Vessel' },
    englishTechnicalName: 'Calandria Vessel',
    subsystem: 'core',
    subsystemLabel: { ar: 'القلب والمهدئ', en: 'Core & Moderator' },
    location: {
      ar: 'يقع أفقياً داخل خزان الدرع المائي (Shield Tank) الذي يوفر التبريد والحماية الإشعاعية الخارجية.',
      en: 'Suspended horizontally inside the water-filled steel Shield Tank / vault.',
    },
    primaryFunction: {
      ar: 'احتواء مخزون الماء الثقيل المهدئ (~200–300 طن) عند ضغط قريب من الجوي ودرجة حرارة منخفضة ودعم قنوات الوقود وقضبان التحكم العمودية.',
      en: 'Holds the large low-pressure D₂O moderator inventory (~200–300 tonnes) and anchors the horizontal fuel channels and vertical reactivity devices.',
    },
    operatingPrinciple: {
      ar: 'بخلاف أوعية PWR السميكة التي تتحمل 15.5 ميغاباسكال، لا يتحمل الكالاندريا سوى ضغط منخفض جداً، فتكون جدرانه رقيقة نسبياً من الفولاذ المقاوم للصدأ.',
      en: 'Because high coolant pressure is confined inside pressure tubes, the calandria operates near atmospheric pressure with thin stainless-steel walls.',
    },
    materials: {
      ar: 'فولاذ مقاوم للصدأ أُوستنيتي منخفض الكربون (عادة 304L) مقاوم للتآكل والإشعاع.',
      en: 'Austenitic low-carbon stainless steel (typically 304L) for corrosion and radiation durability.',
    },
    safetySignificance: {
      ar: 'يضمن الكالاندريا بقاء كتلة كبيرة من الماء الثقيل البارد حول القلب كمشتت حراري سلبي هائل (Ultimate Core Heat Sink) عند تعذر التبريد العادي.',
      en: 'Retains a massive pool of cool moderator water serving as a built-in passive backup heat sink surrounding every fuel channel.',
    },
    educationalFailureModes: {
      ar: [
        'التآكل أو التسربات الدقيقة عند فوهات الأنابيب أو فتحات الأجهزة العمودية.',
        'ارتفاع الضغط العارض إذا فُرضت طاقة مفاجئة من دون فتح أقراص الإنفجار/تخفيف الضغط المخصصة.',
      ],
      en: [
        'Trace seepage at rolled joints or vertical penetration nozzles over decades.',
        'Over-pressurization if an energetic channel fault occurs without relief rupture discs.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'أوسع بكثير من وعاء الضغط في مفاعل PWR (~7.6 م قطر تقريباً)، لكنه أخف سماكة جذرياً لأنه يعمل عند ضغط منخفض.',
      en: 'Physically much larger in diameter (~7.6 m) than a PWR steel vessel, yet far thinner because it does not hold primary system pressure.',
    },
    nominalSpecs: [
      { label: { ar: 'القطر التقريبي', en: 'Outer Diameter' }, value: '~7.6 m' },
      { label: { ar: 'ضغط التشغيل', en: 'Operating Pressure' }, value: 'Near atmospheric' },
      { label: { ar: 'حرارة المهدئ', en: 'Moderator Temp.' }, value: '~70°C' },
    ],
    relatedComponentIds: ['moderator', 'calandria-tubes', 'core', 'control-rods'],
    photoId: 'calandria-vessel',
    photoNote: {
      ar: 'صورة فوتوغرافية نادرة وحقيقية لوعاء الكالاندريا الفولاذي في مفاعل إمبالسي (CANDU-6).',
      en: 'Rare real photograph of the actual horizontal stainless-steel CANDU-6 calandria vessel at Embalse.',
    },
    diagramType: 'core',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'moderator',
    code: 'C-05',
    name: { ar: 'المهدئ النووي (الماء الثقيل)', en: 'Heavy Water Moderator' },
    englishTechnicalName: 'Heavy Water Moderator (D₂O)',
    subsystem: 'core',
    subsystemLabel: { ar: 'القلب والمهدئ', en: 'Core & Moderator' },
    location: {
      ar: 'يملأ كامل الحجم الداخلي لوعاء الكالاندريا ويدور في حلقة تبريد وتنقية منفصلة منخفضة الضغط.',
      en: 'Fills the calandria vessel and circulates through an independent low-pressure cooling and purification circuit.',
    },
    primaryFunction: {
      ar: 'إبطاء النيوترونات السريعة الناتجة عن الانشطار (~2 MeV) إلى نيوترونات حرارية (~0.025 eV) بكفاءة عالية وأقل امتصاص ممكن.',
      en: 'Slows fast fission neutrons (~2 MeV) down to thermal energies (~0.025 eV) with minimal parasitic absorption.',
    },
    operatingPrinciple: {
      ar: 'تحل ذرة الديوتيريوم (بروتون + نيوترون) محل الهيدروجين العادي، ما يخفض مقطع امتصاص النيوترونات بنحو 600 مرة مقارنة بالماء العادي، فيمكن استخدام اليورانيوم الطبيعي.',
      en: 'Replacing protium (¹H) with deuterium (²H) cuts neutron absorption cross-section roughly 600-fold relative to H₂O, enabling natural uranium criticality.',
    },
    materials: {
      ar: 'أكسيد الديوتيريوم (D₂O) بنقاء نظائري يتجاوز 99.75% بالكتلة.',
      en: 'Isotopically pure deuterium oxide (D₂O), typically ≥99.75% atomic purity.',
    },
    safetySignificance: {
      ar: 'يمتص نحو 4–5% من إجمالي طاقة القلب (إشعاعات غاما والنيوترونات)، كما يحتوي نظام حقن السم النيوتروني (SDS2) ويُعد خط دفاع حراري سلبي.',
      en: 'Removes ~4–5% of core heat, receives liquid poison injection (SDS2), and provides a large low-temperature backup heat sink.',
    },
    educationalFailureModes: {
      ar: [
        'انخفاض النقاء النظائري بسبب اختلاط الماء العادي (التدهور النظائري)، ما يُضعف التفاعلية.',
        'تولد غاز الديوتيريوم والأكسجين بالتحلل الإشعاعي للماء (Radiolysis) مما يستوجب وحدات إعادة اتحاد.',
        'تكون التريتيوم (³H) نتيجة امتصاص الديوتيريوم للنيوترونات ببطء.',
      ],
      en: [
        'Isotopic downgrading via light-water ingress, degrading core neutron economy.',
        'Radiolytic decomposition producing D₂/O₂ gases managed by catalytic recombiners.',
        'Slow tritium (³H) buildup requiring specialized containment and detritiation monitoring.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'يتميز بقدرته الفريدة على تشغيل اليورانيوم الطبيعي بخلاف الماء العادي في PWR/BWR (الذي يحتاج تخصيب 3–5%) وبحجمه الأصغر نسبياً من مهدئات الغرافيت.',
      en: 'Outperforms light water in neutron economy (no enrichment required) and is far more compact than graphite moderation.',
    },
    nominalSpecs: [
      { label: { ar: 'النقاء النظائري', en: 'Isotopic Purity' }, value: '≥99.75%' },
      { label: { ar: 'درجة حرارة الخروج', en: 'Outlet Temp.' }, value: '~70°C' },
    ],
    relatedComponentIds: ['calandria-vessel', 'heat-exchanger', 'coolant'],
    photoId: 'heavy-water-d2o',
    photoNote: {
      ar: 'عينة مخبرية موثقة من أكسيد الديوتيريوم (الماء الثقيل D₂O) المستخدم كمهدئ للنيوترونات.',
      en: 'Authenticated laboratory vial of deuterium oxide (heavy water, D₂O) used as neutron moderator.',
    },
    diagramType: 'moderator',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'coolant',
    code: 'C-06',
    name: { ar: 'سائل التبريد الأولي (D₂O)', en: 'Primary Coolant (D₂O)' },
    englishTechnicalName: 'Primary Heat Transport Coolant',
    subsystem: 'primary',
    subsystemLabel: { ar: 'منظومة نقل الحرارة الأولية', en: 'Primary Heat Transport' },
    location: {
      ar: 'يدور داخل الحلقة المغلقة عالية الضغط المكونة من أنابيب الضغط، والمجمعات (Headers)، والمضخات، وأنابيب مولدات البخار.',
      en: 'Flows inside the closed high-pressure loop connecting pressure tubes, reactor headers, main pumps, and steam generator U-tubes.',
    },
    primaryFunction: {
      ar: 'نقل ~95% من الحرارة المتولدة في حزم الوقود إلى مولدات البخار دون السماح بارتفاع درجة حرارة الوقود أو أغلفته عن الحدود الآمنة.',
      en: 'Extracts ~95% of fission heat from fuel bundles and transfers it to the steam generators to produce turbine steam.',
    },
    operatingPrinciple: {
      ar: 'يحافظ مُنظّم الضغط (Pressurizer) على ضغط يقارب 10 ميغاباسكال لإبقاء الماء الثقيل سائلاً في معظم القنوات مع تدفق متعاكس الاتجاه في القنوات المتجاورة.',
      en: 'A pressurizer holds loop pressure near ~10 MPa so D₂O flows in bidirectional paths through adjacent channels without bulk boiling.',
    },
    materials: {
      ar: 'ماء ثقيل (D₂O) عالي النقاء مضبوط الكيمياء (درجة حموضة قلوية خفيفة لتقليل التآكل).',
      en: 'High-purity chemistry-controlled heavy water (D₂O) with controlled alkalinity to suppress corrosion.',
    },
    safetySignificance: {
      ar: 'استمرارية التدفق والضغط شرط أساسي لإزالة الحرارة النووية والحرارة المتبقية بعد الإيقاف.',
      en: 'Continuous coolant circulation and inventory integrity are vital for fuel cooling during operation and post-shutdown decay heat removal.',
    },
    educationalFailureModes: {
      ar: [
        'فقدان سائل التبريد (LOCA) في حالة تمزق افتراضي لأنبوب ضغط أو مجمع.',
        'انخفاض معدل التدفق عند توقف مفاجئ لمضخات التبريد الرئيسية (LOF).',
        'غليان غير متوقع أو تراكم غازات غير متكثفة تعيق انتقال الحرارة.',
      ],
      en: [
        'Loss of coolant accident (LOCA) from a postulated piping or channel breach.',
        'Loss of flow (LOF) if main heat transport pumps trip.',
        'Unexpected voiding or non-condensable gas pockets reducing heat transfer.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'في PWR وBWR يعمل الماء العادي (H₂O) كمبرد ومهدئ معاً في حجم واحد، بينما في CANDU يكون المبرد D₂O مفصولاً تماماً عن مهدئ D₂O.',
      en: 'Unlike PWR/BWR where one H₂O fluid serves both roles, CANDU decouples the hot high-pressure D₂O coolant from the cool D₂O moderator.',
    },
    nominalSpecs: [
      { label: { ar: 'ضغط المجمع الخارج', en: 'Outlet Header Pressure' }, value: '~9.9–10.0 MPa' },
      { label: { ar: 'حرارة الدخول / الخروج', en: 'Inlet / Outlet Temp.' }, value: '~266°C / ~310°C' },
    ],
    relatedComponentIds: ['pressure-tubes', 'steam-generators', 'pumps'],
    photoId: 'nrx-coolant-unit',
    photoNote: {
      ar: 'صورة تاريخية من مختبرات تشوك ريفر (AECL) لأنابيب ودوائر التشغيل في مفاعل الماء الثقيل NRX.',
      en: 'Archival AECL photograph showing loop and coolant handling systems on Canada’s heavy-water NRX reactor.',
    },
    diagramType: 'pht',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'steam-generators',
    code: 'C-07',
    name: { ar: 'مولدات البخار', en: 'Steam Generators' },
    englishTechnicalName: 'U-Tube Steam Generators (SG)',
    subsystem: 'primary',
    subsystemLabel: { ar: 'منظومة نقل الحرارة الأولية', en: 'Primary Heat Transport' },
    location: {
      ar: 'ترتفع رأسياً فوق مستوى قلب المفاعل داخل مبنى الاحتواء (عادة 4 مولدات بخار في CANDU-6).',
      en: 'Positioned vertically above core elevation inside the containment building (typically 4 units in CANDU-6).',
    },
    primaryFunction: {
      ar: 'تحويل حرارة الماء الثقيل الأولي إلى بخار ماء عادي جاف ومشبع في الدائرة الثانوية لتدوير التوربينات.',
      en: 'Boil ordinary secondary water (H₂O) into dry saturated steam using heat from the pressurized primary D₂O loop.',
    },
    operatingPrinciple: {
      ar: 'يمر D₂O الساخن داخل آلاف الأنابيب الرقيقة على شكل حرف U بينما يحيط بها ماء H₂O عند ضغط أقل (~4.7 ميغاباسكال) فيغلي وينفصل البخار عبر فواصل الرطوبة.',
      en: 'Hot primary D₂O circulates inside thin inverted U-tubes, transferring heat across the tube wall to boil lower-pressure (~4.7 MPa) secondary light water.',
    },
    materials: {
      ar: 'غلاف خارجي من فولاذ الكربون/السبائك، وأنابيب داخلية مقاومة للتآكل من سبائك النيكل (مثل Incoloy 800 أو Inconel 600/690).',
      en: 'Low-alloy carbon steel shell housing thousands of corrosion-resistant Alloy 800 (Incoloy) or Alloy 690 U-tubes.',
    },
    safetySignificance: {
      ar: 'تمثل الحاجز الفيزيائي الرئيسي الذي يمنع انتقال أي تلوث إشعاعي أو ماء ثقيل من الدائرة الأولية إلى قاعة التوربينات، كما تتيح التبريد الطبيعي (Thermosyphoning) عند انقطاع المضخات.',
      en: 'Serve as a critical fission-product boundary isolating primary D₂O from turbines and enable passive natural-circulation cooling if pumps stop.',
    },
    educationalFailureModes: {
      ar: [
        'التشقق الإجهادي التآكلي (SCC) أو التآكل الدقيق في أنابيب U الرقيقة.',
        'تسرب ماء ثقيل أولي إلى الجانب الثانوي العادي (SGTR).',
        'الترسبات والاتساخ السطحي (Fouling) مما يقلل كفاءة التبادل الحراري.',
      ],
      en: [
        'Stress-corrosion cracking (SCC) or pitting along thin U-tube walls.',
        'Steam generator tube rupture (SGTR) causing primary-to-secondary leakage.',
        'Secondary-side sludge buildup or fouling degrading heat transfer efficiency.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'تشبه مولدات بخار PWR كثيراً من حيث المبدأ، لكنها غير موجودة في BWR (حيث يُغلى البخار مباشرة داخل قلب المفاعل).',
      en: 'Very similar in design to PWR steam generators, whereas BWRs omit steam generators completely by boiling steam directly in the core.',
    },
    nominalSpecs: [
      { label: { ar: 'ضغط البخار الثانوي', en: 'Secondary Steam Pressure' }, value: '~4.7 MPa' },
      { label: { ar: 'حرارة البخار المشبع', en: 'Steam Temp.' }, value: '~260°C' },
    ],
    relatedComponentIds: ['coolant', 'pumps', 'heat-exchanger'],
    photoId: 'nuclear-steam-generator',
    photoNote: {
      ar: 'صورة رسمية من هيئة الرقابة النووية الأمريكية (US NRC) لمولد بخار نووي عمودي حقيقي.',
      en: 'Official US NRC photograph of a real vertical recirculating nuclear steam generator.',
    },
    diagramType: 'sg',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'pumps',
    code: 'C-08',
    name: { ar: 'مضخات التبريد الرئيسية', en: 'Primary Coolant Pumps' },
    englishTechnicalName: 'Primary Heat Transport (PHT) Pumps',
    subsystem: 'primary',
    subsystemLabel: { ar: 'منظومة نقل الحرارة الأولية', en: 'Primary Heat Transport' },
    location: {
      ar: 'متصلة أسفل مولدات البخار داخل مبنى الاحتواء ضمن حلقة نقل الحرارة الأولية (4 مضخات رئيسية في CANDU-6).',
      en: 'Located beneath the steam generators inside containment, driving flow across each figure-of-eight primary loop quadrant.',
    },
    primaryFunction: {
      ar: 'ضخ وتدوير الماء الثقيل عالي الضغط باستمرار عبر قنوات الوقود ومولدات البخار لضمان إزالة الحرارة بمعدلات عالية.',
      en: 'Provide forced head and high volumetric circulation of primary D₂O coolant through reactor channels and steam generators.',
    },
    operatingPrinciple: {
      ar: 'مضخات طرد مركزي رأسية ذات مرحلة واحدة مزودة بعجلة موازنة ثقيلة (Flywheel) لإطالة زمن القصور الذاتي وتأمين تدفق تدريجي عند انقطاع الكهرباء.',
      en: 'Single-stage vertical centrifugal pumps fitted with massive flywheels that provide coast-down inertia during sudden power loss.',
    },
    materials: {
      ar: 'غلاف ومراوح من الفولاذ المقاوم للصدأ المصبوب والمطروق مع سدادات ميكانيكية فائقة الإحكام.',
      en: 'Cast/forged stainless steel casing and impellers with precision multi-stage mechanical shaft seals.',
    },
    safetySignificance: {
      ar: 'تحمي الوقود أثناء الانقطاعات اللحظية بفضل القصور الذاتي لعجلة الموازنة، كما تمنع موانع التسرب المتعددة تسرب الماء الثقيل الثمين أو التريتيوم.',
      en: 'Flywheel inertia bridges the critical seconds after pump trip until decay heat stabilizes or natural circulation establishes.',
    },
    educationalFailureModes: {
      ar: [
        'تدهور موانع التسرب الميكانيكية (Seal Leakage) مما يؤدي لتسرب ماء ثقيل.',
        'انقطاع التغذية الكهربائية للمحرك الكهربائي (Loss of Off-site Power).',
        'حدوث التكهف (Cavitation) عند انخفاض ضغط السحب بشكل غير طبيعي.',
      ],
      en: [
        'Shaft seal wear resulting in controlled primary D₂O leakage to recovery tanks.',
        'Motor trip during loss of electric power (mitigated by flywheel coast-down).',
        'Cavitation if net positive suction head (NPSH) drops excessively.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'مماثلة وظيفياً لمضخات تبريد المفاعل (RCPs) في PWR، مع أهمية مضاعفة لأنظمة إحكام التسرب بسبب ارتفاع قيمة D₂O ووجود التريتيوم.',
      en: 'Functionally equivalent to PWR reactor coolant pumps (RCPs), with even stricter shaft-seal leakage capture for expensive tritiated D₂O.',
    },
    nominalSpecs: [
      { label: { ar: 'العدد في CANDU-6', en: 'Count (CANDU-6)' }, value: '4 pumps' },
      { label: { ar: 'التصميم', en: 'Type' }, value: 'Vertical Centrifugal' },
    ],
    relatedComponentIds: ['coolant', 'steam-generators'],
    photoId: 'main-circulation-pump',
    photoNote: {
      ar: 'غلاف مضخة تبريد رئيسية مصبوب من الفولاذ المقاوم للصدأ لمحطة طاقة نووية.',
      en: 'Cast austenitic stainless-steel casing of a real nuclear reactor main circulation pump.',
    },
    diagramType: 'pht',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'heat-exchanger',
    code: 'C-09',
    name: { ar: 'المبادل الحراري (للمهدئ والأنظمة المساعدة)', en: 'Heat Exchanger' },
    englishTechnicalName: 'Moderator & Auxiliary Heat Exchangers',
    subsystem: 'secondary',
    subsystemLabel: { ar: 'الدائرة الثانوية والتبريد', en: 'Secondary & Cooling' },
    location: {
      ar: 'ضمن دائرة تبريد المهدئ منخفضة الضغط وكذلك أنظمة الدرع المائي وتبريد المعدات المساعدة.',
      en: 'Installed in the low-pressure moderator cooling circuit, shield tank cooling, and auxiliary service water loops.',
    },
    primaryFunction: {
      ar: 'إزالة الحرارة الممتصة داخل الماء الثقيل المهدئ (~4–5% من طاقة المفاعل) ونقلها إلى مياه التبريد المعاد تدويرها (Recirculated Cooling Water).',
      en: 'Rejects ~4–5% of total thermal power deposited in the cool D₂O moderator to the recirculated service water loop.',
    },
    operatingPrinciple: {
      ar: 'تبادل حراري من نوع الغلاف والأنابيب (Shell-and-Tube) دون تلامس مادي بين السائلين؛ حيث يبقى المهدئ داخل الأنابيب بينما تتدفق مياه الخدمة خارجها.',
      en: 'Shell-and-tube indirect thermal transfer isolating D₂O inside tubes from ordinary cooling water on the shell side.',
    },
    materials: {
      ar: 'أنابيب من سبائك مقاومة للتآكل مثل التيتانيوم أو سبائك النيكل/الفولاذ المقاوم للصدأ، وأغلفة من فولاذ الكربون أو الفولاذ المقاوم للصدأ.',
      en: 'Titanium, stainless steel, or nickel-alloy tubes inside carbon or stainless steel shells.',
    },
    safetySignificance: {
      ar: 'الحفاظ على برودة المهدئ عند ~70°م شرط جوهري لبقائه مشتتاً حرارياً سليماً متاحاً عند حالات الطوارئ القصوى.',
      en: 'Keeps the moderator subcooled (~70°C) so it remains a reliable passive heat sink during abnormal transients.',
    },
    educationalFailureModes: {
      ar: [
        'تلوث أو انسداد جزئي للأنابيب بسبب الرواسب المعدنية أو النمو الحيوي في مياه الخدمة.',
        'تسرب عبر الأنابيب يؤدي إلى اختلاط الماء العادي بالماء الثقيل وتدهور نقائه النظائري.',
      ],
      en: [
        'Biofouling or mineral scaling on the ordinary service-water side reducing capacity.',
        'Tube pinholes allowing light-water ingress (downgrading D₂O isotopic purity).',
      ],
    },
    comparisonOtherReactors: {
      ar: 'لا تمتلك مفاعلات الماء الخفيف مبادلات حرارية مخصصة للمهدئ منفصلة عن حلقة مولدات البخار، لأن المهدئ والمبرد فيها واحد.',
      en: 'Dedicated moderator heat exchangers are specific to HWRs because PWR/BWR coolants and moderators share the same circuit.',
    },
    nominalSpecs: [
      { label: { ar: 'حرارة المهدئ المدخلة', en: 'Moderator In/Out' }, value: '~70°C → ~47°C' },
    ],
    relatedComponentIds: ['moderator', 'calandria-vessel', 'auxiliary-cooling'],
    photoId: 'heat-exchanger-bundle',
    photoNote: {
      ar: 'حزمة أنابيب مبادل حراري صناعي من نوع غلاف وأنابيب (Shell-and-Tube).',
      en: 'Real shell-and-tube heat exchanger tube bundle illustrating indirect moderator cooling.',
    },
    diagramType: 'moderator',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'control-rods',
    code: 'C-10',
    name: { ar: 'قضبان التحكم وآليات ضبط التفاعلية', en: 'Control Rods & Reactivity Mechanisms' },
    englishTechnicalName: 'Adjuster, Control Absorber & Liquid Zone Devices',
    subsystem: 'control',
    subsystemLabel: { ar: 'التحكم والحماية', en: 'Control & Protection' },
    location: {
      ar: 'تخترق رأسياً قمة وعاء الكالاندريا وتستقر بين صفوف أنابيب الكالاندريا الأفقية في منطقة المهدئ الباردة.',
      en: 'Enter vertically through the top of the calandria vessel into the cool, low-pressure D₂O moderator space between horizontal channels.',
    },
    primaryFunction: {
      ar: 'ضبط معدل التفاعل المتسلسل والفيض النيوتروني الموضعي للحفاظ على استقرار توزيع القدرة عبر القلب وتوفير الإيقاف العادي.',
      en: 'Shape spatial neutron flux distribution, regulate reactor power levels, and compensate for fuel burnup and xenon transients.',
    },
    operatingPrinciple: {
      ar: 'تستخدم مفاعلات CANDU ثلاث عائلات متكاملة: حجرات تحكم بالماء العادي (Liquid Zone Controllers) للتوازن الدقيق، وقضبان ضبط (Adjuster Rods) لتحسين شكل الفيض وتعويض الزينون، وماصات ميكانيكية (MCA) لخفض القدرة السريع.',
      en: 'CANDU blends Liquid Zone Controllers (light water fill level for fine spatial balance), Adjuster Rods (flux flattening), and Mechanical Control Absorbers (fast step-backs).',
    },
    materials: {
      ar: 'مواد عالية الامتصاص للنيوترونات مثل الكادميوم (Cd) أو الكوبالت أو الفولاذ المقاوم للصدأ، وأغلفة من الزركونيوم.',
      en: 'Neutron-absorbing cadmium, stainless steel, or cobalt sleeves inside Zircaloy guide tubes.',
    },
    safetySignificance: {
      ar: 'وجودها في المهدئ البارد منخفض الضغط يمنع مشكلة قذف القضبان بالضغط العالي (Rod Ejection) المحتملة في المفاعلات ذات الوعاء الضغطي.',
      en: 'Operating inside the low-pressure moderator inherently eliminates high-pressure rod-ejection accident scenarios.',
    },
    educationalFailureModes: {
      ar: [
        'انحشار آلية ميكانيكية (مُعوّض عنها بوجود نظام الإيقاف السائل SDS2 المستقل تماماً).',
        'عدم تطابق مستويات الماء في حجرات التحكم النطاقي مما يتسبب في إمالة الفيض.',
      ],
      en: [
        'Stuck mechanical absorber rod (backed up by fully independent SDS2 liquid poison).',
        'Imbalanced light-water levels causing spatial power oscillations.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'تستعمل PWR قضبان تحكم وحمض البوريك المذاب في المبرد الضغطي العالي، بينما تعمل آليات CANDU في المهدئ منخفض الضغط.',
      en: 'PWRs move control rods against high primary pressure and dissolve boron in coolant; CANDU devices move freely inside low-pressure moderator.',
    },
    nominalSpecs: [
      { label: { ar: 'حجرات التحكم النطاقي', en: 'Liquid Zone Controllers' }, value: '14 zones' },
    ],
    relatedComponentIds: ['instrumentation', 'shutdown-systems', 'calandria-vessel'],
    photoId: 'control-rod-assembly',
    photoNote: {
      ar: 'مجموعة قضبان تحكم ماصة للنيوترونات (مرجع فوتوغرافي مقارن).',
      en: 'Photograph of a real neutron-absorbing control rod assembly (comparative reference).',
    },
    diagramType: 'control',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'instrumentation',
    code: 'C-11',
    name: { ar: 'أنظمة التحكم والمراقبة والأجهزة الدقيقة', en: 'Control & Monitoring Systems' },
    englishTechnicalName: 'Instrumentation & Control (I&C) Systems',
    subsystem: 'control',
    subsystemLabel: { ar: 'التحكم والحماية', en: 'Control & Protection' },
    location: {
      ar: 'كواشف فيض نيوتروني داخل القلب وخارجه، ومجسات حرارة وضغط وتدفق مرتبطة بحواسيب التحكم المزدوجة وغرفة التحكم الرئيسية.',
      en: 'In-core/ex-core neutron flux detectors, RTDs, and pressure/flow transmitters wired to dual digital control computers and the Main Control Room.',
    },
    primaryFunction: {
      ar: 'القياس المستمر لمعلمات القلب والدوائر الحرارية، وعرضها للمشغلين، وإدارة الضبط الآلي الموزون لضمان بقاء المفاعل ضمن حدود السلامة المرخصة.',
      en: 'Continuously monitor neutron flux, temperatures, pressures, and flows to support operator awareness and automated spatial flux control.',
    },
    operatingPrinciple: {
      ar: 'تعتمد على الفصل والتكرار (Redundancy & Independence): تفصل بين حواسيب التحكم التشغيلية (DCCs) ومنطق أنظمة الحماية المستقل ثلاثي التصويت (2-out-of-3 Voting Logic).',
      en: 'Strict separation between dual Digital Control Computers (operational regulation) and independent triplicated 2-out-of-3 safety voting channels.',
    },
    materials: {
      ar: 'كواشف ذاتية التغذية (SPNDs من الفاناديوم والبلاتين)، كابلات مقاومة للإشعاع والحرارة، ومعالجات مؤهلة نووياً.',
      en: 'Self-powered neutron detectors (platinum/vanadium), radiation-hardened cabling, and safety-qualified logic instrumentation.',
    },
    safetySignificance: {
      ar: 'تمنع حدوث الأخطاء البشرية أو الإخفاقات الفردية (Single-Failure Criterion) وتضمن استجابة تلقائية سريعة عند تجاوز أي عتبة مرخصة.',
      en: 'Prevents single-point failures from masking unsafe states and triggers automatic protection independently of normal control software.',
    },
    educationalFailureModes: {
      ar: [
        'انجراف قراءة أحد المجسات (Sensor Drift) مما يستدعي المعايرة الدورية والتصويت الثلاثي.',
        'انقطاع مسار إشارة بسبب التآكل الحراري أو الإشعاعي للكابلات.',
      ],
      en: [
        'Detector signal drift over time (managed via periodic calibration and 2-out-of-3 voting).',
        'Instrument cable aging under prolonged radiation and temperature exposure.',
      ],
    },
    comparisonOtherReactors: {
      ar: 'كانت مفاعلات CANDU رائدة تاريخياً منذ السبعينيات في استخدام الحواسيب الرقمية المزدوجة للتحكم التشغيلي، مع بقاء الحماية منفصلة مادياً.',
      en: 'CANDU pioneered dual digital process computers in the 1970s while retaining strict physical isolation from reactor protection systems.',
    },
    nominalSpecs: [
      { label: { ar: 'منطق الحماية', en: 'Protection Logic' }, value: '2-out-of-3 channels' },
    ],
    relatedComponentIds: ['control-rods', 'shutdown-systems'],
    photoId: 'main-control-room',
    photoNote: {
      ar: 'غرفة التحكم الرئيسية لمحطة إمبالسي (CANDU-6) لحظة تحقيق الحرجية الأولى عام 1983.',
      en: 'Authentic Main Control Room photograph at Embalse CANDU-6 during first criticality (1983).',
    },
    diagramType: 'control',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'shutdown-systems',
    code: 'C-12',
    name: { ar: 'أنظمة الحماية والإيقاف الآمن', en: 'Shutdown & Protection Systems' },
    englishTechnicalName: 'Independent Shutdown Systems (SDS1 & SDS2)',
    subsystem: 'safety',
    subsystemLabel: { ar: 'أنظمة السلامة والاحتواء', en: 'Safety & Containment' },
    location: {
      ar: 'يعمل SDS1 رأسياً عبر قمة الكالاندريا (قضبان إسقاط)، بينما يعمل SDS2 أفقياً عبر فوهات حقن داخل المهدئ.',
      en: 'SDS1 drops vertically from the calandria deck; SDS2 injects horizontally through nozzles spanning the calandria side.',
    },
    primaryFunction: {
      ar: 'إيقاف التفاعل النووي المتسلسل بشكل فوري وموثوق (خلال ثانية إلى ثانيتين) عند اكتشاف أي ظرف خارج حدود التشغيل الآمن.',
      en: 'Rapidly terminate the nuclear chain reaction within ~1–2 seconds upon detecting any trip condition exceeding safety limits.',
    },
    operatingPrinciple: {
      ar: 'تطبق CANDU مبدأ التنوع والاستقلالية التامة (Diversity): SDS1 يسقط 28 قضيب كادميوم بالجاذبية ومعززة بنابض، وSDS2 يحقن محلول نترات الغادولينيوم السائل بغاز الهيليوم عالي الضغط داخل المهدئ.',
      en: 'Full diversity and independence: SDS1 releases spring-assisted cadmium shutoff rods via gravity; SDS2 uses high-pressure helium to inject liquid gadolinium nitrate poison into the D₂O moderator.',
    },
    materials: {
      ar: 'قضبان الكادميوم/الفولاذ المقاوم للصدأ لنظام SDS1، ومحلول نترات الغادولينيوم عالي الامتصاص مع خزانات هيليوم لنظام SDS2.',
      en: 'Cadmium-clad stainless steel rods (SDS1); concentrated gadolinium nitrate solution and pressurized helium tanks (SDS2).',
    },
    safetySignificance: {
      ar: 'يعوض وجود نظامَي إيقاف مختلفَي المبدأ بالكامل عن معامل الفراغ الموجب للمبرد، ويضمن قدرة الإيقاف حتى لو تعطل أحد النظامين افتراضياً.',
      en: 'Two diverse, fail-safe shutdown systems ensure subcriticality with extreme reliability, addressing positive coolant void reactivity requirements.',
    },
    educationalFailureModes: {
      ar: [
        'انخفاض غير طبيعي في ضغط خزان الهيليوم لـ SDS2 (مراقب آلياً ويطلق إنذاراً وإجراءً وقائياً).',
        'بطء إسقاط أحد القضبان (تُجرى اختبارات إسقاط جزئية دورية للتأكد من سلامة الزمن).',
      ],
      en: [
        'Degraded helium tank pressure in SDS2 (continuously alarmed and monitored).',
        'Mechanical drag on a single SDS1 rod (verified via routine partial-drop testing).',
      ],
    },
    comparisonOtherReactors: {
      ar: 'بينما تعتمد معظم مفاعلات PWR على نظام إسقاط قضبان واحد متكرر، تفصل CANDU الحديثة بين نظامين مختلفين تماماً فيزيائياً (ميكانيكي وسائلي).',
      en: 'Unlike many PWRs relying on one redundant rod-drop family, modern CANDU mandates two physically diverse fast shutdown systems.',
    },
    nominalSpecs: [
      { label: { ar: 'زمن الاستجابة للإيقاف', en: 'Shutdown Time' }, value: '~1–2 seconds' },
      { label: { ar: 'عدد الأنظمة المستقلة', en: 'Independent Systems' }, value: '2 (SDS1 + SDS2)' },
    ],
    relatedComponentIds: ['control-rods', 'instrumentation', 'moderator'],
    photoId: 'reactor-vessel-head',
    photoNote: {
      ar: 'آليات قيادة قضبان الإيقاف العلوية (صورة رسمية من US NRC للمقارنة الهندسية مع نظامي SDS1 وSDS2 في CANDU).',
      en: 'Official US NRC photo of vertical shutdown rod drive nozzles (comparative reference to CANDU SDS1/SDS2).',
    },
    diagramType: 'control',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'containment',
    code: 'C-13',
    name: { ar: 'أنظمة الاحتواء النووي', en: 'Containment Systems' },
    englishTechnicalName: 'Reactor Containment & Vacuum Building',
    subsystem: 'safety',
    subsystemLabel: { ar: 'أنظمة السلامة والاحتواء', en: 'Safety & Containment' },
    location: {
      ar: 'القبة والمبنى الخرساني المسلح والمسبق الإجهاد الذي يحيط بكامل القلب ومولدات البخار والمضخات.',
      en: 'Prestressed reinforced concrete reactor building enclosing the core, steam generators, and primary coolant loops.',
    },
    primaryFunction: {
      ar: 'تشكيل الحاجز الفيزيائي النهائي لمنع انطلاق المواد المشعة إلى البيئة الخارجية في حالات الحوادث أو الضغط المفاجئ.',
      en: 'Forms the final structural barrier retaining radioactive material and pressure-relieving steam during postulated accidents.',
    },
    operatingPrinciple: {
      ar: 'في محطات CANDU متعددة الوحدات بأونتاريو يُربط الاحتواء بـ "مبنى تفريغ" (Vacuum Building) ضغطه سلبي يسحب أي بخار طارئ ويرشه بماء بارد. أما وحدات CANDU-6 فتستخدم قبة مزدوجة الجدران مع خزان رشاش علوي (Dousing Tank)، بينما تعتمد وحدات PHWR الهندية على احتواء مزدوج وبركة كبت بخار.',
      en: 'Multi-unit Ontario plants couple to a negative-pressure Vacuum Building; CANDU-6 uses a prestressed dome with an overhead dousing tank; Indian PHWRs employ double containment with a vapor suppression pool.',
    },
    materials: {
      ar: 'خرسانة مسبقة الإجهاد بكابلات فولاذية عالية المقاومة مع بطانة داخلية مانعة للتسرب من الإيبوكسي أو الفولاذ.',
      en: 'Post-tensioned prestressed concrete lined internally with epoxy or steel leak-tight membranes.',
    },
    safetySignificance: {
      ar: 'يمثل خط الدفاع الأخير في مفهوم الدفاع في العمق، كما يحمي المفاعل أيضاً من المخاطر الخارجية مثل الرياح القوية أو الزلازل.',
      en: 'Represents the outermost barrier in Defense in Depth while shielding internal systems from extreme external hazards.',
    },
    educationalFailureModes: {
      ar: [
        'فقدان الإحكام الجزئي عند أقفال الهواء (Airlocks) أو فتحات اختراق الأنابيب.',
        'تراكم غاز الهيدروجين/الديوتيريوم في الحوادث القصوى (تُدار عبر وحدات إعادة الاتحاد السلبية PARs).',
      ],
      en: [
        'Minor seal degradation at personnel/equipment airlocks or piping penetrations.',
        'Combustible hydrogen accumulation in severe accidents (mitigated by Passive Autocatalytic Recombiners).',
      ],
    },
    comparisonOtherReactors: {
      ar: 'الاحتواء بالضغط السلبي المشترك (Vacuum Building) ميزة فريدة في المحطات الكندية متعددة الوحدات غير موجودة في PWR أو BWR.',
      en: 'The shared negative-pressure Vacuum Building is unique to Canadian multi-unit CANDU stations.',
    },
    nominalSpecs: [
      { label: { ar: 'سماكة الجدران التقريبية', en: 'Wall Thickness' }, value: '~1.0–1.2 m' },
    ],
    relatedComponentIds: ['shutdown-systems', 'auxiliary-cooling'],
    photoId: 'bruce-exterior',
    photoNote: {
      ar: 'تظهر الصورة الخارجية مباني الاحتواء في محطة بروس أ بكندا (مصدر: Wikimedia Commons).',
      en: 'Exterior photograph shows the reinforced containment buildings at Bruce A in Canada (Credit: Wikimedia Commons).',
    },
    diagramType: 'plant',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'auxiliary-cooling',
    code: 'C-14',
    name: { ar: 'أنظمة التهوية والتبريد المساعدة والطوارئ', en: 'Auxiliary Ventilation & Cooling Systems' },
    englishTechnicalName: 'ECCS, EWS & Containment HVAC',
    subsystem: 'safety',
    subsystemLabel: { ar: 'أنظمة السلامة والاحتواء', en: 'Safety & Containment' },
    location: {
      ar: 'منظومات موزعة داخل وخارج مبنى الاحتواء مرتبطة بخزانات مياه طوارئ ومضخات مستقلة ومولدات ديزل احتياطية.',
      en: 'Distributed across reactor and auxiliary buildings, tied to dedicated emergency water tanks, backup pumps, and diesel generators.',
    },
    primaryFunction: {
      ar: 'تأمين التبريد في حالات الطوارئ (ECCS)، ومراقبة جودة الهواء ومرشحات HEPA، وتصفية أي انبعاثات عرضية وضبط درجة حرارة المعدات الحساسة.',
      en: 'Provide emergency core cooling (ECCS), maintain containment air purity/filtration (HEPA), and remove decay heat from support equipment.',
    },
    operatingPrinciple: {
      ar: 'عند انخفاض الضغط الحاد في الدائرة الأولية، يحقن ECCS الماء على ثلاث مراحل (حقن عالي الضغط بالغاز، ثم متوسط الضغط بالضخ، ثم الاسترجاع طويل الأمد من مجمع التصريف عبر مبادلات حرارية).',
      en: 'ECCS operates in three stages: high-pressure gas-driven injection, medium-pressure pumped refill, and long-term closed-loop sump recovery through heat exchangers.',
    },
    materials: {
      ar: 'أنابيب فولاذ مقاوم للصدأ، خزانات خرسانية/فولاذية، ومراوح ومرشحات هواء عالية الكفاءة (HEPA) وكربون منشط.',
      en: 'Stainless-steel emergency piping, redundant heat exchangers, HEPA particulate filters, and activated-charcoal adsorbers.',
    },
    safetySignificance: {
      ar: 'تحافظ على استقرار درجة حرارة الوقود والاحتواء على المدى الطويل بعد الحوادث الافتراضية وتقلل الجرعات الإشعاعية على العاملين والبيئة.',
      en: 'Sustains long-term post-accident cooling and filters airborne particulates, safeguarding workers and the surrounding environment.',
    },
    educationalFailureModes: {
      ar: [
        'انخفاض كفاءة المرشحات مع تشبعها بالرطوبة أو الجسيمات إذا لم تُستبدل دورياً.',
        'احتمال انسداد مصافي الاسترجاع في قاع المبنى بالحطام في الحوادث الكبيرة (صُممت مصافي مزدوجة ومرتفعة للحد من ذلك).',
      ],
      en: [
        'Filter media clogging under excess moisture without scheduled testing.',
        'Sump strainer debris loading during postulated pipe-break events (mitigated by oversized screens).',
      ],
    },
    comparisonOtherReactors: {
      ar: 'تتشارك جميع المفاعلات النووية الحديثة في وجود ECCS وHVAC مؤهلة نووياً، وتضيف CANDU الحديثة أنظمة تبريد طوارئ مستقلة (EME / ECCS) معززة بعد دروس فوكوشيما.',
      en: 'All modern reactor designs feature qualified ECCS and HVAC; post-Fukushima CANDU upgrades also added portable emergency mitigating equipment (EME).',
    },
    nominalSpecs: [
      { label: { ar: 'مراحل حقن ECCS', en: 'ECCS Stages' }, value: '3 stages' },
    ],
    relatedComponentIds: ['containment', 'heat-exchanger', 'coolant'],
    photoId: 'auxiliary-cooling-condenser',
    photoNote: {
      ar: 'صورة رسمية من وزارة الطاقة الأمريكية (US DOE) لأنابيب ومبادلات أنظمة التبريد المساعدة والطوارئ.',
      en: 'Official US DOE photograph of auxiliary cooling loops, valves, and emergency heat-removal piping.',
    },
    diagramType: 'plant',
    lastUpdated: '2026-11-15',
  },
];
