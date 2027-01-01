import { ReactorTypeEntry } from '../types';

export const REACTOR_TYPES: ReactorTypeEntry[] = [
  {
    id: 'candu',
    title: {
      ar: 'مفاعلات CANDU (كندا ديوتيريوم يورانيوم)',
      en: 'CANDU Reactors (Canada Deuterium Uranium)',
    },
    shortLabel: { ar: 'CANDU', en: 'CANDU' },
    classification: {
      ar: 'مفاعل أنابيب ضغط أفقية يعمل بالماء الثقيل واليورانيوم الطبيعي',
      en: 'Horizontal Pressure-Tube Heavy Water Reactor',
    },
    moderator: {
      ar: 'الماء الثقيل (D₂O) عند ضغط منخفض ودرجة حرارة ~70°م',
      en: 'Heavy Water (D₂O) at low pressure and ~70°C',
    },
    coolant: {
      ar: 'الماء الثقيل (D₂O) المضغوط عند ~10 ميغاباسكال و~310°م',
      en: 'Pressurized Heavy Water (D₂O) at ~10 MPa and ~310°C',
    },
    fuelConcept: {
      ar: 'ثاني أكسيد اليورانيوم الطبيعي (0.71% U-235) في حزم قصيرة',
      en: 'Natural UO₂ (0.71% U-235) in short 37-element bundles',
    },
    vesselType: {
      ar: 'وعاء كالاندريا أفقي منخفض الضغط تخترقه أنابيب ضغط',
      en: 'Horizontal low-pressure calandria penetrated by pressure tubes',
    },
    typicalOutput: '500 – 900 MWe',
    summary: {
      ar: 'يمثل تصميم CANDU الذي طورته كندا (AECL) النموذج المرجعي الأبرز لمفاعلات الماء الثقيل التجارية. يتميز بفصل تام بين المهدئ البارد منخفض الضغط والمبرد الساخن عالي الضغط داخل مئات أنابيب الضغط الفردية، مما يسمح بتبديل الوقود أثناء تشغيل المفاعل دون إيقافه.',
      en: 'Developed in Canada by AECL, the CANDU design is the flagship commercial heavy-water power reactor. It completely separates the cool, low-pressure moderator from the hot, high-pressure coolant inside hundreds of individual pressure tubes, enabling continuous on-power refuelling.',
    },
    scientificPrinciple: {
      ar: 'يتيح انخفاض المقطع العرضي لامتصاص النيوترونات في الديوتيريوم تحقيق اقتصاد نيوتروني عالٍ للغاية يسمح باستمرار التفاعل المتسلسل باستخدام اليورانيوم الطبيعي غير المخصب، مع معامل فراغ موجب يستوجب أنظمة إيقاف سريعة ومستقلة.',
      en: 'Deuterium’s extremely low neutron absorption cross-section delivers exceptional neutron economy, sustaining a chain reaction with unenriched natural uranium. Design control accommodates a positive coolant void reactivity coefficient using two independent fast shutdown systems.',
    },
    engineeringDetails: {
      ar: [
        'تتراوح أعداد قنوات الوقود الأفقية من 380 قناة (CANDU-6) إلى 480 قناة (Darlington).',
        'تحتوي كل قناة وقود على 12 حزمة وقود بطول ~49.5 سم من سبيكة زيركالوي-4.',
        'يُصنع أنبوب الضغط من سبيكة Zr-2.5%Nb لتحمل الضغط والحرارة ومقاومة الزحف الإشعاعي.',
        'تُنفذ عملية التزود بالوقود أثناء التشغيل عبر آلتين متقابلتين للتحميل والتفريغ على وجهي القلب.',
      ],
      en: [
        'Horizontal fuel channel counts range from 380 (CANDU-6) up to 480 (Darlington multi-unit).',
        'Each channel contains a string of 12 short fuel bundles (~49.5 cm each) clad in Zircaloy-4.',
        'Pressure tubes use cold-worked Zr-2.5%Nb alloy for strength, low neutron absorption, and creep resistance.',
        'On-power refuelling uses two opposing robotic fuelling machines coupled to each face of the core.',
      ],
    },
    historicalContext: {
      ar: 'انبثق تصميم CANDU من خبرة مختبرات تشوك ريفر (ZEEP 1945، NRX 1947، NRU 1957)، وتجسد تجارياً في NPD (1962) وDouglas Point (1967) ثم Pickering وBruce وDarlington، وصولاً إلى تصميم CANDU-6 المصدر دولياً.',
      en: 'CANDU evolved from Chalk River research reactors (ZEEP 1945, NRX 1947, NRU 1957) into the NPD demonstration unit (1962), Douglas Point (1967), Ontario’s multi-unit stations, and the exported CANDU-6 design.',
    },
    keyExamples: {
      ar: 'Bruce (كندا)، Darlington (كندا)، Point Lepreau (كندا)، Cernavodă (رومانيا)، Wolsong (كوريا الجنوبية)، Embalse (الأرجنتين)، Qinshan III (الصين).',
      en: 'Bruce (Canada), Darlington (Canada), Point Lepreau (Canada), Cernavodă (Romania), Wolsong (South Korea), Embalse (Argentina), Qinshan III (China).',
    },
    advantages: {
      ar: [
        'العمل باليورانيوم الطبيعي دون الحاجة لمنشآت تخصيب.',
        'تبديل الوقود أثناء التشغيل مما يرفع معامل الجاهزية والسعة.',
        'مرونة عالية في استخدام وقود بديل مثل اليورانيوم المعاد تدويره أو الثوريوم (نظرياً وبحثياً).',
        'سهولة استبدال أنابيب الضغط أثناء عمليات إعادة التأهيل لإطالة العمر التشغيلي 30 عاماً إضافية.',
      ],
      en: [
        'Operates on natural uranium without requiring uranium enrichment plants.',
        'On-power refuelling supports very high capacity and availability factors.',
        'High fuel flexibility (studied for recycled uranium, low-enriched uranium, and thorium cycles).',
        'Modular pressure tubes can be retubed during mid-life refurbishment for 30+ extra years.',
      ],
    },
    limitations: {
      ar: [
        'ارتفاع التكلفة الرأسمالية الأولية بسبب كميات الماء الثقيل الكبيرة.',
        'ضرورة إدارة انبعاثات التريتيوم الناتج عن تنشيط الديوتيريوم بالنيوترونات.',
        'انخفاض نسبي في الكفاءة الحرارية (~30–31%) مقارنة ببعض المفاعلات ذات درجات الحرارة الأعلى.',
        'احتياج إلى متابعة دقيقة لزحف واستطالة أنابيب الضغط بمرور الزمن.',
      ],
      en: [
        'High upfront capital cost due to large heavy water inventory requirements.',
        'Requires dedicated tritium management resulting from deuterium neutron activation.',
        'Modest thermal efficiency (~30–31%) relative to higher-temperature gas or liquid-metal systems.',
        'Pressure tubes require rigorous non-destructive monitoring for axial elongation and creep.',
      ],
    },
    photoId: 'bruce-aerial',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'phwr-india',
    title: {
      ar: 'مفاعلات الماء الثقيل المضغوط الوطنية (PHWR)',
      en: 'Indigenous Pressurized Heavy Water Reactors (PHWR)',
    },
    shortLabel: { ar: 'PHWR', en: 'PHWR' },
    classification: {
      ar: 'فئة عامة تشمل CANDU والسلسلة الهندية الوطنية (220 / 540 / 700 MWe)',
      en: 'Broad class encompassing CANDU and India’s indigenous 220/540/700 MWe fleet',
    },
    moderator: {
      ar: 'الماء الثقيل (D₂O) منفصل داخل الكالاندريا',
      en: 'Heavy Water (D₂O) inside a separate calandria',
    },
    coolant: {
      ar: 'الماء الثقيل (D₂O) عالي الضغط',
      en: 'High-pressure Heavy Water (D₂O)',
    },
    fuelConcept: {
      ar: 'أكسيد اليورانيوم الطبيعي (19 عنصراً في فئة 220؛ و37 عنصراً في 540/700)',
      en: 'Natural UO₂ bundles (19-element in 220 MWe; 37-element in 540/700 MWe)',
    },
    vesselType: {
      ar: 'أنابيب ضغط أفقية مع احتواء مزدوج مملوء بالبخار المكثف في التصاميم الهندية',
      en: 'Horizontal pressure tubes with double containment and suppression pool (Indian design)',
    },
    typicalOutput: '220 – 700 MWe',
    summary: {
      ar: 'يشير مصطلح PHWR إلى فئة المفاعلات المبردة والمهدأة بالماء الثقيل المضغوط. وقد بنت الهند على التصميم الكندي المبكر (Douglas Point) سلسلة وطنية مستقلة بالكامل عبر BARC وNPCIL شملت تحسينات هندسية فريدة مثل بركة كبت البخار والاحتواء المزدوج وصولاً إلى وحدات 700 ميغاواط.',
      en: 'PHWR is the overarching reactor family for pressurized heavy-water cooled and moderated designs. Building on early Canadian collaboration (Douglas Point), India’s BARC and NPCIL engineered a fully indigenous fleet featuring unique double containment, vapor suppression pools, and partial boiling in 700 MWe units.',
    },
    scientificPrinciple: {
      ar: 'تعتمد التصاميم الهندية الأحدث (700 MWe) على غليان جزئي محدود بنسبة ضئيلة عند مخارج قنوات الوقود لزيادة قدرة نقل الحرارة دون التخلي عن سلامة الكتلة الحرارية الكبيرة للمهدئ.',
      en: 'Modern Indian 700 MWe PHWRs permit controlled limited boiling (~3–4% quality) at channel outlets to boost heat extraction capacity while retaining the large passive heat sink of the moderator.',
    },
    engineeringDetails: {
      ar: [
        'الانتقال من أنابيب Zircaloy-2 في الوحدات المبكرة إلى Zr-2.5%Nb لرفع مقاومة الزحف.',
        'إضافة نظام إزالة الحرارة المتبقية السلبي (PDHRS) في وحدات 700 MWe.',
        'استخدام احتواء خرساني مزدوج مدمج ببركة كبت بخار بدلاً من مبنى التفريغ الكندي.',
      ],
      en: [
        'Upgraded pressure tubes from Zircaloy-2 to Zr-2.5%Nb alloy for enhanced service life.',
        'Integrated Passive Decay Heat Removal Systems (PDHRS) in the 700 MWe generation.',
        'Double concrete containment with a vapor suppression pool instead of a multi-unit vacuum building.',
      ],
    },
    historicalContext: {
      ar: 'بدأ التعاون في راواتبهاتا (RAPS-1) في ستينيات القرن الماضي، وبعد توقف التعاون الدولي طورت الهند تصاميمها محلياً بداية من RAPS-2 ثم MAPS وNAPS وKAPS وKaiga وصولاً إلى KAPS-3/4 وRAPP-7/8.',
      en: 'Initiated at Rawatbhata (RAPS-1) in the 1960s, India subsequently achieved full self-reliance across MAPS, NAPS, KAPS, Kaiga, Tarapur 3–4, and the flagship 700 MWe series (KAPS-3/4, RAPP-7/8).',
    },
    keyExamples: {
      ar: 'Kakrapar 1–4، Rajasthan 2–8، Kaiga 1–4، Narora 1–2، Tarapur 3–4.',
      en: 'Kakrapar 1–4, Rajasthan 2–8, Kaiga 1–4, Narora 1–2, Tarapur 3–4.',
    },
    advantages: {
      ar: [
        'قابلية التوطين الصناعي الكامل لسلاسل إمداد المكونات والماء الثقيل.',
        'ميزات سلامة سلبية متطورة في الجيل 700 MWe.',
        'اعتماد على الوقود الطبيعي المحلي المتوافر بتركيزات أقل عالمياً.',
      ],
      en: [
        'Demonstrated full domestic manufacturing capability across pressure tubes, fuel, and heavy water.',
        'Enhanced passive safety margins in the 700 MWe PHWR generation.',
        'Reduces dependence on external uranium enrichment services.',
      ],
    },
    limitations: {
      ar: [
        'الوحدات المبكرة (220 MWe) ذات قدرة إنتاجية أصغر لكل وحدة مقارنة بمحطات 1000+ MWe.',
        'متطلبات صيانة متخصصة لأنظمة إحكام الماء الثقيل.',
      ],
      en: [
        'Earlier 220 MWe units have smaller per-unit output than modern gigawatt-scale reactors.',
        'Requires strict heavy water leak-recovery and purification systems.',
      ],
    },
    photoId: 'kakrapar-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'pressurized-heavy-water-principles',
    title: {
      ar: 'مفاعلات الماء الثقيل المضغوط (المبدأ الهندسي العام)',
      en: 'Pressurized Heavy Water Design Principles',
    },
    shortLabel: { ar: 'مبدأ الضغوط', en: 'Pressurized Concept' },
    classification: {
      ar: 'تصنيف ديناميكي حراري يبقي المبرد في الطور السائل غالباً',
      en: 'Thermodynamic class suppressing bulk coolant boiling',
    },
    moderator: {
      ar: 'D₂O (عادة منفصل حرارياً أو مدمج بضغط موازن)',
      en: 'D₂O (thermally isolated or pressure-equalized)',
    },
    coolant: {
      ar: 'D₂O عند ضغط 9.9–11.5 ميغاباسكال لمنع الغليان الكلي',
      en: 'D₂O pressurized to 9.9–11.5 MPa to suppress bulk boiling',
    },
    fuelConcept: {
      ar: 'يورانيوم طبيعي أو مخصب بنسبة طفيفة جداً (SEU 0.85–1.2%)',
      en: 'Natural uranium or slightly enriched uranium (SEU ~0.85–1.2%)',
    },
    vesselType: {
      ar: 'أنابيب ضغط (CANDU/PHWR) أو وعاء ضغط فولاذي (Atucha)',
      en: 'Either pressure tubes (CANDU/PHWR) or steel pressure vessel (Atucha)',
    },
    typicalOutput: '137 – 900 MWe',
    summary: {
      ar: 'يركز هذا التصنيف على المبدأ الفيزيائي الحراري المشترك: إبقاء سائل التبريد من الماء الثقيل تحت ضغط مرتفع داخل الدائرة الأولية لنقل الحرارة إلى مولدات البخار، حيث يُغلى الماء العادي (H₂O) في الدائرة الثانوية لإدارة التوربينات.',
      en: 'This engineering principle centers on keeping the heavy-water primary coolant pressurized so it transfers core heat as a high-temperature liquid (or very low-quality two-phase mix) to steam generators, which boil ordinary light water (H₂O) in an isolated secondary circuit.',
    },
    scientificPrinciple: {
      ar: 'فصل الدائرة الأولية (الماء الثقيل المشع والمكلف) عن الدائرة الثانوية (الماء العادي) يحمي التوربينات من التلوث الإشعاعي ويحافظ على مخزون الماء الثقيل داخل حلقة مغلقة عالية الإحكام.',
      en: 'Isolating the radioactive, high-cost primary D₂O loop from the secondary H₂O turbine loop keeps the turbine hall free of heavy-water tritium/radioactivity and minimizes costly heavy water inventory.',
    },
    engineeringDetails: {
      ar: [
        'دائرة تبريد أولية مزدوجة الحلقات (Figure-of-Eight) في معظم تصاميم أنابيب الضغط.',
        'مضخات تبريد رئيسية عالية الكفاءة للحفاظ على تدفق الديوتيريوم داخل القنوات.',
        'أنظمة استرداد وتجفيف (Dryers) لالتقاط أي بخار ماء ثقيل داخل الاحتواء.',
      ],
      en: [
        'Figure-of-eight bidirectional primary heat transport loops reduce local core power tilts.',
        'High-head primary coolant pumps sustain steady D₂O flow across parallel channels.',
        'Dedicated vapor recovery dryers capture trace D₂O leakage within the containment atmosphere.',
      ],
    },
    historicalContext: {
      ar: 'أصبح المبدأ المضغوط السائد عالمياً بعد مقارنته بمفاهيم الماء الثقيل المغلي والغاز المبرد، نظراً للاستقرار التشغيلي والنضج الهندسي لمولدات البخار ذات الأنابيب U.',
      en: 'Pressurized heavy water loops became the dominant commercial configuration after outperforming early boiling or organic-cooled concepts in reliability and maintainability.',
    },
    keyExamples: {
      ar: 'كافة محطات CANDU وPHWR الهندية ومحطتا أتوتشا في الأرجنتين.',
      en: 'All commercial CANDU stations, India’s PHWR fleet, and Argentina’s Atucha units.',
    },
    advantages: {
      ar: [
        'حماية التوربينات والمكثفات من التلوث الإشعاعي.',
        'استقرار حراري عالٍ وكفاءة نقل حرارة مثبتة على مدى عقود.',
      ],
      en: [
        'Keeps steam turbines and condensers radiologically clean.',
        'Mature thermal-hydraulic behavior demonstrated over thousands of reactor-years.',
      ],
    },
    limitations: {
      ar: [
        'تحتاج إلى مولدات بخار كبيرة ومكلفة ومضخات تدوير أولية عالية القدرة.',
        'درجة حرارة البخار محدودة بحدود الضغط التشغيلي للدائرة الأولية.',
      ],
      en: [
        'Requires large steam generators and high-power primary circulating pumps.',
        'Steam temperature and thermodynamic efficiency are bounded by primary loop pressure.',
      ],
    },
    photoId: 'darlington-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'pressure-vessel-hwr',
    title: {
      ar: 'مفاعلات الماء الثقيل ذات الأوعية الضغطية (PV-PHWR)',
      en: 'Pressure-Vessel Heavy Water Reactors (Siemens KWU)',
    },
    shortLabel: { ar: 'وعاء ضغطي', en: 'Pressure Vessel' },
    classification: {
      ar: 'وعاء ضغط فولاذي رأسي مفرد مشابه لمفاعلات PWR لكن بماء ثقيل',
      en: 'Vertical single steel pressure vessel using heavy water',
    },
    moderator: {
      ar: 'D₂O عند نفس ضغط المبرد تقريباً ولكن بدرجة حرارة أقل داخل خزان داخلي',
      en: 'D₂O at near-equal pressure but cooler temperature in an internal tank',
    },
    coolant: {
      ar: 'D₂O مضغوط يتدفق عمودياً عبر قنوات الوقود',
      en: 'Pressurized D₂O flowing vertically through fuel channels',
    },
    fuelConcept: {
      ar: 'يورانيوم طبيعي تاريخياً، ثم تحول إلى مخصب بنسبة طفيفة (0.85–0.9% U-235)',
      en: 'Originally natural uranium; upgraded to slightly enriched uranium (0.85–0.9% U-235)',
    },
    vesselType: {
      ar: 'وعاء ضغط فولاذي سميك الجدار (PWR-like Heavy Steel Vessel)',
      en: 'Massive heavy-walled vertical steel pressure vessel',
    },
    typicalOutput: '360 – 745 MWe',
    summary: {
      ar: 'تعد محطتا أتوتشا 1 وأتوتشا 2 في الأرجنتين الممثلَين التجاريَين الوحيدَين في العالم لهذا التصميم الألماني (Siemens-KWU). بدلاً من الكالاندريا الأفقية وأنابيب الضغط الفردية، يُحاط قلب المفاعل كله بوعاء فولاذي ضخم رأسي مشابه لمفاعلات الماء المضغوط PWR، مع الاحتفاظ بإمكانية التبديل العمودي للوقود أثناء التشغيل.',
      en: 'Argentina’s Atucha I and II are the world’s only commercial representatives of the Siemens-KWU pressure-vessel PHWR design. Instead of a horizontal calandria with pressure tubes, the entire core sits inside a massive vertical steel pressure vessel resembling a PWR while still permitting vertical on-power refuelling.',
    },
    scientificPrinciple: {
      ar: 'يظل المهدئ والمبرد في توازن ضغط تقريبي عبر خزان مهدئ داخلي معزول حرارياً عن قنوات التبريد الرأسية؛ وهذا يزيل حاجة القنوات إلى جدران مقاومة للضغط العالي لكنه يفرض صناعة وعاء ضغط هائل الحجم.',
      en: 'Moderator and coolant operate at roughly equal pressures across a thermally insulated internal moderator tank, removing high-pressure tube stresses at the cost of fabricating one of the largest reactor pressure vessels ever built.',
    },
    engineeringDetails: {
      ar: [
        'يزن وعاء الضغط في أتوتشا 2 نحو 1000 طن، مما تطلب قدرات تصنيع فولاذية ثقيلة استثنائية.',
        'يسمح التحول إلى اليورانيوم المخصب طفيفاً (SEU) بمضاعفة معدل الاحتراق تقريباً وتقليل النفايات.',
        'تُدخل آلة الوقود الحزم العمودية الطويلة من أعلى الغطاء العلوي أثناء التشغيل.',
      ],
      en: [
        'Atucha II’s steel pressure vessel weighs approximately 1,000 tonnes, requiring rare heavy-forging capacity.',
        'Transitioning to slightly enriched uranium (SEU) substantially increases burnup and reduces spent fuel volume.',
        'Vertical fuel assemblies are swapped on-power from the top closure head.',
      ],
    },
    historicalContext: {
      ar: 'طُوّر التصميم في ألمانيا انطلاقاً من المفاعل البحثي MZFR (1966) واختارته الأرجنتين لموقع أتوتشا 1 (بدأ التشغيل 1974) وأتوتشا 2 (ربط بالشبكة 2014)، دون تكراره في دول أخرى لاحقاً بسبب قيود تصنيع الأوعية الضخمة.',
      en: 'Evolved from Germany’s MZFR prototype (1966), Siemens-KWU built Atucha I (1974) and supplied Atucha II (grid-connected 2014) for Argentina. Massive vessel forging constraints prevented wider commercial export.',
    },
    keyExamples: {
      ar: 'Atucha I (Juan Domingo Perón) وAtucha II (Néstor Kirchner) في الأرجنتين.',
      en: 'Atucha I and Atucha II in Argentina (historic prototype: MZFR, Germany).',
    },
    advantages: {
      ar: [
        'متانة وعاء الضغط الفولاذي وسجل ممتاز في مقاومة التسربات الصغيرة.',
        'احتفاظ بميزة التزود بالوقود أثناء التشغيل مع أداء جيد للوقود SEU.',
      ],
      en: [
        'Robust single steel pressure boundary reduces distributed leak pathways.',
        'Retains on-power refuelling and benefits markedly from SEU fuel adoption.',
      ],
    },
    limitations: {
      ar: [
        'تكلفة وتعقيد تصنيع الوعاء الفولاذي الضخم ونقله.',
        'تعذر استبدال الوعاء نفسه عند تقادم الفولاذ مقارنة باستبدال أنابيب الضغط في CANDU.',
      ],
      en: [
        'Extreme cost and manufacturing bottlenecks of forging massive steel vessels.',
        'Unlike CANDU pressure tubes, the reactor pressure vessel itself cannot be replaced.',
      ],
    },
    photoId: 'atucha-complex',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'research-hwr',
    title: {
      ar: 'مفاعلات الماء الثقيل البحثية',
      en: 'Heavy Water Research Reactors',
    },
    shortLabel: { ar: 'بحثية', en: 'Research' },
    classification: {
      ar: 'مفاعلات فيض نيوتروني عالٍ لإنتاج النظائر الطبية وأبحاث المواد',
      en: 'High-neutron-flux facilities for isotopes and materials science',
    },
    moderator: {
      ar: 'الماء الثقيل (D₂O) لتحقيق حجم قلب مدمج وفيض نيوترونات حرارية مرتفع',
      en: 'Heavy Water (D₂O) for spacious, high thermal neutron flux cores',
    },
    coolant: {
      ar: 'ماء ثقيل أو ماء عادي عند ضغوط ودرجات حرارة منخفضة',
      en: 'Heavy water or light water at low pressure and temperature',
    },
    fuelConcept: {
      ar: 'وقود بحثي عالي الكفاءة (تطور عالمياً من HEU إلى وقود منخفض التخصيب LEU)',
      en: 'Research plate/rod assemblies (globally converted from HEU to LEU)',
    },
    vesselType: {
      ar: 'خزان ألمنيوم أو فولاذ مقاوم للصدأ مفتوح أو مضغوط بشكل خفيف',
      en: 'Low-pressure aluminum or stainless-steel reactor tank',
    },
    typicalOutput: '0 MW – 135 MWth',
    summary: {
      ar: 'لا تهدف هذه المفاعلات إلى توليد الكهرباء بل إلى توفير فيض نيوتروني مكثف لدراسة المواد النووية، وتصوير النيوترونات، وإنتاج النظائر الطبية المشعة مثل الموليبدينوم-99 المستخدم في تشخيص ملايين المرضى سنوياً.',
      en: 'Heavy water research reactors prioritize intense thermal neutron flux over electrical output. They underpin materials irradiation testing, neutron scattering research, and global production of medical radioisotopes such as Molybdenum-99.',
    },
    scientificPrinciple: {
      ar: 'يسمح انخفاض امتصاص الديوتيريوم بوجود حيز واسع للعينات الاختبارية والحزم النيوترونية دون إطفاء التفاعل المتسلسل، مع إزالة حرارة منخفضة الضغط لا تحتاج إلى توربينات.',
      en: 'Low absorption in D₂O allows large experimental beam tubes and irradiation thimbles inside the reflector/moderator without collapsing criticality.',
    },
    engineeringDetails: {
      ar: [
        'يعد مفاعل ZEEP الكندي (1945) أول مفاعل يعمل خارج الولايات المتحدة الأمريكية.',
        'أنتج مفاعل NRU (135 MWth، 1957–2018) قسماً رئيسياً من إمدادات النظائر الطبية العالمية.',
        'تضم الهند مفاعلي CIRUS (متوقف) وDHRUVA (100 MWth قيد التشغيل) لأبحاث المواد والنظائر.',
      ],
      en: [
        'Canada’s ZEEP (1945) was the first nuclear reactor to achieve criticality outside the United States.',
        'NRU (135 MWth, 1957–2018) supplied a major share of global medical diagnostic isotopes for decades.',
        'India’s DHRUVA (100 MWth) remains an active national neutron science and isotope reactor.',
      ],
    },
    historicalContext: {
      ar: 'مثلت المفاعلات البحثية الجيل التأسيسي الذي أتاح قياس المقاطع العرضية للنيوترونات واختبار حزم الوقود ومواد الكالاندريا قبل بناء أول محطة كهرباء تجارية.',
      en: 'Research reactors provided the empirical nuclear cross-sections, materials data, and fuel testing loops that made commercial CANDU and PHWR power plants possible.',
    },
    keyExamples: {
      ar: 'ZEEP، NRX، NRU (كندا)؛ DHRUVA، CIRUS (الهند)؛ FRM/FRJ-2 (ألمانيا تاريخياً).',
      en: 'ZEEP, NRX, NRU (Canada); DHRUVA, CIRUS (India); historic FRJ-2 (Germany).',
    },
    advantages: {
      ar: [
        'فيض نيوتروني حراري مرتفع وحجم متاح واسع لتجارب الفيزياء والمواد.',
        'درجات حرارة وضغوط تشغيلية منخفضة تقلل الطاقة الكامنة للحوادث.',
      ],
      en: [
        'High thermal neutron flux across large experimental volumes.',
        'Low-temperature, low-pressure operation limits stored mechanical energy.',
      ],
    },
    limitations: {
      ar: [
        'لا تنتج طاقة كهربائية تجارية.',
        'تتطلب معالجة وإدارة دقيقة للنظائر المشعة والتريتيوم وبرامج تحويل الوقود إلى LEU.',
      ],
      en: [
        'No commercial electrical generation.',
        'Requires specialized isotope handling, tritium control, and LEU fuel qualification.',
      ],
    },
    photoId: 'candu-fuel-bundles',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'hw-moderated-other',
    title: {
      ar: 'المفاعلات المهدأة بالماء الثقيل (بمبردات بديلة)',
      en: 'Heavy-Water-Moderated Reactors (Alternative Coolants)',
    },
    shortLabel: { ar: 'مهدئ فقط', en: 'D₂O Moderated' },
    classification: {
      ar: 'تصاميم هجينة تستخدم D₂O كمهدئ مع مبرد من الماء العادي المغلي أو الغاز',
      en: 'Hybrid concepts pairing D₂O moderation with boiling H₂O or gas coolants',
    },
    moderator: {
      ar: 'الماء الثقيل (D₂O) عند ضغط منخفض',
      en: 'Low-pressure Heavy Water (D₂O)',
    },
    coolant: {
      ar: 'ماء عادي مغلي (H₂O) أو غاز CO₂ أو سائل عضوي (في نماذج تاريخية)',
      en: 'Boiling light water (H₂O), CO₂ gas, or organic fluids (historic)',
    },
    fuelConcept: {
      ar: 'يورانيوم طبيعي أو منخفض التخصيب أو وقود MOX (مثل Fugen الياباني)',
      en: 'Natural uranium, LEU, or MOX fuel (e.g., Japan’s Fugen ATR)',
    },
    vesselType: {
      ar: 'أنابيب ضغط رأسية أو أفقية تفصل المهدئ D₂O عن المبرد البديل',
      en: 'Vertical or horizontal pressure tubes isolating D₂O moderator from coolant',
    },
    typicalOutput: '70 – 250 MWe (historic prototypes)',
    summary: {
      ar: 'اختبرت عدة دول هندسياً استخدام الماء الثقيل حصراً كمهدئ للنيوترونات للاستفادة من اقتصاده النيوتروني، مع استبدال مبرد الدائرة الأولية باختيارات أرخص أو أعلى حرارة مثل الماء العادي المغلي (SGHWR البريطاني، Gentilly-1 الكندي، Fugen الياباني) أو غاز CO₂ (EL-4 الفرنسي).',
      en: 'Several national programs tested using heavy water solely as the moderator while adopting lower-cost or hotter coolants such as boiling light water (UK SGHWR, Canada’s Gentilly-1, Japan’s Fugen ATR) or CO₂ gas (France’s EL-4).',
    },
    scientificPrinciple: {
      ar: 'تقليل كمية الماء الثقيل المطلوبة في النظام عبر حصره داخل الكالاندريا الثابتة منخفضة الضغط فقط، مما يقلص خطر فقدان D₂O في الدائرة الأولية عالية الضغط.',
      en: 'Confining D₂O strictly to the static, low-pressure calandria reduces heavy-water capital cost and eliminates high-pressure D₂O leak pathways.',
    },
    engineeringDetails: {
      ar: [
        'استخدم مفاعل Gentilly-1 الكندي ماءً عادياً مغلياً لكنه واجه تحديات في استقرار التفاعلية.',
        'عمل مفاعل Fugen الياباني (1979–2003) بنجاح على وقود MOX واليورانيوم المخصب طفيفاً.',
        'ركز تصميم ACR-1000 المقترح لاحقاً على الجمع بين تهدئة الماء الثقيل وتبريد الماء العادي بوقود SEU.',
      ],
      en: [
        'Canada’s Gentilly-1 tested boiling light water cooling with natural uranium but experienced void-stability challenges.',
        'Japan’s Fugen (1979–2003) successfully demonstrated MOX utilization inside a vertical D₂O-moderated core.',
        'Later concepts such as ACR-1000 proposed combining D₂O moderation with light-water cooling and low-enriched fuel.',
      ],
    },
    historicalContext: {
      ar: 'قدمت هذه النماذج التجريبية دروساً هندسية جوهرية حول معاملات الفراغ واستقرار التدفق ثنائي الطور، لكنها أوقفت تدريجياً لصالح المفاعلات التجارية القياسية (CANDU وPWR/BWR).',
      en: 'Although these prototypes delivered valuable thermal-hydraulic and void-coefficient lessons, none achieved wide commercial deployment compared with standard CANDU or LWR designs.',
    },
    keyExamples: {
      ar: 'SGHWR (المملكة المتحدة)، Fugen ATR (اليابان)، Gentilly-1 (كندا)، EL-4 (فرنسا).',
      en: 'SGHWR (UK), Fugen ATR (Japan), Gentilly-1 (Canada), EL-4 (France).',
    },
    advantages: {
      ar: [
        'خفض حجم الماء الثقيل المطلوب والتكلفة الرأسمالية المرتبطة به.',
        'إمكانية تحقيق كفاءة حرارية أعلى باستخدام الغاز أو الدورة البخارية المباشرة.',
      ],
      en: [
        'Lower heavy water inventory and capital expenditure.',
        'Potential for simpler direct steam cycles or higher gas outlet temperatures.',
      ],
    },
    limitations: {
      ar: [
        'تعقيدات في استقرار التفاعل مع تكون فراغات البخار في الماء العادي.',
        'زيادة امتصاص النيوترونات إذا استُخدم الماء العادي كمبرد مما يفرض استخدام وقود مخصب.',
      ],
      en: [
        'Complex two-phase void reactivity feedback dynamics.',
        'Light-water coolant absorption generally mandates slightly enriched uranium fuel.',
      ],
    },
    photoId: 'pickering-station',
    lastUpdated: '2026-11-15',
  },
];
