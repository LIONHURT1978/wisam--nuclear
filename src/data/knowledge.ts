import {
  ComparisonRow,
  FuelCycleStage,
  GlossaryTerm,
  HistoricalEvent,
  PhysicsTopic,
  QuizChapter,
  SafetyTopic,
} from '../types';

export const FUEL_CYCLE_STAGES: FuelCycleStage[] = [
  {
    id: 'mining',
    stepNumber: 1,
    title: { ar: 'استخراج خام اليورانيوم', en: 'Uranium Mining' },
    phase: 'front-end',
    phaseLabel: { ar: 'المرحلة الأمامية', en: 'Front-End' },
    summary: {
      ar: 'استخلاص الخام الطبيعي الحامل لليورانيوم من الرواسب الجيولوجية بطرق التعدين المكشوف أو تحت الأرض أو الاستخلاص الموقعي.',
      en: 'Extracting uranium-bearing ore from geological deposits via open-pit, underground mining, or in-situ recovery.',
    },
    scientificPrinciple: {
      ar: 'يحتوي اليورانيوم الطبيعي على ~99.27% من النظير U-238 وحوالي 0.71% من النظير الانشطاري U-235.',
      en: 'Natural uranium comprises ~99.27% U-238 and ~0.71% fissile U-235.',
    },
    safetyAndPolicyNote: {
      ar: 'تخضع المناجم لضوابط مراقبة غاز الرادون والغبار ومعالجة المياه والرقابة البيئية وإعادة تأهيل الموقع بعد إغلاقه.',
      en: 'Operations enforce radon ventilation, dust suppression, groundwater monitoring, and post-closure site remediation.',
    },
    canduNote: {
      ar: 'لا يحتاج وقود مفاعلات CANDU وPHWR إلى خطوة التخصيب المكلفة، ما يربط التعدين مباشرة بالتحويل والتصنيع.',
      en: 'CANDU/PHWR reactors use natural uranium directly, bypassing isotopic enrichment.',
    },
  },
  {
    id: 'milling',
    stepNumber: 2,
    title: { ar: 'معالجة الخام وإنتاج الكعكة الصفراء', en: 'Ore Milling (Yellowcake)' },
    phase: 'front-end',
    phaseLabel: { ar: 'المرحلة الأمامية', en: 'Front-End' },
    summary: {
      ar: 'طحن الخام ومعالجته كيميائياً لاستخلاص مركز أكسيد اليورانيوم (U₃O₈) المعروف باسم الكعكة الصفراء.',
      en: 'Crushing and chemical leaching of ore to recover concentrated uranium oxide (U₃O₈), commonly called yellowcake.',
    },
    scientificPrinciple: {
      ar: 'فصل المركبات المعدنية عن الشوائب الصخرية لرفع تركيز اليورانيوم كمادة أولية قياسية.',
      en: 'Separates uranium minerals from host rock tailings into a standardized industrial concentrate.',
    },
    safetyAndPolicyNote: {
      ar: 'تُحفظ مخلفات المعالجة (Tailings) في أحواض مصممة هندسياً لعزل الإشعاع الطبيعي والمعادن الثقيلة.',
      en: 'Mill tailings are contained in engineered impoundments controlling low-level natural radioactivity and runoff.',
    },
    canduNote: {
      ar: 'تنقى الكعكة الصفراء بدرجة أعلى لتحقيق النقاء النووي المطلوب لمعدلات الامتصاص المنخفضة في الماء الثقيل.',
      en: 'Feedstock is purified to nuclear grade to preserve the neutron economy of heavy water cores.',
    },
  },
  {
    id: 'conversion',
    stepNumber: 3,
    title: { ar: 'التحويل الكيميائي إلى UO₂ النووي', en: 'Conversion to Nuclear-Grade UO₂' },
    phase: 'front-end',
    phaseLabel: { ar: 'المرحلة الأمامية', en: 'Front-End' },
    summary: {
      ar: 'تحويل المركزات الكيميائية النقية إلى مسحوق ثاني أكسيد اليورانيوم الخزفي (UO₂) المناسب لصناعة أقراص الوقود.',
      en: 'Refining and converting purified uranium into ceramic-grade uranium dioxide (UO₂) powder for pelletizing.',
    },
    scientificPrinciple: {
      ar: 'في دورة الماء الثقيل لا يلزم التحويل إلى سادس فلوريد اليورانيوم (UF₆) لأغراض التخصيب؛ بل يُتجه مباشرة نحو UO₂ عالي النقاء.',
      en: 'Unlike light-water cycles requiring UF₆ for enrichment, natural-uranium PHWR cycles convert directly to UO₂.',
    },
    safetyAndPolicyNote: {
      ar: 'تتم المعالجة ضمن منظومات مغلقة عالية التحكم والسلامة الكيميائية وتخضع لمحاسبة المواد النووية (IAEA Safeguards).',
      en: 'Chemical safety protocols and IAEA nuclear material accountancy strictly govern all conversion inventories.',
    },
    canduNote: {
      ar: 'يتميز هذا المسار ببساطة نسبية وانخفاض النفايات الكيميائية مقارنة بمسارات التخصيب.',
      en: 'This streamlined front-end avoids enrichment tails (depleted uranium stockpiles).',
    },
  },
  {
    id: 'fabrication',
    stepNumber: 4,
    title: { ar: 'تصنيع أقراص وأغلفة الوقود', en: 'Fuel Pellet & Cladding Fabrication' },
    phase: 'front-end',
    phaseLabel: { ar: 'المرحلة الأمامية', en: 'Front-End' },
    summary: {
      ar: 'تشكيل مسحوق UO₂ في أقراص خزفية صغيرة وإغلاقها داخل أنابيب معدنية من سبيكة الزركونيوم (Zircaloy-4).',
      en: 'Pressing and sintering UO₂ into ceramic pellets sealed inside welded Zircaloy-4 cladding tubes.',
    },
    scientificPrinciple: {
      ar: 'تقاوم الأقراص الخزفية درجات الحرارة العالية وتحتجز معظم نواتج الانشطار الصلبة والغازية داخل بنيتها البلورية.',
      en: 'Ceramic UO₂ withstands very high temperatures and retains the majority of fission products in its lattice.',
    },
    safetyAndPolicyNote: {
      ar: 'يتم التصنيع وفق معايير جودة صارمة وفحوصات إشعاعية غير إتلافية للحامات الغلاف (الحاجز الوقائي الأول).',
      en: 'Stringent quality assurance verifies weld integrity of the cladding — the first fission-product barrier.',
    },
    canduNote: {
      ar: 'تُنتج عدة دول مشغلة (مثل كندا، الهند، رومانيا، الأرجنتين، كوريا) حزم الوقود الطبيعي محلياً.',
      en: 'Multiple operators (Canada, India, Romania, Argentina, South Korea) fabricate natural UO₂ bundles domestically.',
    },
  },
  {
    id: 'bundle',
    stepNumber: 5,
    title: { ar: 'مفهوم حزم الوقود النووي', en: 'Fuel Bundle Architecture' },
    phase: 'front-end',
    phaseLabel: { ar: 'المرحلة الأمامية', en: 'Front-End' },
    summary: {
      ar: 'تجميع عناصر الوقود الأسطوانية في حزم قصيرة مدمجة يسهل إدخالها وتبديلها آلياً داخل القنوات الأفقية.',
      en: 'Arranging 28 or 37 fuel elements in concentric rings welded to end plates forming a compact cylindrical bundle.',
    },
    scientificPrinciple: {
      ar: 'يتيح الحجم الصغير (~49.5 سم طولاً و~10.2 سم قطراً) توزيعاً متجانساً للفيض النيوتروني وتبديلاً دقيقاً للحزم المستهلكة.',
      en: 'Short ~49.5 cm bundles allow incremental shuffling and axial flux shaping across each 12-bundle channel.',
    },
    safetyAndPolicyNote: {
      ar: 'تمنح وسادات التحميل (Bearing Pads) وفواصل التباعد مسافات آمنة لتدفق المبرد ومنع التآكل الميكانيكي.',
      en: 'Bearing pads and inter-element spacers maintain coolant channel geometry and prevent fretting.',
    },
    canduNote: {
      ar: 'يبلغ وزن حزمة CANDU القياسية نحو 18–24 كغم فقط، ما يسهل تداولها مقارنة بحزم PWR الطويلة (~4 أمتار).',
      en: 'Weighing ~18–24 kg, CANDU bundles are far shorter and easier to handle than ~4 m PWR fuel assemblies.',
    },
  },
  {
    id: 'irradiation',
    stepNumber: 6,
    title: { ar: 'استخدام الوقود داخل المفاعل', en: 'In-Core Irradiation & On-Power Fuelling' },
    phase: 'in-core',
    phaseLabel: { ar: 'داخل القلب', en: 'In-Core' },
    summary: {
      ar: 'إدخال حزم الوقود في أنابيب الضغط حيث تولد الحرارة عبر الانشطار النووي المتسلسل وتُستبدل أثناء التشغيل.',
      en: 'Bundles reside inside horizontal pressure tubes, producing heat while fuelling machines replace spent bundles at power.',
    },
    scientificPrinciple: {
      ar: 'مع انشطار U-235 يتكون البلوتونيوم-239 داخل الوقود الطبيعي، ويسهم بدوره في قسم كبير من الطاقة المولدة قبل إخراج الحزمة.',
      en: 'Neutron capture in U-238 breeds fissile Pu-239 in situ, contributing substantially to total energy output.',
    },
    safetyAndPolicyNote: {
      ar: 'يبقى الحاجز الهيكلي لآلة الوقود متصلاً ومضغوطاً ومختبراً قبل فتح أي قناة أثناء التشغيل.',
      en: 'Fuelling machines lock, pressurize, and leak-test onto end fittings before accessing any active channel.',
    },
    canduNote: {
      ar: 'يسمح التبديل أثناء التشغيل بالحفاظ على معامل جاهزية مرتفع جداً دون توقفات دورية طويلة لإعادة الشحن.',
      en: 'On-power refuelling eliminates periodic multi-week refueling outages required by LWRs.',
    },
  },
  {
    id: 'burnup',
    stepNumber: 7,
    title: { ar: 'استهلاك الوقود والتغيرات النووية', en: 'Fuel Burnup & Isotopic Evolution' },
    phase: 'in-core',
    phaseLabel: { ar: 'داخل القلب', en: 'In-Core' },
    summary: {
      ar: 'مراقبة كمية الطاقة المستخرجة لكل وحدة كتلة من الوقود (MWd/tU) وتغير التركيب النظائري مع زمن الإقامة داخل القلب.',
      en: 'Tracking energy extracted per unit mass of uranium (MWd/tU) and the gradual buildup of fission products.',
    },
    scientificPrinciple: {
      ar: 'يصل معدل الاحتراق النموذجي لوقود اليورانيوم الطبيعي في CANDU إلى ~7,000–7,500 MWd/tU تقريباً.',
      en: 'Natural-uranium CANDU burnup typically averages ~7,000–7,500 MWd/tU (higher with SEU fuel).',
    },
    safetyAndPolicyNote: {
      ar: 'يُراقب تراكم السموم النيوترونية قصيرة العمر مثل الزينون-135 لضمان استقرار التفاعلية بعد خفض القدرة.',
      en: 'Short-lived fission-product poisons such as Xenon-135 are tracked continuously for reactivity control.',
    },
    canduNote: {
      ar: 'تستمر الحزمة الواحدة في قلب المفاعل نحو سنة واحدة تقريباً في المتوسط بحسب موقع القناة.',
      en: 'An average bundle resides in-core for roughly one year depending on radial flux zone.',
    },
  },
  {
    id: 'spent-fuel',
    stepNumber: 8,
    title: { ar: 'الوقود المستهلك وخواصه الإشعاعية', en: 'Spent Nuclear Fuel Characteristics' },
    phase: 'back-end',
    phaseLabel: { ar: 'المرحلة الخلفية', en: 'Back-End' },
    summary: {
      ar: 'الحزم الخارجة من المفاعل تبقى ساخنة حرارياً وعالية الإشعاع بسبب اضمحلال نواتج الانشطار والأكتينيدات.',
      en: 'Discharged bundles emit intense radiation and residual decay heat from fission products and actinides.',
    },
    scientificPrinciple: {
      ar: 'ينخفض الإشعاع والحرارة المتبقية بسرعة كبيرة خلال الساعات والأشهر الأولى ثم بوتيرة أبطأ على مدى سنوات.',
      en: 'Decay heat drops sharply over the first hours and months, enabling passive air-cooled dry storage years later.',
    },
    safetyAndPolicyNote: {
      ar: 'لا يُتداول الوقود المستهلك أبداً دون درع مائي أو خرساني كامل ورقابة ضوئية وأمنية مستمرة.',
      en: 'Spent fuel is always handled remotely under water or heavy concrete shielding under strict safeguards.',
    },
    canduNote: {
      ar: 'يتكون الوقود المستهلك في معظمه (أكثر من 98%) من يورانيوم غير منشطر (~0.2% U-235 متبقي).',
      en: 'Over 98% of spent CANDU bundle mass remains uranium (with ~0.2% residual U-235 and ~0.4% Pu).',
    },
  },
  {
    id: 'interim-storage',
    stepNumber: 9,
    title: { ar: 'التخزين المؤقت (الرطب والجاف)', en: 'Interim Storage (Wet & Dry)' },
    phase: 'back-end',
    phaseLabel: { ar: 'المرحلة الخلفية', en: 'Back-End' },
    summary: {
      ar: 'يُوضع الوقود المستهلك أولاً في أحواض مائية لعدة سنوات (~7–10 سنوات)، ثم يُنقل إلى حاويات خرسانية جافة مبردة بالهواء.',
      en: 'Initial cooling in water-filled bays (~7–10 years) followed by transfer into dry concrete casks cooled passively by air.',
    },
    scientificPrinciple: {
      ar: 'يوفر الماء العادي في الأحواض التبريد الفعال والحجب الإشعاعي، بينما تكفي الخرسانة والتهوية الطبيعية لاحقاً.',
      en: 'Water bays provide both convective cooling and shielding; aged fuel relies solely on passive conduction and airflow.',
    },
    safetyAndPolicyNote: {
      ar: 'تُراقب سلامة الأختام والحرارة والمستويات الإشعاعية داخل مناطق التخزين تحت إشراف الهيئات الوطنية والوكالة الدولية.',
      en: 'Cask seals, temperatures, and perimeter dose rates remain continuously monitored under IAEA safeguards.',
    },
    canduNote: {
      ar: 'تم تصميم حاويات Dry Storage (مثل MACSTOR) خصيصاً لحفظ حزم CANDU القصيرة بكثافة وأمان عاليين.',
      en: 'Modular dry-storage vaults (such as MACSTOR) are purpose-built for high-density CANDU bundle storage.',
    },
  },
  {
    id: 'management',
    stepNumber: 10,
    title: { ar: 'استراتيجيات إدارة الوقود المستهلك', en: 'Spent Fuel Management Policy' },
    phase: 'back-end',
    phaseLabel: { ar: 'المرحلة الخلفية', en: 'Back-End' },
    summary: {
      ar: 'تختار الدول سياسة الإدارة المدنية بين المسار المفتوح (التخلص المباشر) أو المسار المغلق (إعادة المعالجة المدنية).',
      en: 'National civil policies choose between open (once-through) storage/disposal and closed (reprocessing/recycling) cycles.',
    },
    scientificPrinciple: {
      ar: 'تحكم عوامل اقتصاديات اليورانيوم وحجم النفايات ومتطلبات عدم الانتشار قرار كل دولة.',
      en: 'Policy decisions balance uranium economics, waste volume minimization, public acceptance, and non-proliferation.',
    },
    safetyAndPolicyNote: {
      ar: 'تُلزم الاتفاقيات الدولية والهيئات الوطنية بتوفير تمويل وتخطيط طويل الأمد لإدارة المخلفات قبل الترخيص.',
      en: 'Modern licensing frameworks require dedicated long-term decommissioning and waste-management funding.',
    },
    canduNote: {
      ar: 'تعتمد كندا ورومانيا وكوريا والأرجنتين حالياً سياسة الدورة المفتوحة مع دراسة خيارات إعادة الاستخدام المستقبلية.',
      en: 'Canada, Romania, South Korea, and Argentina currently follow once-through storage awaiting final disposal.',
    },
  },
  {
    id: 'reprocessing-science',
    stepNumber: 11,
    title: { ar: 'المفاهيم العلمية لإعادة التدوير (نظرياً)', en: 'Scientific Concept of Recycling' },
    phase: 'back-end',
    phaseLabel: { ar: 'المرحلة الخلفية', en: 'Back-End' },
    summary: {
      ar: 'على المستوى العلمي والسياساتي، تدرس بعض البرامج المدنية استخلاص المواد القابلة للانشطار لتقليل حجم النفايات عالية المستوى.',
      en: 'At a scientific/policy level, closed cycles evaluate recovering usable fuel materials to reduce long-term radiotoxicity.',
    },
    scientificPrinciple: {
      ar: 'تظل غالبية ذرات اليورانيوم غير مستهلكة بعد دورة واحدة، مما يتيح نظرياً رفع كفاءة استخدام الموارد الطبيعية.',
      en: 'Because most fertile uranium remains intact after one pass, recycling can theoretically stretch mineral resources.',
    },
    safetyAndPolicyNote: {
      ar: 'يقتصر هذا المحتوى على المبادئ العلمية والسياسات المدنية دون تقديم أي تفاصيل تشغيلية أو إجراءات كيميائية للمعالجة.',
      en: 'Coverage here is strictly limited to civil scientific principles and safety policy, excluding operational or chemical procedures.',
    },
    canduNote: {
      ar: 'بسبب الاقتصاد النيوتروني العالي في CANDU دُرست مفاهيم بحثية مثل استخدام اليورانيوم المسترد من PWR (DUPIC) نظرياً.',
      en: 'Research concepts such as DUPIC conceptually studied reusing spent PWR fuel in heavy-water reactors.',
    },
  },
  {
    id: 'geological-disposal',
    stepNumber: 12,
    title: { ar: 'التخلص الجيولوجي العميق النهائي', en: 'Deep Geological Disposal' },
    phase: 'back-end',
    phaseLabel: { ar: 'المرحلة الخلفية', en: 'Back-End' },
    summary: {
      ar: 'العزل طويل الأمد للنفايات عالية الإشعاع داخل تكوينات صخرية مستقرة على أعماق مئات الأمتار بنظام حواجز متعددة.',
      en: 'Permanent isolation of high-level waste in stable deep rock formations hundreds of meters underground using multi-barrier containment.',
    },
    scientificPrinciple: {
      ar: 'الجمع بين الحواجز الهندسية (حاوية النحاس/الفولاذ، طين البنتونيت) والحاجز الطبيعي (صخور الجرانيت أو الطين المستقر جيولوجياً).',
      en: 'Pairs engineered barriers (corrosion-resistant canisters, bentonite clay) with stable host geology for millennia.',
    },
    safetyAndPolicyNote: {
      ar: 'تُجرى تقييمات سلامة تمتد لمئات آلاف السنين لضمان عدم تسرب النظائر إلى المياه الجوفية وفق معايير IAEA.',
      en: 'Long-term safety cases evaluate isolation over hundreds of thousands of years under IAEA safety standards.',
    },
    canduNote: {
      ar: 'تعمل مؤسسة إدارة النفايات النووية الكندية (NWMO) على اختيار وبناء مستودع جيولوجي عميق مخصص لوقود CANDU.',
      en: 'Canada’s NWMO leads site selection and engineering design for a Deep Geological Repository for used CANDU fuel.',
    },
  },
];

export const PHYSICS_TOPICS: PhysicsTopic[] = [
  {
    id: 'fission',
    title: { ar: 'الانشطار النووي', en: 'Nuclear Fission' },
    equation: '²³⁵U + ¹n → FF₁ + FF₂ + (2.43)¹n + ~200 MeV',
    equationLabel: { ar: 'معادلة الانشطار النموذجية لليورانيوم-235', en: 'Typical U-235 Fission Reaction' },
    summary: {
      ar: 'انقسام نواة ثقيلة غير مستقرة مثل اليورانيوم-235 بعد امتصاص نيوترون حراري إلى نواتين أخف مع انطلاق طاقة هائلة ونيوترونات جديدة.',
      en: 'Splitting of a heavy fissile nucleus (U-235) upon absorbing a thermal neutron, releasing lighter fission fragments, ~2–3 fast neutrons, and ~200 MeV.',
    },
    detailedExplanation: {
      ar: 'تتحول كمية ضئيلة جداً من فرق الكتلة (Δm) بين النواة الأصلية ونواتج الانشطار إلى طاقة حركية وإشعاعية هائلة وفق معادلة أينشتاين لتكافؤ الكتلة والطاقة.',
      en: 'The tiny mass defect (Δm) between reactants and products converts directly into kinetic energy of fission fragments, neutrons, and radiation via E = Δmc².',
    },
    variables: [
      { symbol: 'FF₁, FF₂', meaning: { ar: 'نواتج الانشطار (مثل الباريوم والكريبتون)', en: 'Fission fragments (e.g., Ba, Kr)' } },
      { symbol: '~200 MeV', meaning: { ar: 'الطاقة الكلية المحررة لكل حدث انشطار', en: 'Total energy released per fission event' } },
      { symbol: '2.43 ¹n', meaning: { ar: 'متوسط عدد النيوترونات السريعة الناتجة', en: 'Average prompt/delayed fast neutrons emitted' } },
    ],
    keyTakeaways: {
      ar: [
        'ينطلق نحو 80–85% من الطاقة كطاقة حركية لشظايا الانشطار تتحول سريعاً إلى حرارة داخل قرص الوقود.',
        'انشطار غرام واحد من U-235 ينتج طاقة تقارب احتراق نحو 3 أطنان من الفحم.',
      ],
      en: [
        '~80–85% of fission energy appears as fragment kinetic energy, converting rapidly to heat inside UO₂.',
        'Complete fission of 1 gram of U-235 releases roughly the thermal energy of 3 tonnes of coal.',
      ],
    },
  },
  {
    id: 'thermal-neutrons',
    title: { ar: 'النيوترونات الحرارية ودور الماء الثقيل', en: 'Thermal Neutrons & D₂O Moderation' },
    equation: 'σₐ(H₂O) ≈ 0.66 barn   vs.   σₐ(D₂O) ≈ 0.0013 barn',
    equationLabel: { ar: 'مقارنة المقطع العرضي لامتصاص النيوترونات الحرارية', en: 'Thermal Neutron Absorption Cross-Section' },
    summary: {
      ar: 'تولد نيوترونات الانشطار سريعة (~2 MeV)، ولكن احتمال إحداث انشطار جديد في U-235 يكون أعلى بمئات المرات عندما تبطأ إلى طاقة حرارية (~0.025 eV).',
      en: 'Fission produces fast neutrons (~2 MeV), yet U-235 fission probability increases dramatically when neutrons slow to thermal energy (~0.025 eV).',
    },
    detailedExplanation: {
      ar: 'يمتلك الهيدروجين العادي (¹H) قدرة عالية نسبياً على امتصاص النيوترونات لإنتاج الديوتيريوم، مما يفرض تخصيب اليورانيوم في مفاعلات الماء العادي. أما الديوتيريوم (²H) في الماء الثقيل فقد امتص نيوتروناً بالفعل، لذا نادراً ما يمتص غيره.',
      en: 'Ordinary hydrogen (¹H) readily captures neutrons to form deuterium, forcing LWRs to enrich uranium to 3–5%. Deuterium (²H) already carries an extra neutron, slashing parasitic absorption roughly 500–600 times.',
    },
    variables: [
      { symbol: 'σₐ', meaning: { ar: 'المقطع العرضي للامتصاص (وحدته البارن barn)', en: 'Microscopic absorption cross-section (barns)' } },
      { symbol: 'MR', meaning: { ar: 'نسبة التهدئة (Moderating Ratio): عالية جداً في D₂O (~5,670 مقابل ~71 في H₂O)', en: 'Moderating Ratio: ~5,670 for D₂O vs. ~71 for H₂O' } },
    ],
    keyTakeaways: {
      ar: [
        'يحتاج النيوترون إلى ~25 تصادماً مع الديوتيريوم ليتحول إلى حراري (مقابل ~18 مع الهيدروجين العادي).',
        'نسبة التهدئة المتفوقة هي السبب الفيزيائي المباشر لعمل مفاعلات CANDU باليورانيوم الطبيعي.',
      ],
      en: [
        'Thermalization requires ~25 collisions in D₂O vs ~18 in H₂O — trading slightly larger core size for massive neutron economy.',
        'D₂O’s exceptional moderating ratio is the exact physical enabler of natural-uranium criticality.',
      ],
    },
  },
  {
    id: 'multiplication',
    title: { ar: 'التفاعل المتسلسل ومعامل التكاثر النيوتروني', en: 'Chain Reaction & Multiplication Factor' },
    equation: 'k_eff = η · ε · p · f · P_FNL · P_TNL  (Critical: k_eff = 1)',
    equationLabel: { ar: 'معادلة العوامل الستة للتفاعل النووي', en: 'Six-Factor Reactor Criticality Formula' },
    summary: {
      ar: 'يقيس معامل التكاثر الفعال (k_eff) نسبة عدد النيوترونات في جيل معين إلى عددها في الجيل السابق.',
      en: 'The effective multiplication factor (k_eff) defines the ratio of neutrons in one generation to the preceding generation.',
    },
    detailedExplanation: {
      ar: 'عندما تكون k_eff = 1 يكون المفاعل في حالة حرجة مستقرة (توليد ثابت للطاقة). وعند k_eff < 1 يكون دون الحرج (تفاعل متلاشٍ / إيقاف)، وعند k_eff > 1 يكون فوق الحرج (زيادة تدريجية منضبطة في القدرة).',
      en: 'At k_eff = 1 the reactor is critical (steady power). Below 1 it is subcritical (power decays); above 1 it is supercritical (power rises — controlled smoothly via delayed neutrons).',
    },
    variables: [
      { symbol: 'η', meaning: { ar: 'معامل التجدد النيوتروني في الوقود', en: 'Neutron reproduction factor' } },
      { symbol: 'ε', meaning: { ar: 'معامل الانشطار السريع', en: 'Fast fission factor' } },
      { symbol: 'p', meaning: { ar: 'احتمال الإفلات من الامتصاص الرنيني', en: 'Resonance escape probability' } },
      { symbol: 'f', meaning: { ar: 'معامل الاستفادة الحرارية', en: 'Thermal utilization factor' } },
    ],
    keyTakeaways: {
      ar: [
        'يمنح الفصل الواسع لقنوات الوقود داخل D₂O قيمة مرتفعة لكل من (p) و(f).',
        'تسمح النيوترونات المتأخرة (Delayed Neutrons) بضبط التفاعل بسلاسة وأمان بشرياً وحاسوبياً.',
      ],
      en: [
        'Widely spaced CANDU fuel channels elevate resonance escape (p) and thermal utilization (f).',
        'Delayed neutrons slow reactor response periods to seconds/minutes, making control practical and safe.',
      ],
    },
  },
  {
    id: 'heat-transfer',
    title: { ar: 'انتقال الحرارة وتحويل الطاقة', en: 'Heat Transfer & Energy Conversion' },
    equation: 'Q̇ = ṁ · c_p · ΔT    |    η_th = W_net / Q_reactor',
    equationLabel: { ar: 'معادلة نقل الحرارة والكفاءة الحرارية', en: 'Sensible Heat Transport & Thermal Efficiency' },
    summary: {
      ar: 'تنتقل الطاقة الحرارية من داخل أقراص UO₂ بالتوصيل، ثم بالحمل القسري إلى مبرد D₂O، ثم عبر جدران أنابيب مولد البخار إلى ماء H₂O الثانوي.',
      en: 'Thermal energy moves by conduction through UO₂, forced convection into pressurized D₂O, and indirect boiling across U-tubes into light water steam.',
    },
    detailedExplanation: {
      ar: 'يحقق بخار الماء الثانوي المشبع (~260°م و4.7 ميغاباسكال) كفاءة حرارية صافية تقارب 30–31% في محطات CANDU التقليدية عبر دورة رانكن (Rankine Cycle).',
      en: 'Saturated secondary steam (~260°C, ~4.7 MPa) drives multi-stage turbines on a Rankine cycle yielding ~30–31% net thermal-to-electric efficiency.',
    },
    variables: [
      { symbol: 'ṁ', meaning: { ar: 'معدل التدفق الكتلي للمبرد (kg/s)', en: 'Coolant mass flow rate (kg/s)' } },
      { symbol: 'c_p', meaning: { ar: 'السعة الحرارية النوعية للماء الثقيل', en: 'Specific heat capacity of D₂O' } },
      { symbol: 'ΔT', meaning: { ar: 'فرق الحرارة بين مخرج القلب ومدخله (~44°م)', en: 'Core temperature rise (~44°C)' } },
    ],
    keyTakeaways: {
      ar: [
        'المهدئ والمبرد منفصلان: ينقل المبرد ~95% من الحرارة، والمهدئ ~5%.',
        'تعتمد الكفاءة الكلية على درجة حرارة البخار والمكثف وفق حدود دورة كارنو الحرارية.',
      ],
      en: [
        'Coolant carries ~95% of core thermal power; the moderator absorbs ~5%.',
        'Net plant efficiency is fundamentally bounded by steam temperature and condenser sink temperature.',
      ],
    },
  },
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
  {
    typeId: 'hwr',
    name: { ar: 'مفاعل الماء الثقيل المضغوط', en: 'Pressurized Heavy Water Reactor' },
    acronym: 'PHWR / CANDU',
    moderator: { ar: 'ماء ثقيل (D₂O) منخفض الضغط', en: 'Low-pressure Heavy Water (D₂O)' },
    coolant: { ar: 'ماء ثقيل (D₂O) مضغوط', en: 'Pressurized Heavy Water (D₂O)' },
    fuelConcept: { ar: 'يورانيوم طبيعي UO₂ (0.71% U-235) أو SEU', en: 'Natural UO₂ (0.71% U-235) or SEU' },
    designArchitecture: { ar: 'أنابيب ضغط أفقية داخل كالاندريا (أو وعاء ضغط في أتوتشا)', en: 'Horizontal pressure tubes in calandria (or vessel in Atucha)' },
    civilApplications: { ar: 'توليد كهرباء القاعدة، إنتاج نظائر طبية (Co-60، Mo-99)', en: 'Baseload electricity & medical isotope production (Co-60)' },
    advantages: {
      ar: ['لا يتطلب تخصيب اليورانيوم', 'تزود بالوقود أثناء التشغيل', 'مرونة وقود عالية'],
      en: ['No uranium enrichment needed', 'On-power refuelling', 'High fuel flexibility'],
    },
    limitations: {
      ar: ['تكلفة مخزون الماء الثقيل', 'إدارة التريتيوم', 'كفاءة حرارية ~30–31%'],
      en: ['High D₂O inventory cost', 'Tritium management', 'Efficiency ~30–31%'],
    },
    safetyRequirements: { ar: 'نظامَا إيقاف مستقلان (SDS1 & SDS2)، احتواء متقدم، فحص أنابيب الضغط', en: 'Two diverse fast shutdown systems, strict PT inspection, containment' },
    neutronEconomyScore: 95,
    fuelFlexibilityScore: 96,
    powerDensityScore: 45,
    thermalEfficiencyRange: '30 – 31%',
    onlineRefuelling: { ar: 'نعم', en: 'Yes' },
  },
  {
    typeId: 'pwr',
    name: { ar: 'مفاعل الماء المضغوط', en: 'Pressurized Water Reactor' },
    acronym: 'PWR',
    moderator: { ar: 'ماء عادي (H₂O)', en: 'Light Water (H₂O)' },
    coolant: { ar: 'ماء عادي (H₂O) مضغوط (~15.5 MPa)', en: 'Pressurized Light Water (~15.5 MPa)' },
    fuelConcept: { ar: 'يورانيوم مخصب (3–5% U-235)', en: 'Enriched UO₂ (3–5% U-235)' },
    designArchitecture: { ar: 'وعاء ضغط فولاذي رأسي مفرد + مولدات بخار', en: 'Single vertical steel pressure vessel + steam generators' },
    civilApplications: { ar: 'العمود الفقري لتوليد الكهرباء النووية عالمياً (~70% من المحطات)', en: 'Primary global baseload fleet (~70% of operating reactors)' },
    advantages: {
      ar: ['قلب مدمج وكثافة طاقة عالية', 'معامل فراغ سالب مستقر ذاتياً', 'لا يحتاج ماء ثقيلاً'],
      en: ['Compact core & high power density', 'Inherently negative void coefficient', 'No heavy water required'],
    },
    limitations: {
      ar: ['يحتاج منشآت تخصيب', 'إيقاف دوري كل 12–24 شهراً لإعادة الشحن', 'وعاء ضغط غير قابل للاستبدال'],
      en: ['Requires enriched uranium', 'Offline refuelling outages', 'Non-replaceable pressure vessel'],
    },
    safetyRequirements: { ar: 'أنظمة ECCS متعددة، وعاء ضغط عالي الموثوقية، احتواء مسبق الإجهاد', en: 'Redundant ECCS, high-integrity vessel steel, containment' },
    neutronEconomyScore: 68,
    fuelFlexibilityScore: 62,
    powerDensityScore: 90,
    thermalEfficiencyRange: '32 – 34%',
    onlineRefuelling: { ar: 'لا', en: 'No' },
  },
  {
    typeId: 'bwr',
    name: { ar: 'مفاعل الماء المغلي', en: 'Boiling Water Reactor' },
    acronym: 'BWR',
    moderator: { ar: 'ماء عادي (H₂O)', en: 'Light Water (H₂O)' },
    coolant: { ar: 'ماء عادي مغلي مباشرة داخل القلب (~7 MPa)', en: 'Boiling Light Water (~7 MPa)' },
    fuelConcept: { ar: 'يورانيوم مخصب (2.5–4.5% U-235)', en: 'Enriched UO₂ (2.5–4.5% U-235)' },
    designArchitecture: { ar: 'دورة بخار مباشرة من القلب للتوربين دون مولدات بخار', en: 'Direct steam cycle — no separate steam generators' },
    civilApplications: { ar: 'توليد كهرباء القاعدة وتطبيقات الحرارة الصناعية', en: 'Utility baseload electricity generation' },
    advantages: {
      ar: ['تصميم أبسط لغياب مولدات البخار', 'ضغط تشغيل أقل من PWR'],
      en: ['Simpler plant without steam generators', 'Lower operating pressure than PWR'],
    },
    limitations: {
      ar: ['البخار المار بالتوربين يحمل نشاطاً إشعاعياً قصير العمر', 'يحتاج تخصيباً وإيقافاً للتزود بالوقود'],
      en: ['Turbine building requires radiological shielding', 'Offline refuelling & enrichment'],
    },
    safetyRequirements: { ar: 'أحواض كبت بخار، تحكم في التهوية، إمدادات طاقة وتبريد طوارئ مستقلة', en: 'Suppression pool containment, robust passive/active cooling' },
    neutronEconomyScore: 65,
    fuelFlexibilityScore: 58,
    powerDensityScore: 76,
    thermalEfficiencyRange: '32 – 34%',
    onlineRefuelling: { ar: 'لا', en: 'No' },
  },
  {
    typeId: 'gcr',
    name: { ar: 'مفاعلات الغاز المبرد', en: 'Gas-Cooled Reactors (AGR / HTGR)' },
    acronym: 'GCR / HTGR',
    moderator: { ar: 'الغرافيت (Graphite)', en: 'Graphite' },
    coolant: { ar: 'غاز ثاني أكسيد الكربون أو الهيليوم', en: 'CO₂ (AGR) or Helium (HTGR)' },
    fuelConcept: { ar: 'يورانيوم مخصب أو جسيمات وقود مغلفة TRISO', en: 'Enriched UO₂ or TRISO coated particles' },
    designArchitecture: { ar: 'حرارة عالية (~650–950°م) لإنتاج الكهرباء والحرارة الصناعية', en: 'High-temperature graphite core for power & industrial heat' },
    civilApplications: { ar: 'توليد الكهرباء، الهيدروجين، والحرارة الصناعية العالية', en: 'Electricity, process heat, hydrogen production' },
    advantages: {
      ar: ['كفاءة حرارية عالية جداً (~40–48%)', 'استجابة بطيئة ومستقرة حرارياً في HTGR'],
      en: ['High thermal efficiency (~40–48%)', 'Strong passive heat capacity in HTGR'],
    },
    limitations: {
      ar: ['حجم قلب كبير جداً', 'تحويل وتداول غاز الهيليوم عالي النقاء'],
      en: ['Very large core footprint', 'Specialized high-temperature gas handling'],
    },
    safetyRequirements: { ar: 'حماية الغرافيت من التأكسد، عزل التسربات، تبريد سلبي', en: 'Graphite integrity, oxygen-ingress control, passive decay cooling' },
    neutronEconomyScore: 82,
    fuelFlexibilityScore: 74,
    powerDensityScore: 35,
    thermalEfficiencyRange: '40 – 48%',
    onlineRefuelling: { ar: 'ممكن في بعض التصاميم', en: 'Design-dependent' },
  },
  {
    typeId: 'fast',
    name: { ar: 'المفاعلات السريعة', en: 'Fast Neutron Reactors (SFR / LFR)' },
    acronym: 'FNR',
    moderator: { ar: 'لا يوجد مهدئ (نيوترونات سريعة)', en: 'None (fast spectrum)' },
    coolant: { ar: 'معادن سائلة (صوديوم، رصاص) أو غاز', en: 'Liquid sodium, lead, or gas' },
    fuelConcept: { ar: 'أكسيد مختلط MOX / يورانيوم مخصب أو معاد تدويره', en: 'High-assay enriched uranium / MOX / recycled actinides' },
    designArchitecture: { ar: 'قلب مدمج جداً بضغط تشغيلي قريب من الجوي للمبرد المعدني', en: 'Compact high-density core, near-atmospheric liquid metal loop' },
    civilApplications: { ar: 'إدارة الوقود المستهلك واستدامة الموارد النووية على المدى البعيد', en: 'Actinide burning, breeding, closed-cycle sustainability' },
    advantages: {
      ar: ['استخدام عالٍ جداً لمخزون اليورانيوم', 'كفاءة حرارية ~40–45%', 'إمكانية تقليص النفايات طويلة العمر'],
      en: ['Very high uranium resource utilization', '~40–45% efficiency', 'Waste radiotoxicity reduction potential'],
    },
    limitations: {
      ar: ['تعقيد كيميائي للصوديوم أو تآكل الرصاص السائل', 'تكلفة رأسمالية وتقنية عالية'],
      en: ['Sodium reactivity / lead corrosion engineering', 'Higher capital & licensing complexity'],
    },
    safetyRequirements: { ar: 'حلقات تبريد وسيطة لمنع تفاعل الصوديوم مع الماء، تحكم حراري فائق', en: 'Intermediate cooling loops, leak-tight inert covers' },
    neutronEconomyScore: 88,
    fuelFlexibilityScore: 98,
    powerDensityScore: 98,
    thermalEfficiencyRange: '40 – 45%',
    onlineRefuelling: { ar: 'لا', en: 'No' },
  },
];

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'defense-in-depth',
    title: { ar: 'مفهوم الدفاع في العمق (Defense in Depth)', en: 'Defense in Depth' },
    category: { ar: 'فلسفة السلامة', en: 'Safety Philosophy' },
    summary: {
      ar: 'نظام أمان متعدد الطبقات يضمن أنه في حال إخفاق أي حاجز فيزيائي أو إجرائي، تمنع الطبقات التالية تصاعد الحادث أو تسرب المواد المشعة.',
      en: 'Layered physical and procedural barriers ensure no single equipment or human failure leads to radiological release.',
    },
    principles: {
      ar: [
        '5 مستويات متتابعة: الوقاية، المراقبة والتحكم، أنظمة الطوارئ، إدارة الحوادث الشديدة، والاستجابة خارج الموقع.',
        'حواجز فيزيائية متتالية: مصفوفة الوقود UO₂ ← غلاف الزركونيوم ← الدائرة الأولية/أنابيب الضغط ← مبنى الاحتواء.',
      ],
      en: [
        'Five progressive levels: prevention, surveillance/control, engineered safety systems, severe accident management, and off-site emergency preparedness.',
        'Sequential barriers: UO₂ ceramic matrix → Zircaloy cladding → pressurized PHT boundary → concrete containment.',
      ],
    },
    hwrSpecifics: {
      ar: 'يضيف الماء الثقيل المهدئ البارد والدرع المائي المحيط بالكالاندريا مستويات تبريد سلبية إضافية نادرة في المفاعلات الأخرى.',
      en: 'HWRs add the cool calandria moderator and surrounding shield tank water as built-in backup passive heat sinks.',
    },
    referenceStandard: 'IAEA Safety Standards INSAG-10 / SSR-2/1',
  },
  {
    id: 'shutdown-cooling',
    title: { ar: 'الإيقاف الآمن والتبريد في حالات الطوارئ', en: 'Fast Shutdown & Emergency Core Cooling' },
    category: { ar: 'أنظمة الحماية', en: 'Protection Systems' },
    summary: {
      ar: 'إطفاء التفاعل المتسلسل فوراً عبر أنظمة متنوعة ومستقلة، متبوعاً بإزالة الحرارة المتبقية (Decay Heat) عبر التبريد النشط والسلبي.',
      en: 'Immediate termination of criticality via diverse shutdown systems followed by sustained decay-heat removal.',
    },
    principles: {
      ar: [
        'المبدأ الأساسي المعروف بـ 3Cs: التحكم بالتفاعلية (Control)، التبريد (Cool)، والاحتواء (Contain).',
        'نظام ECCS ثلاثي المراحل لضمان غمر حزم الوقود حتى في حالات التسرب الحرجة.',
      ],
      en: [
        'Guided by the three fundamental safety functions: Control, Cool, and Contain.',
        'Multi-stage ECCS injection sustains fuel cooling following postulated loss-of-coolant events.',
      ],
    },
    hwrSpecifics: {
      ar: 'نظامَا SDS1 (إسقاط قضبان) وSDS2 (حقن نترات الغادولينيوم السائل) يمنعان الإخفاق ذي السبب المشترك.',
      en: 'SDS1 (gravity rods) and SDS2 (helium-driven gadolinium nitrate injection) eliminate common-cause shutdown failures.',
    },
    referenceStandard: 'CNSC REGDOC-2.5.2 / IAEA SSG-54',
  },
  {
    id: 'radiation-environment',
    title: { ar: 'الحماية من الإشعاع ومراقبة البيئة', en: 'Radiation Protection & Environmental Monitoring' },
    category: { ar: 'الإشعاع والبيئة', en: 'Radiation & Environment' },
    summary: {
      ar: 'تطبيق مبدأ ALARA لإبقاء التعرض الإشعاعي عند أدنى مستوى ممكن عملياً، مع شبكات مراقبة مستمرة للهواء والماء والتربة حول المحطات.',
      en: 'Implementing ALARA principles alongside continuous radiological sampling of air, water, soil, and biota.',
    },
    principles: {
      ar: [
        'المبادئ الثلاثة للحماية من الإشعاع: الزمن (تقليله)، المسافة (زيادتها)، والدرع الواقي (زيادة الحماية).',
        'مراقبة خاصة لانبعاثات التريتيوم (³H) وأجهزة استرداد بخار الماء الثقيل في محطات PHWR.',
      ],
      en: [
        'Core protection triad: minimize Time, maximize Distance, and apply proper Shielding.',
        'Dedicated tritium (³H) vapor recovery dryers and monitoring stations at HWR plants.',
      ],
    },
    hwrSpecifics: {
      ar: 'تتيح تقنيات نزع التريتيوم (Detritiation) خفض مستوياته داخل المهدئ وحماية العاملين والبيئة.',
      en: 'Tritium removal facilities (TRF) in Ontario actively extract tritium from heavy water, reducing occupational doses.',
    },
    referenceStandard: 'ICRP Publication 103 / IAEA GSR Part 3',
  },
  {
    id: 'lessons-learned',
    title: { ar: 'الحوادث النووية التاريخية والدروس المستفادة', en: 'Historical Accidents & Lessons Learned' },
    category: { ar: 'الدروس التنظيمية', en: 'Regulatory Lessons' },
    summary: {
      ar: 'أعادت الحوادث الكبرى (NRX 1952، ثري مايل آيلاند 1979، تشيرنوبيل 1986، فوكوشيما دايتشي 2011) صياغة معايير السلامة النووية العالمية.',
      en: 'Major historical events reshaped global reactor design, safety culture, independent regulation, and severe accident mitigation.',
    },
    principles: {
      ar: [
        'حادث NRX (كندا 1952): أسس لمنطق الحماية 2-out-of-3 والفصل الصارم بين أنظمة التحكم والحماية.',
        'ثري مايل آيلاند (1979): عزز هندسة العوامل البشرية وأهمية التدريب المتقدم بالمحاكيات.',
        'تشيرنوبيل (1986): كشف مخاطر ضعف ثقافة السلامة وغياب الاحتواء المغلق، مع إبراز اختلاف مفاعلات الماء الثقيل الحديثة المزودة بأنظمة SDS1/SDS2.',
        'فوكوشيما دايتشي (2011): أدى لتعزيز الدفاع ضد الفيضانات والزلازل، وتوفير معدات طوارئ متنقلة (EME)، ووحدات إعادة اتحاد الهيدروجين السلبية (PARs).',
      ],
      en: [
        'NRX (Canada, 1952): Pioneered 2-out-of-3 triplicated safety logic and strict control/protection separation.',
        'Three Mile Island (1979): Transformed human-factors engineering and simulator-based operator training.',
        'Chernobyl (1986): Reinforced international safety culture, containment mandates, and rapid independent shutdown.',
        'Fukushima Daiichi (2011): Prompted extreme-hazard reassessments, portable EME equipment, and passive hydrogen recombiners (PARs).',
      ],
    },
    hwrSpecifics: {
      ar: 'تعتمد الوكالة الدولية للطاقة الذرية (IAEA) بعثات مراجعة مستقلة مثل OSART لرفع جاهزية المحطات عالمياً.',
      en: 'IAEA peer-review missions (OSART, IRRS) continuously propagate lessons across all member states.',
    },
    referenceStandard: 'IAEA INSAG Reports & Post-Fukushima Action Plan',
  },
];

export const HISTORICAL_TIMELINE: HistoricalEvent[] = [
  {
    year: '1945',
    title: { ar: 'أول حرجية لمفاعل ZEEP', en: 'First Criticality of ZEEP' },
    country: { ar: 'كندا', en: 'Canada' },
    description: { ar: 'أول مفاعل نووي يعمل خارج الولايات المتحدة الأمريكية في مختبرات تشوك ريفر باستخدام الماء الثقيل واليورانيوم الطبيعي.', en: 'First operating nuclear reactor outside the United States at Chalk River using heavy water and natural uranium.' },
    significance: { ar: 'إثبات الجدوى الفيزيائية لتهدئة الماء الثقيل.', en: 'Proved feasibility of natural-uranium D₂O moderation.' },
  },
  {
    year: '1947',
    title: { ar: 'تشغيل المفاعل البحثي NRX', en: 'NRX Research Reactor Start' },
    country: { ar: 'كندا', en: 'Canada' },
    description: { ar: 'مفاعل بحثي عالي الفيض النيوتروني (42 MWth) أسهم في اختبار المواد وإرساء معايير الحماية بعد حادث 1952.', en: 'High-flux research reactor advancing materials testing and shaping modern 2-out-of-3 safety logic post-1952.' },
    significance: { ar: 'تأسيس علم السلامة وتصميم الوقود الكندي.', en: 'Foundation of modern CANDU safety instrumentation.' },
  },
  {
    year: '1957',
    title: { ar: 'بدء تشغيل NRU للنظائر الطبية', en: 'NRU Multipurpose Reactor' },
    country: { ar: 'كندا', en: 'Canada' },
    description: { ar: 'مفاعل بحثي بقدرة 135 MWth استمر حتى عام 2018 كأحد أهم مصادر النظائر الطبية (Mo-99) في العالم.', en: '135 MWth reactor serving until 2018 as a cornerstone global supplier of medical isotopes (Mo-99).' },
    significance: { ar: 'اختبار حلقات وقود CANDU التجارية وإمداد الطب النووي.', en: 'Enabled commercial fuel testing and nuclear medicine.' },
  },
  {
    year: '1962',
    title: { ar: 'أول توليد كهربائي (NPD)', en: 'NPD Demonstration Unit' },
    country: { ar: 'كندا', en: 'Canada' },
    description: { ar: 'أول مفاعل عرض تجريبي يجمع أنابيب الضغط الأفقية والماء الثقيل وتبديل الوقود أثناء التشغيل.', en: 'First demonstration reactor combining horizontal pressure tubes, D₂O, and on-power refuelling.' },
    significance: { ar: 'الولادة الهندسية المباشرة لمنظومة CANDU.', en: 'Direct prototype for commercial CANDU stations.' },
  },
  {
    year: '1971–1974',
    title: { ar: 'الانطلاقة الدولية: Pickering, RAPS, KANUPP, Atucha I', en: 'Global Expansion Wave' },
    country: { ar: 'كندا / الهند / باكستان / الأرجنتين', en: 'Canada / India / Pakistan / Argentina' },
    description: { ar: 'تشغيل أولى الوحدات التجارية الكبرى في Pickering (1971)، RAPS-1 (1973)، KANUPP-1 (1972)، ومفاعل الوعاء الضغطي الألماني Atucha I (1974).', en: 'Commercial debut of Pickering A, KANUPP-1, RAPS-1, and Siemens-KWU’s vessel-type Atucha I.' },
    significance: { ar: 'ترسيخ تقنية الماء الثقيل عبر أربع قارات.', en: 'Established global multi-continental HWR footprint.' },
  },
  {
    year: '1983–1996',
    title: { ar: 'عصر تصدير CANDU-6', en: 'CANDU-6 International Era' },
    country: { ar: 'كوريا / الأرجنتين / رومانيا', en: 'S. Korea / Argentina / Romania' },
    description: { ar: 'دخول وحدات CANDU-6 الخدمة في Point Lepreau، Wolsong-1، Embalse، ثم Cernavodă-1.', en: 'Commissioning of standardized CANDU-6 units at Point Lepreau, Wolsong, Embalse, and Cernavodă.' },
    significance: { ar: 'تحقيق أعلى معدلات جاهزية عالمية.', en: 'High capacity factors across diverse national grids.' },
  },
  {
    year: '2002–2003',
    title: { ar: 'تشينشان المرحلة الثالثة', en: 'Qinshan Phase III Units' },
    country: { ar: 'الصين', en: 'China' },
    description: { ar: 'ربط وحدتي CANDU-6 بالشبكة الصينية بمعدلات أداء تفوق 90% حتى اليوم.', en: 'Grid connection of two CANDU-6 units in Zhejiang maintaining >90% availability.' },
    significance: { ar: 'نموذج متميز لإدارة المشاريع الدولية.', en: 'Benchmark schedule delivery and long-term reliability.' },
  },
  {
    year: '2014–2026',
    title: { ar: 'إطالة العمر التشغيلي وأسطول 700 MWe الوطني', en: 'Refurbishments & 700 MWe Era' },
    country: { ar: 'كندا / الهند / الأرجنتين / رومانيا', en: 'Canada / India / Argentina / Romania' },
    description: { ar: 'إكمال Atucha II (2014)، وإعادة تأهيل Embalse (2019)، وتشغيل الهند لوحدات PHWR-700 (KAPS-3/4، RAPP-7 في 2025 وRAPP-8 في 2026)، واستمرار تحديث Bruce وDarlington.', en: 'Atucha II startup (2014), Embalse LTO (2019), Bruce/Darlington MCRs, and India’s indigenous 700 MWe PHWR commissioning (KAPS-3/4, RAPP-7 in 2025, RAPP-8 in 2026).' },
    significance: { ar: 'تأمين تشغيل آمن ومنخفض الكربون حتى منتصف القرن.', en: 'Extending clean baseload service well beyond 2050.' },
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { id: 'g1', termEn: 'Calandria', termAr: 'وعاء الكالاندريا', category: 'engineering', definition: { ar: 'خزان أسطواني أفقي منخفض الضغط من الفولاذ المقاوم للصدأ يحتوي الماء الثقيل المهدئ وتخترقه أنابيب الكالاندريا والضغط.', en: 'Horizontal, thin-walled, low-pressure stainless steel vessel holding cool D₂O moderator water.' } },
  { id: 'g2', termEn: 'Heavy Water (D₂O)', termAr: 'الماء الثقيل', symbol: 'D₂O', category: 'physics', definition: { ar: 'أكسيد الديوتيريوم؛ يحل فيه نظير الهيدروجين الثقيل (بروتون + نيوترون) محل الهيدروجين العادي مما يخفض امتصاص النيوترونات جذرياً.', en: 'Deuterium oxide containing heavy hydrogen (²H), offering extremely low neutron absorption cross-section.' } },
  { id: 'g3', termEn: 'Pressure Tube (PT)', termAr: 'أنبوب الضغط', category: 'engineering', definition: { ar: 'أنبوب من سبيكة Zr-2.5%Nb يمر أفقياً عبر الكالاندريا ويحمل 12 حزمة وقود ومبرد D₂O تحت ضغط ~10 MPa.', en: 'Zr-2.5%Nb alloy tube holding fuel bundles and high-pressure (~10 MPa) primary heavy-water coolant.' } },
  { id: 'g4', termEn: 'Calandria Tube (CT)', termAr: 'أنبوب الكالاندريا', category: 'engineering', definition: { ar: 'أنبوب من زيركالوي-2 يحيط بأنبوب الضغط لعزله حرارياً عن المهدئ البارد عبر فجوة غازية حلقية.', en: 'Concentric Zircaloy tube forming a gas-insulated annulus between hot PT and cool moderator.' } },
  { id: 'g5', termEn: 'On-Power Refuelling', termAr: 'التزود بالوقود أثناء التشغيل', category: 'engineering', definition: { ar: 'قدرة مفاعلات PHWR وCANDU على تبديل حزم الوقود المستهلكة بجديدة دون إيقاف المفاعل أو خفض قدرته.', en: 'Replacing irradiated fuel bundles using automated opposing machines while the reactor remains at full power.' } },
  { id: 'g6', termEn: 'Moderator', termAr: 'المهدئ النووي', category: 'physics', definition: { ar: 'مادة تبطئ النيوترونات السريعة الناتجة عن الانشطار إلى طاقة حرارية لزيادة احتمال انشطار U-235.', en: 'Material that slows fast fission neutrons to thermal energies to sustain the chain reaction.' } },
  { id: 'g7', termEn: 'Coolant', termAr: 'سائل التبريد', category: 'engineering', definition: { ar: 'المائع الذي يمتص الحرارة المتولدة داخل الوقود وينقلها إلى مولدات البخار لإنتاج الطاقة.', en: 'Fluid circulating across fuel channels to extract fission heat and transport it to steam generators.' } },
  { id: 'g8', termEn: 'Neutron Economy', termAr: 'الاقتصاد النيوتروني', category: 'physics', definition: { ar: 'مقياس لمدى فعالية المفاعل في تقليل فقدان النيوترونات بالامتصاص الطفيلي أو التسرب خارج القلب.', en: 'Degree to which a core preserves fission neutrons by minimizing parasitic absorption and leakage.' } },
  { id: 'g9', termEn: 'Burnup', termAr: 'معدل الاحتراق (استهلاك الوقود)', symbol: 'MWd/tU', category: 'fuel', definition: { ar: 'مجموع الطاقة الحرارية المستخلصة من كل طن متري من اليورانيوم داخل المفاعل.', en: 'Total thermal energy extracted per metric tonne of uranium fuel loaded into the core.' } },
  { id: 'g10', termEn: 'Tritium', termAr: 'التريتيوم', symbol: '³H', category: 'safety', definition: { ar: 'نظير مشع للهيدروجين ينتج بكميات ضئيلة عندما تمتص ذرات الديوتيريوم نيوتروناً، ويتطلب مراقبة واسترداداً.', en: 'Radioactive hydrogen isotope (half-life 12.3 yr) formed via neutron activation of deuterium in D₂O.' } },
  { id: 'g11', termEn: 'Leak-Before-Break (LBB)', termAr: 'معيار التسرب قبل الكسر', category: 'safety', definition: { ar: 'مبدأ سلامة يضمن اكتشاف أي شق صغير متنامٍ عبر تسرب رطوبة مبكر في الحلقة الغازية قبل حدوث كسر هيكلي.', en: 'Safety concept ensuring growing flaws leak detectable moisture well before reaching unstable fracture length.' } },
  { id: 'g12', termEn: 'SDS1 & SDS2', termAr: 'نظاما الإيقاف الآمن المستقلان', category: 'safety', definition: { ar: 'نظاما حماية سريعان ومختلفا المبدأ الفيزيائي في CANDU: إسقاط قضبان كادميوم (SDS1) وحقن سم سائل (SDS2).', en: 'Two diverse, fully independent CANDU fast shutdown systems: gravity cadmium rods and liquid gadolinium injection.' } },
  { id: 'g13', termEn: 'Vacuum Building', termAr: 'مبنى التفريغ', category: 'safety', definition: { ar: 'مبنى خرساني تحت ضغط سلبي مرتبط بمحطات CANDU متعددة الوحدات في أونتاريو لسحب وتكثيف البخار عند الطوارئ.', en: 'Negative-pressure concrete containment structure shared by multi-unit Ontario stations to condense emergency steam.' } },
  { id: 'g14', termEn: 'Defense in Depth', termAr: 'الدفاع في العمق', category: 'safety', definition: { ar: 'فلسفة سلامة تقوم على طبقات متتالية ومتعددة من الوقاية والحواجز الفيزيائية وأنظمة الطوارئ.', en: 'Safety framework applying sequential physical barriers and independent operational/engineered safeguards.' } },
  { id: 'g15', termEn: 'Fuel Bundle', termAr: 'حزمة الوقود', category: 'fuel', definition: { ar: 'وحدة وقود قصيرة تضم 28 أو 37 عنصراً من أقراص UO₂ داخل أغلفة زيركالوي-4 بطول ~49.5 سم.', en: 'Short cylindrical assembly (~49.5 cm) of Zircaloy-4-clad natural UO₂ fuel elements.' } },
  { id: 'g16', termEn: 'Zircaloy-4 / Zr-2.5%Nb', termAr: 'سبائك الزركونيوم النووية', category: 'engineering', definition: { ar: 'سبائك فلزية مقاومة للتآكل وذات امتصاص منخفض جداً للنيوترونات تُستخدم لأغلفة الوقود وأنابيب الضغط والكالاندريا.', en: 'Low-neutron-absorption zirconium alloys used for cladding, calandria tubes, and pressure tubes.' } },
  { id: 'g17', termEn: 'Natural Uranium', termAr: 'اليورانيوم الطبيعي', symbol: 'NU', category: 'fuel', definition: { ar: 'يورانيوم بنسبته النظائرية الطبيعية (~0.71% U-235) غير مخصب يُستخدم مباشرة في مفاعلات CANDU.', en: 'Unenriched uranium containing ~0.71% fissile U-235 used directly in heavy-water reactors.' } },
  { id: 'g18', termEn: 'SEU', termAr: 'يورانيوم مخصب طفيفاً', symbol: '0.85–1.2%', category: 'fuel', definition: { ar: 'وقود يحتوي نسبة U-235 أعلى قليلاً من الطبيعي (مثل أتوتشا 1 و2) لمضاعفة معدل الاحتراق.', en: 'Slightly Enriched Uranium (~0.85–1.2% U-235) improving burnup and reducing spent fuel volume (e.g., Atucha).' } },
  { id: 'g19', termEn: 'Criticality (k_eff = 1)', termAr: 'الحرجية النووية', symbol: 'k_eff', category: 'physics', definition: { ar: 'الحالة المتوازنة التي يتساوى فيها معدل إنتاج النيوترونات مع معدل امتصاصها وتسربها.', en: 'Steady-state balance where neutron production equals total absorption plus leakage.' } },
  { id: 'g20', termEn: 'Liquid Zone Controllers', termAr: 'حجرات التحكم النطاقي بالماء', category: 'engineering', definition: { ar: '14 حجرة مملوءة جزئياً بالماء العادي داخل الكالاندريا للضبط الدقيق لتوزيع الفيض النيوتروني.', en: '14 vertical compartments adjusting ordinary light-water fill levels to balance local core power.' } },
  { id: 'g21', termEn: 'IAEA PRIS', termAr: 'قاعدة بيانات مفاعلات الطاقة بالوكالة الدولية', category: 'institutions', definition: { ar: 'المرجع الرسمي العالمي الصادر عن الوكالة الدولية للطاقة الذرية لإحصاءات المفاعلات النووية وحالاتها التشغيلية.', en: 'Power Reactor Information System maintained by the International Atomic Energy Agency.' } },
  { id: 'g22', termEn: 'CNSC', termAr: 'هيئة السلامة النووية الكندية', category: 'institutions', definition: { ar: 'الهيئة الرقابية الفيدرالية المستقلة المسؤولة عن ترخيص ومراقبة جميع المفاعلات والمنشآت النووية في كندا.', en: 'Canadian Nuclear Safety Commission — Canada’s independent nuclear regulator.' } },
  { id: 'g23', termEn: 'ALARA', termAr: 'مبدأ أدنى مستوى ممكن عملياً', category: 'safety', definition: { ar: 'مبدأ الوقاية الإشعاعية القائم على خفض الجرعات إلى أدنى مستوى معقول اقتصادياً واجتماعياً.', en: 'As Low As Reasonably Achievable — core optimization principle of radiation protection.' } },
  { id: 'g24', termEn: 'Decay Heat', termAr: 'الحرارة المتبقية (الاضمحلالية)', category: 'physics', definition: { ar: 'الحرارة التي يستمر الوقود في إطلاقها بعد إيقاف التفاعل المتسلسل بسبب اضمحلال نواتج الانشطار المشعة.', en: 'Residual heat produced after shutdown by radioactive decay of accumulated fission products.' } },
];

export const QUIZ_CHAPTERS: QuizChapter[] = [
  {
    id: 'q-basics',
    title: { ar: 'الاختبار 1: أساسيات مفاعلات الماء الثقيل', en: 'Quiz 1: Heavy Water Reactor Fundamentals' },
    description: { ar: 'اختبر فهمك لسبب استخدام الماء الثقيل ومبدأ أنابيب الضغط.', en: 'Test your understanding of D₂O moderation and pressure-tube design.' },
    questions: [
      {
        id: 'b1',
        question: { ar: 'ما السبب الفيزيائي الرئيسي الذي يسمح لمفاعلات CANDU بالعمل باليورانيوم الطبيعي؟', en: 'What physical property allows CANDU reactors to run on natural uranium?' },
        options: [
          { ar: 'ارتفاع درجة غليان الماء الثقيل', en: 'Higher boiling point of heavy water' },
          { ar: 'انخفاض امتصاص الديوتيريوم للنيوترونات بنحو ~600 مرة مقارنة بالماء العادي', en: 'Deuterium absorbs ~600× fewer neutrons than light hydrogen' },
          { ar: 'زيادة عدد قضبان التحكم داخل القلب', en: 'Greater number of control rods in the core' },
          { ar: 'استخدام وعاء ضغط فولاذي سميك', en: 'Use of a thick steel pressure vessel' },
        ],
        correctIndex: 1,
        explanation: {
          ar: 'ذرة الديوتيريوم (²H) تحتوي بالفعل على نيوترون إضافي مما يخفض المقطع العرضي لامتصاص النيوترونات جذرياً، فيتحقق اقتصاد نيوتروني يكفي لليورانيوم الطبيعي (0.71% U-235).',
          en: 'Deuterium (²H) already contains an extra neutron, dramatically cutting parasitic neutron absorption and enabling natural-uranium criticality.',
        },
      },
      {
        id: 'b2',
        question: { ar: 'أي من المحطات التالية تستخدم تصميماً بوعاء ضغط فولاذي رأسي مفرد (Siemens-KWU) بدلاً من أنابيب الضغط الأفقية؟', en: 'Which stations use a single vertical steel pressure vessel (Siemens-KWU) instead of horizontal pressure tubes?' },
        options: [
          { ar: 'محطة بروس (كندا)', en: 'Bruce (Canada)' },
          { ar: 'محطة تشيرنافودا (رومانيا)', en: 'Cernavodă (Romania)' },
          { ar: 'أتوتشا 1 وأتوتشا 2 (الأرجنتين)', en: 'Atucha I & II (Argentina)' },
          { ar: 'محطة وولسونغ (كوريا الجنوبية)', en: 'Wolsong (South Korea)' },
        ],
        correctIndex: 2,
        explanation: {
          ar: 'أتوتشا 1 وأتوتشا 2 في الأرجنتين هما المفاعلان التجاريان الوحيدان في العالم بتصميم الماء الثقيل ذي الوعاء الضغطي الفولاذي الواحد من شركة Siemens-KWU.',
          en: 'Atucha I and II in Argentina are the sole commercial representatives of the Siemens-KWU pressure-vessel PHWR design.',
        },
      },
      {
        id: 'b3',
        question: { ar: 'من أي سبيكة تُصنع أنابيب الضغط الحديثة في مفاعلات CANDU؟', en: 'Which alloy is used for modern CANDU pressure tubes?' },
        options: [
          { ar: 'الفولاذ المقاوم للصدأ 304L', en: '304L Stainless Steel' },
          { ar: 'النحاس النقي', en: 'Pure Copper' },
          { ar: 'Zr-2.5%Nb (زركونيوم–نيوبيوم)', en: 'Zr-2.5%Nb (Zirconium–Niobium)' },
          { ar: 'الألمنيوم المقوى', en: 'Reinforced Aluminum' },
        ],
        correctIndex: 2,
        explanation: {
          ar: 'تجمع سبيكة Zr-2.5%Nb المشغولة على البارد بين قوة الشد العالية لتحمل ~10 MPa وانخفاض امتصاص النيوترونات ومقاومة الزحف الإشعاعي.',
          en: 'Cold-worked Zr-2.5%Nb combines high tensile strength (~10 MPa rating) with low neutron absorption.',
        },
      },
    ],
  },
  {
    id: 'q-safety',
    title: { ar: 'الاختبار 2: أنظمة السلامة والحماية', en: 'Quiz 2: Safety & Protection Systems' },
    description: { ar: 'أسئلة حول SDS1/SDS2 والاحتواء النووي ومبادئ الدفاع في العمق.', en: 'Check knowledge of SDS1/SDS2, containment, and Defense in Depth.' },
    questions: [
      {
        id: 's1',
        question: { ar: 'كيف يعمل نظام الإيقاف الآمن الثاني (SDS2) في مفاعلات CANDU؟', en: 'How does Shutdown System 2 (SDS2) operate in CANDU reactors?' },
        options: [
          { ar: 'إيقاف مضخات التبريد الرئيسية فوراً', en: 'Tripping the primary coolant pumps' },
          { ar: 'حقن محلول نترات الغادولينيوم السائل داخل المهدئ باستخدام هيليوم مضغوط', en: 'Pressurized helium injection of liquid gadolinium nitrate into the moderator' },
          { ar: 'تفريغ وعاء الكالاندريا من الماء الثقيل', en: 'Draining the entire calandria tank' },
          { ar: 'فتح صمامات التوربين الثانوية', en: 'Opening secondary turbine bypass valves' },
        ],
        correctIndex: 1,
        explanation: {
          ar: 'يضمن SDS2 التنوع الفيزيائي الكامل عن SDS1 (إسقاط قضبان الكادميوم الميكانيكية) بإيقاف التفاعل خلال ~1–2 ثانية بحقن ماص سائل للنيوترونات.',
          en: 'SDS2 provides complete physical diversity from SDS1 (mechanical rod drop) by injecting liquid gadolinium poison directly into the moderator.',
        },
      },
      {
        id: 's2',
        question: { ar: 'ما الغرض من الفجوة الغازية الحلقية بين أنبوب الضغط وأنبوب الكالاندريا؟', en: 'What is the purpose of the gas-filled annulus between the pressure tube and calandria tube?' },
        options: [
          { ar: 'تسريع تدفق البخار إلى التوربين', en: 'Accelerating steam flow to the turbine' },
          { ar: 'العزل الحراري بين المبرد الساخن (~300°م) والمهدئ البارد (~70°م) وكشف التسربات المبكرة', en: 'Thermal insulation between hot coolant and cool moderator plus early leak detection' },
          { ar: 'إنتاج النظائر الطبية مباشرة', en: 'Direct production of medical isotopes' },
          { ar: 'رفع ضغط المهدئ إلى 15 ميغاباسكال', en: 'Pressurizing the moderator to 15 MPa' },
        ],
        correctIndex: 1,
        explanation: {
          ar: 'يمنع الغاز الجاف (CO₂/N₂) فقدان حرارة المبرد نحو المهدئ ويُستخدم في المراقبة الفورية للرطوبة تطبيقاً لمبدأ التسرب قبل الكسر (LBB).',
          en: 'Dry circulating annulus gas minimizes parasitic heat loss and enables early leak detection under Leak-Before-Break criteria.',
        },
      },
    ],
  },
];

export const SCIENTIFIC_QA = [
  {
    q: { ar: 'هل يمكن لمفاعل الماء الثقيل العمل بوقود اليورانيوم المخصب طفيفاً؟', en: 'Can heavy water reactors operate with slightly enriched uranium (SEU)?' },
    a: { ar: 'نعم، تُشغَّل محطتا أتوتشا 1 و2 في الأرجنتين فعلياً بوقود SEU (حوالي 0.85–0.9% U-235)، مما ضاعف تقريباً معدل استهلاك الوقود وخفّض حجم النفايات السنوية مقارنة باليورانيوم الطبيعي.', en: 'Yes. Argentina’s Atucha I & II commercially use SEU (~0.85–0.9% U-235), roughly doubling fuel burnup and reducing spent fuel discharge volume.' },
  },
  {
    q: { ar: 'ما الفرق بين الدولة المصنعة للتكنولوجيا والدولة المشغلة؟', en: 'What distinguishes a technology originator from an operator country?' },
    a: { ar: 'كندا (AECL/AtkinsRéalis) هي المطورة الأصلية لخط CANDU، وألمانيا (Siemens-KWU) لتصميم أتوتشا. بينما طورت الهند سلسلتها الوطنية المستقلة استناداً لنقل مبكر. أما رومانيا وكوريا الجنوبية والصين وباكستان فهي دول مشغلة اشترت تصاميم كندية (مع تميز كوريا والصين بريادة مستقلة في مفاعلات PWR لا HWR).', en: 'Canada originated CANDU and Germany’s Siemens-KWU designed Atucha’s vessel PHWR. India adapted early transfers into an indigenous series. Romania, South Korea, China, and Pakistan operate imported Canadian units (note South Korea and China lead separate domestic PWR lines).' },
  },
  {
    q: { ar: 'لماذا تفصل مفاعلات CANDU بين المبرد والمهدئ؟', en: 'Why do CANDU reactors separate the coolant and moderator?' },
    a: { ar: 'يتيح الفصل بقاء المهدئ بارداً (~70°م) عند ضغط جوي تقريباً؛ مما يوفر مشتتاً حرارياً سلبياً هائلاً، ويبعد قضبان التحكم عن الضغط العالي، ويحقق كفاءة تهدئة أعلى، ويسمح باستبدال أنابيب الضغط الفردية لإطالة عمر المحطة.', en: 'Separation keeps the moderator cool (~70°C) and near atmospheric pressure — creating a massive passive heat sink, eliminating rod-ejection hazards, maximizing moderation efficiency, and allowing modular retubing.' },
  },
  {
    q: { ar: 'هل يعني تشغيل محطة KANUPP-1 تاريخياً أن باكستان تشغل مفاعل ماء ثقيل حالياً؟', en: 'Does Pakistan currently operate a commercial heavy-water power reactor?' },
    a: { ar: 'لا؛ أُوقفت وحدة KANUPP-1 (CANDU-137) نهائياً في 1 أغسطس 2021 بعد نحو 50 عاماً من التشغيل. أما وحدتا كراتشي 2 و3 الجديدتان فهما من طراز Hualong One (ماء خفيف مضغوط PWR).', en: 'No. KANUPP-1 (CANDU-137) permanently shut down on August 1, 2021 after nearly 50 years. Modern Karachi 2 & 3 units are Hualong One PWRs.' },
  },
];

export const OFFICIAL_REFERENCES = [
  {
    id: 'ref-iaea-pris',
    title: 'IAEA — Power Reactor Information System (PRIS)',
    org: 'International Atomic Energy Agency',
    year: '2026',
    url: 'https://pris.iaea.org/',
    scope: { ar: 'البيانات الرسمية لعدد المفاعلات العاملة والقدرات وتواريخ الإيقاف وإعادة التأهيل عالمياً.', en: 'Authoritative global database for operating units, capacities, shutdowns, and load factors.' },
  },
  {
    id: 'ref-cnsc',
    title: 'Canadian Nuclear Safety Commission (CNSC) — CANDU Regulatory Oversight',
    org: 'CNSC Canada',
    year: '2026',
    url: 'https://www.cnsc-ccsn.gc.ca/',
    scope: { ar: 'المعايير التنظيمية، متطلبات السلامة (REGDOC-2.5.2)، وفحوصات أنابيب الضغط ومعيار LBB.', en: 'Regulatory standards, safety documents, and fitness-for-service requirements for pressure tubes.' },
  },
  {
    id: 'ref-wna',
    title: 'World Nuclear Association — Heavy Water Reactors & Country Profiles',
    org: 'World Nuclear Association',
    year: '2026',
    url: 'https://world-nuclear.org/',
    scope: { ar: 'تقارير الأسطول النووي في كندا والهند ورومانيا والأرجنتين وكوريا الجنوبية والصين وباكستان.', en: 'Up-to-date country profiles and PHWR/CANDU technical summaries.' },
  },
  {
    id: 'ref-cnl',
    title: 'Canadian Nuclear Laboratories (CNL) — Chalk River Heritage & R&D',
    org: 'CNL',
    year: '2026',
    url: 'https://www.cnl.ca/',
    scope: { ar: 'تاريخ مفاعلات ZEEP وNRX وNRU وأبحاث المواد والوقود المتقدم والنظائر الطبية.', en: 'Historical archives of ZEEP/NRX/NRU and contemporary heavy-water materials research.' },
  },
  {
    id: 'ref-oecd-nea',
    title: 'OECD Nuclear Energy Agency (NEA) — Safety & Technology Reports',
    org: 'OECD/NEA',
    year: '2025',
    url: 'https://www.oecd-nea.org/',
    scope: { ar: 'الدراسات المقارنة بين أنظمة المفاعلات وإدارة النفايات واقتصاديات دورات الوقود.', en: 'Comparative reactor assessments, waste disposal science, and fuel-cycle economics.' },
  },
  {
    id: 'ref-unene-candu',
    title: 'CANDU Fundamentals & The Essential CANDU Textbook',
    org: 'University Network of Excellence in Nuclear Engineering (UNENE)',
    year: 'Open Educational Resource',
    url: 'https://www.nuceng.ca/candu/',
    scope: { ar: 'مرجع جامعي مفتوح يشرح فيزياء القلب، الدائرة الأولية، أنظمة التحكم، والاحتواء النووي.', en: 'Open university textbook covering reactor physics, PHT loops, I&C, and containment.' },
  },
];
