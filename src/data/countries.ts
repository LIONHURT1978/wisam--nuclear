import { CountryEntry } from '../types';

export const COUNTRIES_DATA: CountryEntry[] = [
  {
    id: 'canada',
    name: { ar: 'كندا', en: 'Canada' },
    role: 'originator',
    roleLabel: { ar: 'دولة مطورة ومصنعة للتكنولوجيا الأصلية', en: 'Original Technology Developer & Manufacturer' },
    entryYear: '1945 (ZEEP) / 1962 (NPD)',
    operatingUnits: '17',
    underConstructionOrRefurb: {
      ar: 'برامج إعادة تأهيل متتابعة لوحدات Bruce وDarlington لتمديد العمر التشغيلي 30 عاماً',
      en: 'Staggered Major Component Replacement (MCR) refurbishments at Bruce and Darlington',
    },
    organizations: {
      ar: [
        'AECL (Atomic Energy of Canada Limited) — المطورة التاريخية لتصميم CANDU',
        'CNL (Canadian Nuclear Laboratories) — إدارة مختبرات تشوك ريفر',
        'AtkinsRéalis (Candu Energy سابقاً) — ترخيص وهندسة تقنية CANDU',
        'OPG (Ontario Power Generation)، Bruce Power، NB Power — المشغلون',
        'CNSC (Canadian Nuclear Safety Commission) — الجهة الرقابية',
      ],
      en: [
        'AECL (Atomic Energy of Canada Limited) — Original CANDU developer',
        'CNL (Canadian Nuclear Laboratories) — Operator of Chalk River Laboratories',
        'AtkinsRéalis (formerly Candu Energy) — Technology steward and engineering licensee',
        'OPG (Ontario Power Generation), Bruce Power, NB Power — Station operators',
        'CNSC (Canadian Nuclear Safety Commission) — Independent nuclear regulator',
      ],
    },
    reactorTypes: {
      ar: ['CANDU متعددة الوحدات (Bruce, Darlington, Pickering)', 'CANDU-6 (Point Lepreau)', 'مفاعلات بحثية تاريخية (ZEEP, NRX, NRU)'],
      en: ['Multi-unit CANDU (Bruce, Darlington, Pickering)', 'CANDU-6 (Point Lepreau)', 'Historic research reactors (ZEEP, NRX, NRU)'],
    },
    keyProjects: [
      {
        name: { ar: 'محطة بروس (Bruce A & B)', en: 'Bruce Nuclear Generating Station' },
        model: 'CANDU (8 units)',
        capacity: '~6,550 MWe net (fleet)',
        status: { ar: 'قيد التشغيل مع إعادة تأهيل متتابعة', en: 'Operational (staggered refurbishment)' },
        notes: { ar: 'تضم 8 وحدات متجاورة على بحيرة هورون بأونتاريو.', en: 'Eight units on Lake Huron, Ontario; major MCR refurbishment underway.' },
      },
      {
        name: { ar: 'محطة دارلينغتون (Darlington)', en: 'Darlington Nuclear Generating Station' },
        model: 'CANDU (4 units)',
        capacity: '~3,512 MWe net',
        status: { ar: 'قيد التشغيل / استكمال التحديث', en: 'Operational / Refurbishment' },
        notes: { ar: 'برنامج تحديث شامل يعد من أنجح مشاريع البنية التحتية النووية.', en: 'Flagship multi-unit refurbishment program extending operations by 30+ years.' },
      },
      {
        name: { ar: 'محطة بيكرينغ (Pickering)', en: 'Pickering Nuclear Generating Station' },
        model: 'CANDU (Units 5–8 active)',
        capacity: '~2,064 MWe net (Units 5–8)',
        status: { ar: '4 وحدات عاملة (1–4 متوقفة)', en: '4 operable (Units 1–4 retired)' },
        notes: { ar: 'توقفت الوحدة 1 نهائياً في أواخر 2024 بينما تستمر الوحدات 5–8.', en: 'Pickering 1 retired late 2024; Units 5–8 continue operation under refurbishment study.' },
      },
      {
        name: { ar: 'محطة بوينت ليبرو (Point Lepreau)', en: 'Point Lepreau Generating Station' },
        model: 'CANDU-6',
        capacity: '660 MWe net',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'أول وحدة CANDU-6 في العالم تخضع لإعادة تأهيل شاملة (2008–2012).', en: 'First CANDU-6 globally to complete full retubing refurbishment (2008–2012).' },
      },
    ],
    history: {
      ar: 'بدأت كندا برنامجها في مختبرات تشوك ريفر بتشغيل ZEEP عام 1945 ثم NRX (1947) وNRU (1957). وبفضل توافر اليورانيوم الطبيعي محلياً ورغبتها في الاستغناء عن تقنيات التخصيب عالية التكلفة، ابتكرت AECL منظومة CANDU التجارية التي وصلت إلى 17 وحدة عاملة في عامي 2025–2026.',
      en: 'Canada launched its heavy-water program at Chalk River with ZEEP (1945), NRX (1947), and NRU (1957). Leveraging abundant domestic uranium without building enrichment plants, AECL developed the commercial CANDU fleet, representing 17 operable units as of 2025–2026.',
    },
    technologyDistinction: {
      ar: 'كندا هي المبتكر والمصمم الأصلي لتقنية CANDU ومصدر التصاميم المرجعية والملكية الفكرية إلى رومانيا وكوريا الجنوبية والصين والأرجنتين (إمبالسي) والهند (المرحلة الأولى).',
      en: 'Canada is the original inventor, intellectual property holder, and primary designer of the CANDU reactor lineage exported to Romania, South Korea, China, Argentina (Embalse), and early Pakistan/India projects.',
    },
    currentStatus: {
      ar: 'تشغل 17 وحدة CANDU عاملة وتنفذ أكبر برنامج تحديث وإطالة عمر لمفاعلات الماء الثقيل في العالم، مع دراسة تطوير تصاميم الجيل القادم مثل CANDU MONARK.',
      en: 'Operates 17 CANDU units (IAEA PRIS / WNA 2025–2026) with ongoing life-extension refurbishments and conceptual development of next-generation CANDU MONARK.',
    },
    photoId: 'bruce-aerial',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'india',
    name: { ar: 'الهند', en: 'India' },
    role: 'adapter',
    roleLabel: { ar: 'دولة مطورة لسلسلة وطنية مستقلة بناءً على نقل تقني مبكر', en: 'Indigenous Developer (Evolved from Early CANDU Transfer)' },
    entryYear: '1963 / 1973 (RAPS-1)',
    operatingUnits: '20+ PHWR (24 total nuclear)',
    underConstructionOrRefurb: {
      ar: 'التوسع في أسطول 700 MWe PHWR الوطني (مثل RAPP-7/8، GHAVP، Kaiga 5–6)',
      en: 'Active fleet-mode rollout of indigenous 700 MWe PHWR units (RAPP-7/8, GHAVP, Kaiga 5–6)',
    },
    organizations: {
      ar: [
        'NPCIL (Nuclear Power Corporation of India Limited) — المشغل والمصمم التنفيذي',
        'BARC (Bhabha Atomic Research Centre) — البحث والتطوير النووي',
        'HWB (Heavy Water Board) — إنتاج الماء الثقيل محلياً',
        'AERB (Atomic Energy Regulatory Board) — الهيئة التنظيمية للسلامة',
      ],
      en: [
        'NPCIL (Nuclear Power Corporation of India Limited) — National utility & builder',
        'BARC (Bhabha Atomic Research Centre) — Core R&D institution',
        'HWB (Heavy Water Board) — Domestic heavy water production',
        'AERB (Atomic Energy Regulatory Board) — Safety regulator',
      ],
    },
    reactorTypes: {
      ar: ['PHWR-220 MWe محلي', 'PHWR-540 MWe محلي (Tarapur 3–4)', 'PHWR-700 MWe محلي (Kakrapar 3–4, RAPP 7–8)'],
      en: ['Indigenous 220 MWe PHWR', 'Indigenous 540 MWe PHWR (Tarapur 3–4)', 'Indigenous 700 MWe PHWR (Kakrapar 3–4, RAPP 7–8)'],
    },
    keyProjects: [
      {
        name: { ar: 'محطة كاكرابار (KAPS 1–4)', en: 'Kakrapar Atomic Power Station' },
        model: 'PHWR-220 / PHWR-700',
        capacity: '2×220 + 2×700 MWe',
        status: { ar: 'الوحدات 1–4 قيد التشغيل التجاري', en: 'Units 1–4 operational' },
        notes: { ar: 'دخلت KAPS-3 التشغيل التجاري في 2023 وKAPS-4 في مارس 2024.', en: 'KAPS-3 (2023) and KAPS-4 (March 2024) became India’s first operating 700 MWe PHWRs.' },
      },
      {
        name: { ar: 'محطة راجستان (RAPS / RAPP)', en: 'Rajasthan Atomic Power Station' },
        model: 'CANDU-200 / PHWR-220 / PHWR-700',
        capacity: 'Units 2–8 fleet',
        status: { ar: 'RAPP-7 تجارية (2025)، RAPP-8 حرجية أولى (2026)', en: 'RAPP-7 commercial (April 2025); RAPP-8 first criticality (2026)' },
        notes: { ar: 'الوحدة 1 التاريخية في حالة إيقاف طويل الأمد.', en: 'Legacy Unit 1 in long-term shutdown; RAPP-7 reached full rated power in Feb 2026.' },
      },
      {
        name: { ar: 'محطة كايغا (Kaiga 1–4)', en: 'Kaiga Atomic Power Station' },
        model: 'PHWR-220',
        capacity: '4×220 MWe',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'من أعلى وحدات الأسطول الهندي أداءً واعتمادية.', en: 'Flagship reliable 220 MWe PHWR complex in Karnataka.' },
      },
    ],
    history: {
      ar: 'بدأت الهند مسارها بالتعاون مع كندا في وحدة راجستان-1 المبنية على نموذج Douglas Point. وعقب توقف التعاون الخارجي في السبعينيات، استكملت الهند الهندسة والتصنيع بالكامل محلياً لإنتاج سلاسل 220 و540 و700 ميغاواط كهربائي كركيزة للمرحلة الأولى من برنامجها النووي المدني ذي المراحل الثلاث.',
      en: 'India began with Canadian technical cooperation for RAPS-1 (based on Douglas Point). Following the end of external assistance in the 1970s, India indigenized the entire heavy-water value chain — designing, manufacturing, and deploying 220, 540, and 700 MWe PHWRs as Stage 1 of its three-stage civil nuclear program.',
    },
    technologyDistinction: {
      ar: 'ليست الهند مجرد مشترٍ للمفاعلات، وليست أيضاً مبتكر الفكرة الأولى؛ بل هي مطور وطني مستقل نجح في تكييف تقنية أنابيب الضغط الأفقية وتطوير تصميمها الهندسي الخاص (الاحتواء المزدوج، بركة كبت البخار، الغليان الجزئي في فئة 700 MWe).',
      en: 'India is neither a passive buyer nor the original inventor of pressure-tube HWRs; it is a sovereign technology adapter and indigenous manufacturer with distinct domestic engineering standards (double containment, vapor suppression pools, partial outlet boiling).',
    },
    currentStatus: {
      ar: 'تبلغ القدرة النووية العاملة لأسطول NPCIL نحو 8,780 ميغاواط كهربائي موزعة على 24 مفاعلاً (معظمها PHWR)، ويمثل تشغيل RAPP-7 وتقدم RAPP-8 علامة فارقة في برنامج الأسطول الهندي الموحد.',
      en: 'NPCIL’s operating fleet stands at 24 reactors (8,780 MWe total across PHWR, BWR, and VVER units), led by the commissioning of RAPP-7 (April 2025) and RAPP-8 progression (2026).',
    },
    photoId: 'kakrapar-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'argentina',
    name: { ar: 'الأرجنتين', en: 'Argentina' },
    role: 'dual',
    roleLabel: { ar: 'دولة مشغلة ومهندسة لمسارين مختلفين من مفاعلات الماء الثقيل', en: 'Operator & Domestic Engineer (Dual HWR Lineage)' },
    entryYear: '1974 (Atucha I)',
    operatingUnits: '3 (1 refurbished + 1 active + 1 in refurbishment)',
    underConstructionOrRefurb: {
      ar: 'إعادة تأهيل أتوتشا 1 (تمديد عمر لـ 20–25 عاماً؛ ~60% إنجاز في منتصف 2026)',
      en: 'Atucha I life-extension refurbishment (~60% complete as of July 2026)',
    },
    organizations: {
      ar: [
        'CNEA (Comisión Nacional de Energía Atómica) — البحث والتطوير النووي',
        'NA-SA (Nucleoeléctrica Argentina S.A.) — الشركة المشغلة للمحطات',
        'ARN (Autoridad Regulatoria Nuclear) — الجهة التنظيمية للسلامة',
        'Siemens-KWU (ألمانيا) وAECL (كندا) — الموردان الأصليان للتكنولوجيا',
      ],
      en: [
        'CNEA (National Atomic Energy Commission) — R&D and fuel development',
        'NA-SA (Nucleoeléctrica Argentina) — State utility operator',
        'ARN (Nuclear Regulatory Authority) — Independent regulator',
        'Siemens-KWU (Germany) & AECL (Canada) — Original reactor suppliers',
      ],
    },
    reactorTypes: {
      ar: ['PV-PHWR ذو وعاء ضغطي (Siemens-KWU: أتوتشا 1 و2)', 'CANDU-6 ذو أنابيب ضغط (إمبالسي)'],
      en: ['Pressure-Vessel PHWR (Siemens-KWU: Atucha I & II)', 'Pressure-Tube CANDU-6 (Embalse)'],
    },
    keyProjects: [
      {
        name: { ar: 'أتوتشا 1 (Atucha I)', en: 'Atucha I (Juan Domingo Perón)' },
        model: 'Siemens-KWU PV-PHWR',
        capacity: '~362 MWe gross',
        status: { ar: 'قيد إعادة التأهيل وإطالة العمر (منذ سبتمبر 2024)', en: 'Life-extension refurbishment (since Sept 2024)' },
        notes: { ar: 'يهدف التحديث الذي يستمر ~30 شهراً لتمديد الخدمة 20–25 سنة.', en: 'Planned 30-month overhaul extending operation by 20–25 years.' },
      },
      {
        name: { ar: 'أتوتشا 2 (Atucha II)', en: 'Atucha II (Néstor Kirchner)' },
        model: 'Siemens-KWU PV-PHWR',
        capacity: '~745 MWe gross',
        status: { ar: 'قيد التشغيل (تجديد ترخيص حتى مايو 2036)', en: 'Operational (licensed through May 2036)' },
        notes: { ar: 'حصل في مايو 2026 على تمديد ترخيص تشغيل لعشر سنوات.', en: 'Granted a 10-year operating license extension by ARN in May 2026.' },
      },
      {
        name: { ar: 'محطة إمبالسي (Embalse)', en: 'Embalse Nuclear Power Plant' },
        model: 'CANDU-6',
        capacity: '~656 MWe gross',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'أتمت إعادة تأهيل كبرى في 2019 لتمديد عمرها التشغيلي 30 عاماً.', en: 'Completed major 30-year life-extension refurbishment in early 2019.' },
      },
    ],
    history: {
      ar: 'تمتلك الأرجنتين تجربة فريدة عالمياً بتشغيلها مسارين هندسيين مختلفين تماماً للماء الثقيل: تصميم الوعاء الضغطي الألماني (Siemens-KWU) في أتوتشا 1 (1974) وأتوتشا 2 (2014)، وتصميم أنابيب الضغط الكندي (CANDU-6) في إمبالسي (1984). وقد طورت CNEA قدرات وطنية لتصنيع الوقود والماء الثقيل والانتقال إلى وقود SEU.',
      en: 'Argentina uniquely operates both major commercial HWR architectures: Germany’s Siemens-KWU pressure-vessel PHWRs (Atucha I & II) and Canada’s pressure-tube CANDU-6 (Embalse). CNEA also pioneered domestic slightly enriched uranium (SEU) fuel optimization.',
    },
    technologyDistinction: {
      ar: 'اشترت الأرجنتين التصاميم الأصلية من ألمانيا (Siemens-KWU) وكندا (AECL)، وليست المصنع الأصلي للتقنية، لكنها امتلكت قدرات هندسية محلية متقدمة في إدارة إعادة التأهيل، وإنتاج الوقود النووي، وتمديد عمر المحطات.',
      en: 'Argentina imported its original reactor technologies from Germany (Siemens-KWU) and Canada (AECL), while cultivating strong sovereign engineering capabilities in fuel fabrication, SEU upgrades, and full-scale life-extension refurbishments.',
    },
    currentStatus: {
      ar: 'خلال عامي 2025–2026 تعتمد الشبكة على أتوتشا 2 وإمبالسي مع تقدم أعمال إعادة تأهيل أتوتشا 1 بنسبة تقارب 60% منتصف عام 2026.',
      en: 'In 2025–2026, Atucha II and Embalse provide baseline generation while Atucha I completes its planned life-extension overhaul.',
    },
    photoId: 'atucha-complex',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'romania',
    name: { ar: 'رومانيا', en: 'Romania' },
    role: 'operator',
    roleLabel: { ar: 'دولة مشغلة ومرخصة لتقنية CANDU-6 الكندية', en: 'Operator & Licensee of Canadian CANDU-6 Technology' },
    entryYear: '1996 (Cernavodă 1)',
    operatingUnits: '2',
    underConstructionOrRefurb: {
      ar: 'تحضيرات إعادة التأهيل الكبرى للوحدة 1 ومشاريع استكمال الوحدتين 3 و4',
      en: 'Refurbishment preparations for Unit 1; development planning for Units 3 & 4',
    },
    organizations: {
      ar: [
        'Nuclearelectrica S.A. (CNE Cernavodă) — الشركة الوطنية المشغلة',
        'CNCAN — اللجنة الوطنية للرقابة على الأنشطة النووية',
        'AECL / AtkinsRéalis (كندا) — المورد الأصلي وشريك إعادة التأهيل',
      ],
      en: [
        'Nuclearelectrica S.A. (CNE Cernavodă) — National operator',
        'CNCAN — National Commission for Nuclear Activities Control',
        'AECL / AtkinsRéalis (Canada) — Original technology supplier and refurbishment partner',
      ],
    },
    reactorTypes: {
      ar: ['CANDU-6 (وحدتان عاملتان)'],
      en: ['CANDU-6 (2 operating units)'],
    },
    keyProjects: [
      {
        name: { ar: 'تشيرنافودا الوحدة 1 (Cernavodă-1)', en: 'Cernavodă Unit 1' },
        model: 'CANDU-6',
        capacity: '~650 MWe net',
        status: { ar: 'استعدادات إعادة تأهيل وتمديد العمر (LTO)', en: 'Operational / Refurbishment preparation' },
        notes: { ar: 'بدأت التشغيل التجاري عام 1996 وتستعد لإعادة تأهيل شاملة لتمديد الخدمة 30 عاماً.', en: 'Commercial since 1996; preparing for full retubing refurbishment toward 30 additional years.' },
      },
      {
        name: { ar: 'تشيرنافودا الوحدة 2 (Cernavodă-2)', en: 'Cernavodă Unit 2' },
        model: 'CANDU-6',
        capacity: '~650 MWe net',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'تغطي المحطة بوحدتيها قرابة خمس احتياجات رومانيا من الكهرباء.', en: 'Commercial since 2007; both units supply ~18–20% of Romania’s electricity.' },
      },
    ],
    history: {
      ar: 'اختارت رومانيا تقنية CANDU-6 في أواخر السبعينيات رغبة في تنويع مصادر الطاقة وتصنيع الوقود محلياً من اليورانيوم الطبيعي. دخلت الوحدة 1 الخدمة عام 1996 وتلتها الوحدة 2 عام 2007 لتصبح المحطة الوحيدة من طراز CANDU في الاتحاد الأوروبي.',
      en: 'Romania selected CANDU-6 in the late 1970s to utilize domestic uranium without enrichment. Unit 1 entered commercial service in 1996 and Unit 2 in 2007, making Cernavodă the EU’s sole operating CANDU station.',
    },
    technologyDistinction: {
      ar: 'رومانيا دولة مستوردة ومشغلة لتقنية CANDU الكندية وليست المصمم الأصلي لها، لكنها نجحت في توطين تصنيع حزم الوقود الطبيعي (FCN Pitești) وتشغيل المحطة بكفاءة عالمية مرتفعة.',
      en: 'Romania is a buyer, licensee, and high-performing operator of Canadian CANDU-6 technology — not the original designer — while achieving domestic natural uranium fuel bundle fabrication at Pitești.',
    },
    currentStatus: {
      ar: 'تواصل الوحدتان 1 و2 الأداء العالي في بيانات IAEA PRIS مع تقدم التحضيرات الهندسية لمشروع إعادة تأهيل الوحدة 1.',
      en: 'Both units maintain strong IAEA PRIS capacity factors, with Unit 1 advancing toward its mid-life refurbishment execution phase.',
    },
    photoId: 'cernavoda-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'south-korea',
    name: { ar: 'كوريا الجنوبية', en: 'South Korea' },
    role: 'operator',
    roleLabel: { ar: 'دولة مشغلة لأربع وحدات CANDU-6 مستوردة (3 عاملة حالياً)', en: 'Operator of Imported CANDU-6 Units (3 Active)' },
    entryYear: '1983 (Wolsong-1)',
    operatingUnits: '3 (Wolsong 2–4)',
    underConstructionOrRefurb: {
      ar: 'مراجعة إجراءات تمديد التراخيص للوحدات 2 و3 و4 (الوحدة 1 متوقفة نهائياً منذ 2019)',
      en: 'License renewal evaluations for Units 2–4 (Unit 1 permanently shut down in 2019)',
    },
    organizations: {
      ar: [
        'KHNP (Korea Hydro & Nuclear Power) — المشغل الوطني',
        'NSSC (Nuclear Safety and Security Commission) — الجهة التنظيمية',
        'AECL (كندا) — المورد الأصلي لتقنية CANDU-6',
      ],
      en: [
        'KHNP (Korea Hydro & Nuclear Power) — Utility operator',
        'NSSC (Nuclear Safety and Security Commission) — Nuclear regulator',
        'AECL (Canada) — Original supplier of CANDU-6 reactors',
      ],
    },
    reactorTypes: {
      ar: ['CANDU-6 (إلى جانب أسطول كبير من مفاعلات PWR الوطنية APR-1400 وOPR-1000)'],
      en: ['CANDU-6 (alongside a larger national PWR fleet: OPR-1000 / APR-1400)'],
    },
    keyProjects: [
      {
        name: { ar: 'وولسونغ 1 (Wolsong-1)', en: 'Wolsong Unit 1' },
        model: 'CANDU-6',
        capacity: '661 MWe net',
        status: { ar: 'متوقفة نهائياً (2019)', en: 'Permanently shut down (2019)' },
        notes: { ar: 'خضعت لتحديث سابق قبل قرار إيقافها النهائي.', en: 'Previously refurbished before permanent closure decision in December 2019.' },
      },
      {
        name: { ar: 'وولسونغ 2، 3، 4 (Wolsong 2–4)', en: 'Wolsong Units 2, 3 & 4' },
        model: 'CANDU-6',
        capacity: '3×~625–680 MWe',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'تنتهي التراخيص الأولية للوحدة 2 في أواخر 2026 والوحدة 3 في 2027 والوحدة 4 في 2029.', en: 'Initial licenses reach milestones in late 2026 (Unit 2), 2027 (Unit 3), and 2029 (Unit 4).' },
      },
    ],
    history: {
      ar: 'اقتنت كوريا الجنوبية مفاعلات CANDU-6 في الثمانينيات والتسعينيات لتنويع مزيجها التقني إلى جانب مفاعلات الماء الخفيف المضغوط PWR، ولاستكشاف مفهوم دورة الوقود المتكاملة (DUPIC) نظرياً.',
      en: 'South Korea acquired CANDU-6 units in the 1980s–1990s to diversify its nuclear technology portfolio alongside PWRs and to research synergistic fuel cycles (e.g., DUPIC concept studies).',
    },
    technologyDistinction: {
      ar: 'رغم أن كوريا الجنوبية دولة رائدة ومصدرة لتقنية مفاعلات الماء الخفيف المضغوط (APR-1400)، إلا أنها في مجال مفاعلات الماء الثقيل تعد دولة مشغلة لتصميم CANDU-6 الكندي وليست المصمم الأصلي له.',
      en: 'While South Korea is a world-leading designer and exporter of PWRs (APR-1400), in the heavy-water sector it operates imported Canadian-designed CANDU-6 units.',
    },
    currentStatus: {
      ar: 'تعمل وحدات وولسونغ 2 و3 و4 بنجاح ضمن أسطول KHNP مع دراسة خيارات التشغيل المستمر بعد انتهاء مدد الترخيص الأولى.',
      en: 'Wolsong 2, 3, and 4 remain active under KHNP operation pending continued-operation regulatory reviews.',
    },
    photoId: 'wolsong-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'china',
    name: { ar: 'الصين', en: 'China' },
    role: 'operator',
    roleLabel: { ar: 'دولة مشغلة لوحدتي CANDU-6 ضمن محفظة نووية متنوعة', en: 'Operator of Two CANDU-6 Units within Diverse Fleet' },
    entryYear: '2002 (Qinshan III-1)',
    operatingUnits: '2 (Qinshan Phase III)',
    underConstructionOrRefurb: {
      ar: 'تشغيل مستقر بمعدلات جاهزية عالية؛ يركز التوسع الصيني الحديث على PWR (Hualong One)',
      en: 'Steady high-capacity operation; new national expansion focuses on PWR (Hualong One)',
    },
    organizations: {
      ar: [
        'CNNC (China National Nuclear Corporation) — المشغل الوطني',
        'NNSA (National Nuclear Safety Administration) — الجهة التنظيمية',
        'AECL (كندا) — المورد الأصلي لتصميم CANDU-6',
      ],
      en: [
        'CNNC (China National Nuclear Corporation) — Owner & operator',
        'NNSA (National Nuclear Safety Administration) — Regulator',
        'AECL (Canada) — Original CANDU-6 technology vendor',
      ],
    },
    reactorTypes: {
      ar: ['CANDU-6 (المرحلة الثالثة من محطة تشينشان فقط)'],
      en: ['CANDU-6 (Qinshan Phase III only)'],
    },
    keyProjects: [
      {
        name: { ar: 'تشينشان المرحلة الثالثة (Qinshan III-1 & III-2)', en: 'Qinshan Phase III (Units 1 & 2)' },
        model: 'CANDU-6',
        capacity: '2×677 MWe net',
        status: { ar: 'قيد التشغيل', en: 'Operational' },
        notes: { ar: 'تحقق الوحدتان بانتظام معدلات جاهزية وطاقة تتجاوز 90% في قاعدة بيانات IAEA PRIS.', en: 'Regularly log energy availability factors exceeding 90–94% in IAEA PRIS.' },
      },
    ],
    history: {
      ar: 'في تسعينيات القرن الماضي، وقعت الصين عقداً مع كندا لبناء وحدتي CANDU-6 في المرحلة الثالثة من موقع تشينشان بمقاطعة تشجيانغ. اكتملت الوحدتان في وقت قياسي (2002 و2003) وقدمتا خبرة قيّمة في إنتاج النظائر الطبية والمرونة في إدارة الوقود.',
      en: 'In the 1990s China contracted Canada for two CANDU-6 reactors at Qinshan Phase III in Zhejiang Province. Delivered ahead of schedule in 2002 and 2003, they broadened China’s reactor engineering portfolio and isotope production capability.',
    },
    technologyDistinction: {
      ar: 'الصين مصنع عالمي رئيسي لمفاعلات الماء المضغوط PWR (مثل Hualong One)، لكنها في نطاق الماء الثقيل تُصنَّف كدولة اشترت وشغلت تصميم CANDU-6 الكندي دون اعتماد خط توسع تجاري واسع لمفاعلات PHWR.',
      en: 'China is a major PWR designer/exporter (Hualong One), whereas for heavy-water reactors it operates two imported Canadian CANDU-6 units rather than originating HWR technology.',
    },
    currentStatus: {
      ar: 'تعد وحدتا تشينشان III من أكثر وحدات CANDU استقراراً وأداءً على مستوى العالم خلال أكثر من عقدين من التشغيل المستمر.',
      en: 'Both Qinshan Phase III units continue operating smoothly as top performers in the global IAEA PRIS heavy-water fleet.',
    },
    photoId: 'qinshan-station',
    lastUpdated: '2026-11-15',
  },
  {
    id: 'pakistan',
    name: { ar: 'باكستان', en: 'Pakistan' },
    role: 'historic',
    roleLabel: { ar: 'دولة مشغلة تاريخياً لوحدة CANDU (متوقفة نهائياً)', en: 'Historic CANDU Operator (Unit Permanently Shut Down)' },
    entryYear: '1971 / 1972 (KANUPP-1)',
    operatingUnits: '0 PHWR (KANUPP-1 shut down 2021)',
    underConstructionOrRefurb: {
      ar: 'انتقلت KANUPP-1 إلى مرحلة التفكيك وإيقاف الخدمة؛ المحطات العاملة حالياً من فئة PWR',
      en: 'KANUPP-1 in decommissioning phase; active Karachi 2 & 3 units are Hualong One PWRs',
    },
    organizations: {
      ar: [
        'PAEC (Pakistan Atomic Energy Commission) — المشغل الوطني',
        'PNRA (Pakistan Nuclear Regulatory Authority) — الهيئة التنظيمية',
        'CGE (Canadian General Electric) — المورد الكندي التاريخي لوحدة KANUPP-1',
      ],
      en: [
        'PAEC (Pakistan Atomic Energy Commission) — National operator',
        'PNRA (Pakistan Nuclear Regulatory Authority) — Regulator',
        'CGE (Canadian General Electric) — Historic supplier of KANUPP-1',
      ],
    },
    reactorTypes: {
      ar: ['CANDU-137 MWe (KANUPP-1 فقط — متوقفة حالياً)'],
      en: ['CANDU-137 MWe (KANUPP-1 only — permanently shut down)'],
    },
    keyProjects: [
      {
        name: { ar: 'محطة كراتشي-1 (KANUPP-1)', en: 'Karachi-1 (KANUPP-1)' },
        model: 'CANDU-137 MW PHWR',
        capacity: '137 MWe gross / ~90–125 MWe net',
        status: { ar: 'متوقفة نهائياً (1 أغسطس 2021)', en: 'Permanently shut down (Aug 1, 2021)' },
        notes: { ar: 'عملت قرابة 50 عاماً (منذ 1972) كأول محطة نووية في باكستان.', en: 'Operated nearly 50 years (commercial Dec 1972 – shut down Aug 2021).' },
      },
    ],
    history: {
      ar: 'كانت وحدة KANUPP-1 (كراتشي-1) الموردة من شركة Canadian General Electric أول مفاعل طاقة نووية في باكستان (1971–1972). واستمرت في العمل حتى 1 أغسطس 2021 مسجلة قرابة نصف قرن من الخدمة.',
      en: 'Supplied by Canadian General Electric, KANUPP-1 was Pakistan’s pioneering nuclear power reactor, reaching criticality in 1971 and serving until permanent shutdown on August 1, 2021.',
    },
    technologyDistinction: {
      ar: 'باكستان دولة اشترت وشغلت وحدة CANDU-137 كندية تاريخياً ولم تكن مصنعة للتقنية الأصلية. أما وحدتا كراتشي 2 و3 الجديدتان فهما من طراز Hualong One (ماء خفيف مضغوط PWR) وليستا من مفاعلات الماء الثقيل.',
      en: 'Pakistan operated a single historic Canadian-supplied CANDU-137 unit. Modern Karachi-2 and Karachi-3 units are Chinese-supplied Hualong One PWRs — not heavy-water reactors.',
    },
    currentStatus: {
      ar: 'لا توجد حالياً مفاعلات طاقة ماء ثقيل عاملة تجارياً في باكستان وفق قاعدة IAEA PRIS بعد خروج KANUPP-1 من الخدمة في عام 2021.',
      en: 'Per IAEA PRIS, Pakistan currently has zero operating commercial heavy-water power reactors following the 2021 retirement of KANUPP-1.',
    },
    lastUpdated: '2026-11-15',
  },
];
