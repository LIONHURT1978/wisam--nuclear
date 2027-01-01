import type {
  IndustryCompany,
  IndustryPioneer,
} from '../src/data/industryTypes';

const REVIEWED = '2027-01-01';

export const SEED_COMPANIES: IndustryCompany[] = [
  {
    id: 'atkinsrealis',
    name: 'AtkinsRéalis',
    acronym: 'AtkinsRéalis / Candu Energy',
    country: { ar: 'كندا', en: 'Canada' },
    countryCode: 'CA',
    category: 'oem-steward',
    categoryLabel: {
      ar: 'المورد الأصلي الحالي وحاضن تقنية CANDU',
      en: 'Current CANDU OEM & Licensee',
    },
    roleTitle: {
      ar: 'الشركة الحاضنة والمرخصة تجارياً لتقنية CANDU عالمياً',
      en: 'Global Commercial Steward & OEM Licensee of CANDU Technology',
    },
    currentStatusClarification: {
      ar: 'تتولى AtkinsRéalis (المعروفة سابقاً باسم SNC-Lavalin) عبر ذراعها Candu Energy Inc. تقديم الخدمات الهندسية والتحديث وإعادة التأهيل وترخيص التصاميم التجارية لمفاعلات CANDU حالياً بموجب اتفاقية ترخيص طويلة الأمد مع AECL المالكة للملكية الفكرية.',
      en: 'AtkinsRéalis (formerly SNC-Lavalin), through its subsidiary Candu Energy Inc., is the current commercial OEM and licensee providing CANDU engineering, refurbishment, life-extension, and new-build designs under long-term license from IP owner AECL.',
    },
    summary: {
      ar: 'الشركة الهندسية الكندية العالمية التي تقود حالياً خدمات أسطول CANDU في كندا ورومانيا وكوريا الجنوبية والأرجنتين والصين وتطوير التصميم الحديث CANDU MONARK.',
      en: 'Canadian global engineering firm serving as the current commercial steward for CANDU fleets across Canada, Romania, South Korea, Argentina, and China, and developer of next-generation CANDU MONARK.',
    },
    detailedRole: {
      ar: 'استحوذت SNC-Lavalin (AtkinsRéalis حالياً) عام 2011 على القسم التجاري للمفاعلات في AECL وأسست شركة Candu Energy Inc. في ميسيساغا بأونتاريو. تقود الشركة حالياً مشاريع استبدال المكونات الكبرى (MCR) في محطتي بروس ودارلينغتون، وتدعم تحضيرات إعادة تأهيل تشيرنافودا-1 ومشاريع الوحدتين 3 و4 في رومانيا.',
      en: 'In 2011, SNC-Lavalin (now AtkinsRéalis) acquired AECL’s commercial reactor division, creating Candu Energy Inc. in Mississauga, Ontario. It leads Major Component Replacement (MCR) refurbishments at Bruce and Darlington and supports Cernavodă-1 refurbishment and Units 3–4 development.',
    },
    reactorTechnologies: ['CANDU-6', 'Enhanced CANDU 6 (EC6)', 'CANDU MONARK'],
    foundedYear: '1911 (Candu Energy: 2011)',
    website: 'https://www.atkinsrealis.com/',
    nuclearPageUrl: 'https://www.atkinsrealis.com/markets-and-services/markets/nuclear',
    contactEmail: 'nuclear@atkinsrealis.com',
    phone: 'غير منشور',
    headquarters: {
      ar: '455 Boulevard René-Lévesque Ouest, Montreal, QC H2Z 1Z3, Canada',
      en: '455 Boulevard René-Lévesque Ouest, Montreal, QC H2Z 1Z3, Canada',
    },
    secondaryOffice: {
      ar: 'مقر Candu Energy: 2285 Speakman Drive, Mississauga, ON L5K 1B1, Canada',
      en: 'Candu Energy Hub: 2285 Speakman Drive, Mississauga, ON L5K 1B1, Canada',
    },
    keyMilestones: {
      ar: [
        'الاستحواذ على القسم التجاري لمفاعلات CANDU من AECL وتأسيس Candu Energy Inc. (2011).',
        'تنفيذ برامج إعادة التأهيل الكبرى لتمديد عمر محطات دارلينغتون وبروس وإمبالسي.',
        'قيادة الهندسة المرجعية لتطوير الجيل القادم من مفاعلات CANDU بقدرة ~1,000 ميغاواط (CANDU MONARK).',
      ],
      en: [
        'Acquired AECL’s commercial CANDU reactor division and formed Candu Energy Inc. (2011).',
        'Delivers major life-extension refurbishment programs at Darlington, Bruce, and Embalse.',
        'Advances conceptual engineering of the ~1,000 MWe CANDU MONARK design.',
      ],
    },
    imageUrl: '/src/assets/photos/darlington-station.jpg',
    imageFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Darlington_Nuclear_Generating_Station_IMG_7476_%28cropped%29.jpg',
    imageCaption: {
      ar: 'محطة دارلينغتون (CANDU) في كندا — أحد أبرز مواقع برامج إعادة التأهيل والتحديث التي تدعمها هندسة CANDU الحالية.',
      en: 'Darlington CANDU Generating Station in Ontario — flagship site of ongoing CANDU refurbishment engineering.',
    },
    imageCredit: 'Wikimedia Contributor',
    imageLicense: 'CC BY 2.0',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Darlington_Nuclear_Generating_Station_IMG_7476_(cropped).jpg',
    sources: [
      { label: { ar: 'الموقع الرسمي AtkinsRéalis', en: 'AtkinsRéalis Official Website' }, url: 'https://www.atkinsrealis.com/' },
      { label: { ar: 'صفحة القطاع النووي', en: 'AtkinsRéalis Nuclear Sector' }, url: 'https://www.atkinsrealis.com/markets-and-services/markets/nuclear' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'aecl',
    name: 'Atomic Energy of Canada Limited',
    acronym: 'AECL',
    country: { ar: 'كندا', en: 'Canada' },
    countryCode: 'CA',
    category: 'historic-developer',
    categoryLabel: {
      ar: 'المؤسسة الفيدرالية التاريخية المطورة ومالكة الملكية الفكرية',
      en: 'Historic Federal Developer & IP Owner',
    },
    roleTitle: {
      ar: 'المؤسسة التاريخية التي ابتكرت تقنية CANDU ومالكة الملكية الفكرية حالياً',
      en: 'Crown Corporation — Original Inventor of CANDU & Current IP Owner',
    },
    currentStatusClarification: {
      ar: 'توضيح مهم: لم تعد AECL المورد التجاري المباشر لمفاعلات CANDU. ففي عام 2011 باعت الحكومة الكندية قسم المفاعلات التجارية إلى SNC-Lavalin (AtkinsRéalis حالياً). ويقتصر دور AECL الحالي على كونها مؤسسة فيدرالية مالكة للملكية الفكرية لتقنية CANDU ومشرفة على المواقع الفيدرالية والأبحاث عبر نموذج الشراكة (GoCo) مع مختبرات CNL.',
      en: 'Important distinction: AECL is NOT the current commercial CANDU vendor. Following the 2011 sale of its commercial reactor business to SNC-Lavalin (now AtkinsRéalis), AECL operates as a federal Crown corporation owning CANDU intellectual property and overseeing nuclear science, decommissioning, and radioactive waste sites under a GoCo model with CNL.',
    },
    summary: {
      ar: 'مؤسسة التاج الفيدرالية الكندية التي تأسست عام 1952 في تشوك ريفر، وابتكرت منظومة CANDU الكاملة انطلاقاً من مفاعلات ZEEP وNRX وNRU.',
      en: 'Canadian federal Crown corporation established in 1952 that invented the CANDU reactor lineage from Chalk River’s ZEEP, NRX, and NRU research facilities.',
    },
    detailedRole: {
      ar: 'قادت AECL تطوير المفاعلات البحثية والتجارية الكندية لعقود، بما فيها NPD (1962) وDouglas Point (1967) وسلاسل بيكرينغ وبروس ودارلينغتون وCANDU-6 المصدرة دولياً. وفي عام 2015 تحولت إدارة مختبرات تشوك ريفر إلى Canadian Nuclear Laboratories (CNL) بعقد حكومي مملوك للقطاع العام ومدار خاص (GoCo).',
      en: 'AECL spearheaded decades of heavy-water innovation: NPD (1962), Douglas Point (1967), Ontario’s multi-unit stations, and global CANDU-6 exports. Since 2015, Chalk River Laboratories are operated by Canadian Nuclear Laboratories (CNL) under AECL’s Government-owned, Contractor-operated (GoCo) mandate.',
    },
    reactorTechnologies: ['ZEEP / NRX / NRU', 'NPD & Douglas Point', 'CANDU Multi-Unit', 'CANDU-6'],
    foundedYear: '1952',
    website: 'https://www.aecl.ca/',
    nuclearPageUrl: 'https://www.cnl.ca/',
    contactEmail: 'غير منشور',
    phone: 'غير منشور',
    headquarters: {
      ar: 'Chalk River, Ontario, Canada (286 Plant Road, Chalk River, ON K0J 1J0)',
      en: '286 Plant Road, Chalk River, Ontario K0J 1J0, Canada',
    },
    keyMilestones: {
      ar: [
        'التأسيس عام 1952 لقيادة أبحاث الطاقة النووية السلمية وتطوير مفاعلات الماء الثقيل.',
        'تحقيق أول كهرباء من مفاعل NPD عام 1962 وتصدير CANDU-6 إلى الأرجنتين وكوريا ورومانيا والصين.',
        'بيع القطاع التجاري عام 2011 والاحتفاظ بالملكية الفكرية الفيدرالية ودور الإشراف البحثي والبيئي.',
      ],
      en: [
        'Founded in 1952 to advance peaceful heavy-water nuclear science and technology.',
        'Delivered NPD (1962) and exported CANDU-6 units to Argentina, South Korea, Romania, and China.',
        'Divested commercial reactor division in 2011 while retaining federal IP ownership and GoCo oversight.',
      ],
    },
    imageUrl: '/src/assets/photos/chalk-river-labs.jpg',
    imageFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Chalk_River_Laboratories.jpg',
    imageCaption: {
      ar: 'مختبرات تشوك ريفر (Chalk River Laboratories) في أونتاريو، كندا — مهد أبحاث AECL وتقنية CANDU.',
      en: 'Chalk River Laboratories in Ontario, Canada — historic birthplace of AECL’s CANDU research.',
    },
    imageCredit: 'Wikimedia Commons',
    imageLicense: 'CC BY-SA 3.0',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Chalk_River_Laboratories.jpg',
    sources: [
      { label: { ar: 'الموقع الرسمي AECL', en: 'AECL Official Website' }, url: 'https://www.aecl.ca/' },
      { label: { ar: 'مختبرات CNL الكندية', en: 'Canadian Nuclear Laboratories (CNL)' }, url: 'https://www.cnl.ca/' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'npcil',
    name: 'Nuclear Power Corporation of India Limited',
    acronym: 'NPCIL',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    category: 'utility-developer',
    categoryLabel: {
      ar: 'مؤسسة تطوير وتصنيع وتشغيل المحطات الهندية',
      en: 'National Nuclear Utility & Fleet Builder',
    },
    roleTitle: {
      ar: 'المطور والمشغل الوطني لمفاعلات PHWR التجارية في الهند',
      en: 'India’s State-Owned Designer, Builder & Operator of PHWR Power Plants',
    },
    currentStatusClarification: {
      ar: 'تعمل NPCIL تحت إشراف إدارة الطاقة الذرية الهندية (DAE)، وتتولى التصميم التفصيلي والتنفيذ والتشغيل الكامل لأسطول PHWR الهندي (220 و540 و700 ميغاواط كهربائي) إلى جانب وحدات BWR وVVER.',
      en: 'Operating under India’s Department of Atomic Energy (DAE), NPCIL designs, constructs, and operates India’s entire commercial PHWR fleet (220, 540, and 700 MWe) alongside BWR and VVER stations.',
    },
    summary: {
      ar: 'المؤسسة الوطنية المسؤولة عن أكبر برنامج توسع وتوحيد قياسي لمفاعلات الماء الثقيل المضغوط PHWR خارج كندا، وصولاً إلى جيل 700 ميغاواط كهربائي.',
      en: 'India’s national utility leading the largest indigenous fleet standardization and rollout of 220/540/700 MWe PHWR units globally.',
    },
    detailedRole: {
      ar: 'أسست NPCIL عام 1987 لتمثل الذراع الصناعي والتجاري لبرنامج الطاقة النووية الهندي. نجحت في تشغيل وحدات كاكرابار 3 و4 (700 MWe) في 2023–2024، وراجستان-7 (700 MWe) في 2025، مع تقدم RAPP-8 ومشاريع أسطول 700 MWe المتعددة.',
      en: 'Established in 1987 as a public sector enterprise under DAE, NPCIL brought India’s indigenous 700 MWe PHWRs online at Kakrapar 3–4 (2023–2024) and Rajasthan-7 (2025), advancing fleet-mode construction across multiple sites.',
    },
    reactorTechnologies: ['PHWR-220 MWe', 'PHWR-540 MWe', 'PHWR-700 MWe'],
    foundedYear: '1987',
    website: 'https://www.npcil.nic.in/',
    nuclearPageUrl: 'https://www.npcil.nic.in/content/551_1_ContectUs.aspx',
    contactEmail: 'contactus@npcil.co.in',
    phone: 'غير منشور',
    headquarters: {
      ar: 'Nabhikiya Urja Bhavan, Anushaktinagar, Mumbai – 400 094, India',
      en: 'Nabhikiya Urja Bhavan, Anushaktinagar, Mumbai – 400 094, India',
    },
    secondaryOffice: {
      ar: 'المكتب المسجل: 16th Floor, Centre-I, World Trade Centre, Cuffe Parade, Colaba, Mumbai – 400 005, India',
      en: 'Registered Office: 16th Floor, Centre-I, World Trade Centre, Cuffe Parade, Colaba, Mumbai – 400 005, India',
    },
    keyMilestones: {
      ar: [
        'التوحيد القياسي الهندسي لسلسلة PHWR-220 وتوسيع سلاسل الإمداد الوطنية.',
        'تشغيل أول مفاعلات PHWR-540 في تارابور (وحدتي 3 و4).',
        'الدخول التجاري لأول مفاعلات PHWR-700 المحلية في كاكرابار (3 و4) وراجستان-7 (2023–2025).',
      ],
      en: [
        'Standardized India’s 220 MWe PHWR fleet across Kaiga, Kakrapar, Narora, and Rajasthan.',
        'Commissioned 540 MWe indigenous PHWR units at Tarapur 3 & 4.',
        'Brought 700 MWe PHWRs with PDHRS into commercial operation (KAPS-3/4, RAPP-7).',
      ],
    },
    imageUrl: '/src/assets/photos/kakrapar-station.jpg',
    imageFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Kakrapar_Atomic_Power_Plant.jpg',
    imageCaption: {
      ar: 'محطة كاكرابار (KAPS) التي تديرها NPCIL في غوجارات — موقع أولى وحدات PHWR الهندية بقدرة 700 ميغاواط.',
      en: 'NPCIL’s Kakrapar Atomic Power Station in Gujarat — home to India’s first operating 700 MWe PHWR units.',
    },
    imageCredit: 'Wikimedia Contributor',
    imageLicense: 'CC BY-SA 4.0',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Kakrapar_Atomic_Power_Plant.jpg',
    sources: [
      { label: { ar: 'الموقع الرسمي NPCIL', en: 'NPCIL Official Website' }, url: 'https://www.npcil.nic.in/' },
      { label: { ar: 'صفحة التواصل الرسمية', en: 'NPCIL Contact Page' }, url: 'https://www.npcil.nic.in/content/551_1_ContectUs.aspx' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'barc',
    name: 'Bhabha Atomic Research Centre',
    acronym: 'BARC',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    category: 'research-institute',
    categoryLabel: {
      ar: 'مركز أبحاث نووية رائد',
      en: 'Premier Nuclear R&D Centre',
    },
    roleTitle: {
      ar: 'الذراع البحثي الأساسي لتطوير تصاميم PHWR وAHWR والماء الثقيل في الهند',
      en: 'India’s Principal R&D Institute for PHWR, AHWR & Research Reactors',
    },
    currentStatusClarification: {
      ar: 'مؤسسة بحثية حكومية رائدة تابعة لإدارة الطاقة الذرية الهندية (DAE)، تُعد الحاضنة العلمية للتصميم الأساسي والهيدروليك الحراري والسلامة للمفاعلات البحثية ومفاعلات الماء الثقيل المتقدمة (AHWR).',
      en: 'Flagship government nuclear research centre under India’s DAE, anchoring reactor physics, thermal-hydraulics, safety testing, heavy-water research reactors (DHRUVA), and AHWR conceptual design.',
    },
    summary: {
      ar: 'تأسس عام 1954 في ترومباي بمومباي على يد الدكتور هومي بهابها، ويقود الأبحاث المتقدمة في الهندسة النووية والماء الثقيل ووقود الثوريوم السلمي.',
      en: 'Founded in 1954 at Trombay, Mumbai by Dr. Homi J. Bhabha, leading multidisciplinary R&D in heavy-water reactors, safety analysis, and thorium-cycle concepts.',
    },
    detailedRole: {
      ar: 'طور المركز مفاعل CIRUS ومفاعل DHRUVA البحثي (100 MWth)، ودعم الانتقال من التصميم الكندي الأولي في راجستان إلى منظومات PHWR الوطنية، إضافة إلى أبحاث المفاعل المهدأ بالماء الثقيل المتقدم (AHWR) وميزات التبريد السلبي.',
      en: 'BARC built and operates the DHRUVA heavy-water research reactor (100 MWth), developed key engineering and safety frameworks behind India’s PHWR fleet, and leads Advanced Heavy Water Reactor (AHWR) R&D.',
    },
    reactorTechnologies: ['DHRUVA (Research)', 'PHWR R&D', 'AHWR (Conceptual)'],
    foundedYear: '1954',
    website: 'https://www.barc.gov.in/',
    contactEmail: 'director@barc.gov.in',
    phone: 'غير منشور',
    headquarters: {
      ar: 'Trombay, Mumbai – 400 085, Maharashtra, India',
      en: 'Trombay, Mumbai – 400 085, Maharashtra, India',
    },
    keyMilestones: {
      ar: [
        'التأسيس عام 1954 باسم Atomic Energy Establishment, Trombay وإعادة تسميته BARC عام 1967 تكريماً لهومي بهابها.',
        'تصميم وتشغيل مفاعل DHRUVA البحثي الوطني بالماء الثقيل (1985).',
        'نشر أبحاث الهندسة السلبية والهيدروليك الحراري لمفاهيم AHWR وPHWR ضمن تقارير IAEA.',
      ],
      en: [
        'Founded in 1954 as AEET; renamed BARC in 1967 honoring Dr. Homi J. Bhabha.',
        'Designed and commissioned India’s indigenous 100 MWth DHRUVA heavy-water research reactor.',
        'Published foundational passive-safety and AHWR studies in IAEA technical proceedings.',
      ],
    },
    imageUrl: '/src/assets/photos/barc-trombay.jpg',
    imageFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/BARC_nuclear_reactor.JPG',
    imageCaption: {
      ar: 'منشأة مفاعل بحثي في مركز بهابها للأبحاث الذرية (BARC) بترومباي، مومباي.',
      en: 'Research reactor facility at Bhabha Atomic Research Centre (BARC) in Trombay, Mumbai.',
    },
    imageCredit: 'Sobarwiki / Wikimedia Commons',
    imageLicense: 'Public Domain',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:BARC_nuclear_reactor.JPG',
    sources: [
      { label: { ar: 'الموقع الرسمي BARC', en: 'BARC Official Website' }, url: 'https://www.barc.gov.in/' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'cnnc',
    name: 'China National Nuclear Corporation',
    acronym: 'CNNC',
    country: { ar: 'الصين', en: 'China' },
    countryCode: 'CN',
    category: 'operator-utility',
    categoryLabel: {
      ar: 'المشغل الوطني الصيني لمحطتي CANDU-6 في تشينشان',
      en: 'State Operator of Qinshan III CANDU-6 Units',
    },
    roleTitle: {
      ar: 'المالك والمشغل الصيني لوحدتي CANDU-6 في المرحلة الثالثة من تشينشان',
      en: 'Owner & Operator of China’s Two CANDU-6 Units (Qinshan Phase III)',
    },
    currentStatusClarification: {
      ar: 'توضيح تقني: تُعد CNNC شركة رائدة عالمياً في تصنيع مفاعلات الماء المضغوط (مثل Hualong One)، لكنها في مجال مفاعلات الماء الثقيل تُصنّف كمالك ومشغل لوحدتين مستوردتين من طراز CANDU-6 بُنيتا بالتعاون مع AECL الكندية (2002–2003)، وليست المبتكر الأصلي لتقنية CANDU.',
      en: 'Technical clarification: While CNNC is a major designer and exporter of PWRs (e.g., Hualong One), in the heavy-water sector it operates two Canadian-designed CANDU-6 units (Qinshan Phase III, commercial 2002–2003) delivered with AECL rather than originating HWR technology.',
    },
    summary: {
      ar: 'المؤسسة النووية الصينية الكبرى التي تشغل وحدتي CANDU-6 في موقع تشينشان بمقاطعة تشجيانغ بأعلى معدلات الجاهزية العالمية وإنتاج النظائر الطبية.',
      en: 'Major Chinese state nuclear corporation operating the high-availability twin CANDU-6 units at Qinshan Phase III in Zhejiang Province.',
    },
    detailedRole: {
      ar: 'تدير CNNC موقع تشينشان الكامل ومن ضمنه المرحلة الثالثة (وحدتي CANDU-6 بقدرة 2×677 ميغاواط صافي). وقد حققت الوحدتان سجل جاهزية يتجاوز 90–94% في بيانات IAEA PRIS مع استثمار خاصية التبديل أثناء التشغيل في إنتاج نظائر طبية وصناعية.',
      en: 'CNNC operates the Qinshan multi-phase nuclear complex including Phase III (2×677 MWe net CANDU-6), consistently logging IAEA PRIS energy availability factors above 90% and leveraging on-power channels for medical isotope irradiation.',
    },
    reactorTechnologies: ['CANDU-6 (Operator)', 'Hualong One PWR (Domestic Flagship)'],
    foundedYear: '1988 (reorganized from former ministry)',
    website: 'https://en.cnnc.com.cn/',
    contactEmail: 'غير منشور',
    phone: 'غير منشور',
    headquarters: {
      ar: 'No. 1 Nansanxiang, Sanlihe, Xicheng District, Beijing 100822, P.R. China',
      en: 'No. 1 Nansanxiang, Sanlihe, Xicheng District, Beijing 100822, P.R. China',
    },
    keyMilestones: {
      ar: [
        'التعاقد مع AECL الكندية لتوريد وحدتي CANDU-6 في المرحلة الثالثة من تشينشان (1996).',
        'دخول الوحدة الثالثة-1 الخدمة عام 2002 والوحدة الثالثة-2 عام 2003 قبل الموعد المحدد.',
        'تسجيل أداء متميز ومستقر في قاعدة بيانات IAEA PRIS على مدى أكثر من عقدين.',
      ],
      en: [
        'Contracted AECL for two turnkey CANDU-6 units at Qinshan Phase III (1996).',
        'Commissioned Phase III Units 1 (2002) and 2 (2003) ahead of schedule.',
        'Sustained top-quartile IAEA PRIS capacity factors across two decades.',
      ],
    },
    imageUrl: '/src/assets/photos/qinshan-candu.jpg',
    imageFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/CANDU_at_Qinshan.jpg',
    imageCaption: {
      ar: 'قبّتا وحدتي CANDU-6 في المرحلة الثالثة من محطة تشينشان التابعة لـ CNNC (صورة AECL).',
      en: 'Twin CANDU-6 containment domes at CNNC’s Qinshan Phase III station (AECL photograph).',
    },
    imageCredit: 'Atomic Energy of Canada Limited (AECL)',
    imageLicense: 'Attribution',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:CANDU_at_Qinshan.jpg',
    sources: [
      { label: { ar: 'الموقع الرسمي CNNC (بالإنجليزية)', en: 'CNNC Official English Portal' }, url: 'https://en.cnnc.com.cn/' },
      { label: { ar: 'بيانات IAEA PRIS', en: 'IAEA PRIS Database' }, url: 'https://pris.iaea.org/' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
];

export const SEED_PIONEERS: IndustryPioneer[] = [
  {
    id: 'wb-lewis',
    name: 'Wilfrid Bennett Lewis',
    arabicName: 'ويلفريد بينيت لويس',
    lifespan: '1908 – 1987',
    country: { ar: 'كندا (والمملكة المتحدة مولداً)', en: 'Canada (born UK)' },
    countryCode: 'CA',
    institution: {
      ar: 'Atomic Energy of Canada Limited (AECL) — مختبرات تشوك ريفر',
      en: 'Atomic Energy of Canada Limited (AECL) — Chalk River Laboratories',
    },
    discipline: 'reactor-engineering',
    disciplineLabel: {
      ar: 'الفيزياء النووية وهندسة المفاعلات',
      en: 'Nuclear Physics & Reactor Engineering',
    },
    contributionType: {
      ar: 'الرائد التصميمي ومهندس مفهوم CANDU',
      en: 'Chief Architect & Concept Pioneer of CANDU',
    },
    reactorFocus: ['NRX', 'NRU', 'NPD', 'CANDU'],
    roleSummary: {
      ar: 'يُعد الدكتور ويلفريد بينيت لويس (W.B. Lewis) الشخصية العلمية الأبرز في ابتكار وتطوير مفاعلات الماء الثقيل CANDU، حيث قاد الأبحاث في تشوك ريفر نحو استغلال الاقتصاد النيوتروني العالي للماء الثقيل مع اليورانيوم الطبيعي.',
      en: 'Dr. Wilfrid Bennett Lewis (W.B. Lewis) is widely recognized as the intellectual architect of Canada’s CANDU heavy-water reactor program, steering Chalk River R&D toward high neutron economy and natural-uranium power generation.',
    },
    biography: {
      ar: 'تخرج في جامعة كامبريدج وأسهم في تطوير الرادار في الحرب العالمية الثانية قبل انتقاله إلى كندا عام 1946 ليقود مختبرات تشوك ريفر. وعند توليه منصب نائب الرئيس للبحث والتطوير في AECL، دفع باتجاه اختيار الماء الثقيل وأنابيب الضغط والوقود الطبيعي بدلاً من تقنية التخصيب، واضعاً الأساس العلمي لمحطات NPD وبكرينغ وبروس.',
      en: 'Educated at Cambridge and a wartime radar pioneer, Lewis moved to Canada in 1946 to direct Chalk River’s nuclear research. As Senior Vice-President of AECL, he championed heavy-water moderation, natural uranium fuel, and pressure-tube geometry — laying the foundation for NPD, Pickering, and Bruce.',
    },
    keyContributions: {
      ar: [
        'القيادة العلمية لمختبرات تشوك ريفر وتطوير مفاعلي NRX وNRU البحثيين.',
        'صياغة فلسفة الاقتصاد النيوتروني والتزود بالوقود أثناء التشغيل التي تميّز CANDU.',
        'الإشراف العلمي على التحول من المفاعلات التجريبية إلى الطاقة النووية التجارية الكندية.',
      ],
      en: [
        'Directed Chalk River Laboratories through the operationalization of NRX and NRU.',
        'Championed the neutron-economy and natural-uranium philosophy defining CANDU.',
        'Guided Canada’s transition from experimental piles to commercial nuclear power.',
      ],
    },
    notablePublications: [
      'AECL Technical Memoranda on Heavy Water Natural-Uranium Power Reactors (1950s–1960s)',
      'Neutron Economy & High-Burnup Studies (Chalk River / IAEA Proceedings)',
    ],
    photoStatusNote: {
      ar: 'لا تتوفر صورة بورتريه موثقة بترخيص مفتوح في المستودع المحلي حالياً؛ يمكن لمدير المنصة رفع صورة حقيقية مرخصة من لوحة الإدارة.',
      en: 'No verified open-license portrait is archived locally yet; an administrator can upload a licensed photograph via the CMS panel.',
    },
    sources: [
      { label: { ar: 'مختبرات AECL / CNL', en: 'AECL Official Portal' }, url: 'https://www.aecl.ca/' },
      { label: { ar: 'مقال Bennett Lewis المرجعي', en: 'Encyclopedic Biography (Wikipedia)' }, url: 'https://en.wikipedia.org/wiki/Bennett_Lewis' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'homi-bhabha',
    name: 'Homi Jehangir Bhabha',
    arabicName: 'هومي جهانغير بهابها',
    lifespan: '1909 – 1966',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    institution: {
      ar: 'مؤسسة الطاقة الذرية في ترومباي (BARC حالياً) ومعهد تاتا',
      en: 'Atomic Energy Establishment, Trombay (now BARC) & TIFR',
    },
    discipline: 'program-founder',
    disciplineLabel: {
      ar: 'الفيزياء النظرية وتأسيس البرامج النووية',
      en: 'Theoretical Physics & Nuclear Program Leadership',
    },
    contributionType: {
      ar: 'مؤسس البرنامج النووي الهندي ومهندس استراتيجية المراحل الثلاث',
      en: 'Founder of India’s Nuclear Program & Three-Stage Strategy',
    },
    reactorFocus: ['Three-Stage Program', 'PHWR Strategy', 'CIRUS'],
    roleSummary: {
      ar: 'العالم الفيزيائي الهندي الذي أسس البنية التحتية البحثية النووية في الهند وصاغ استراتيجية المراحل الثلاث التي اتخذت من مفاعلات الماء الثقيل المضغوط PHWR حجر الأساس للمرحلة الأولى.',
      en: 'Renowned theoretical physicist who founded India’s civil nuclear institutions and authored the three-stage nuclear energy strategy anchored by natural-uranium PHWRs in Stage 1.',
    },
    biography: {
      ar: 'أنهى الدكتوراه في كامبريدج وأسهم بأبحاث بارزة في الأشعة الكونية وفيزياء الجسيمات قبل تأسيسه معهد تاتا للأبحاث الأساسية (TIFR) عام 1945 ومؤسسة الطاقة الذرية في ترومباي (AEET) عام 1954. وقد اختار مسار الماء الثقيل واليورانيوم الطبيعي للمرحلة الأولى ليتوافق مع موارد الهند الطبيعية ورؤيتها طويلة الأمد للثوريوم السلمي.',
      en: 'After earning his PhD at Cambridge and advancing cosmic-ray physics, Bhabha founded TIFR (1945) and AEET at Trombay (1954). His strategic selection of natural-uranium PHWRs established India’s long-term heavy-water industrial base and domestic R&D independence.',
    },
    keyContributions: {
      ar: [
        'تأسيس مؤسسة الطاقة الذرية في ترومباي التي أُعيدت تسميتها BARC تكريماً له عام 1967.',
        'إطلاق استراتيجية الطاقة النووية المدنية الهندية ذات المراحل الثلاث.',
        'رئاسة أول مؤتمر دولي للأمم المتحدة حول الاستخدامات السلمية للطاقة الذرية في جنيف (1955).',
      ],
      en: [
        'Established AEET (renamed Bhabha Atomic Research Centre in 1967).',
        'Formulated India’s three-stage peaceful nuclear energy roadmap centered on PHWRs.',
        'Presided over the first UN Conference on Peaceful Uses of Atomic Energy (Geneva, 1955).',
      ],
    },
    notablePublications: [
      'UN Geneva Conference Presidential Address on Peaceful Uses of Atomic Energy (1955)',
      'Foundational Papers on Cascade Theory & Indian Nuclear Power Strategy',
    ],
    photoUrl: '/src/assets/photos/homi-bhabha.jpg',
    photoFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Homi_Jehangir_Bhabha_1960s_%28cropped%29.jpg',
    photoCaption: {
      ar: 'صورة تاريخية موثقة للدكتور هومي جهانغير بهابها (ستينيات القرن العشرين — ملكية عامة).',
      en: 'Archival portrait of Dr. Homi Jehangir Bhabha (1960s, Public Domain).',
    },
    photoCredit: 'Mondadori Publishers (Public Domain)',
    photoLicense: 'Public Domain',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Homi_Jehangir_Bhabha_1960s_(cropped).jpg',
    sources: [
      { label: { ar: 'مركز بهابها BARC', en: 'BARC Official Portal' }, url: 'https://www.barc.gov.in/' },
      { label: { ar: 'سيرة هومي بهابها المرجعية', en: 'Encyclopedic Biography (Wikipedia)' }, url: 'https://en.wikipedia.org/wiki/Homi_J._Bhabha' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'anil-kakodkar',
    name: 'Dr. Anil Kakodkar',
    arabicName: 'الدكتور أنيل كاكودكار',
    lifespan: '1943 – present',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    institution: {
      ar: 'BARC / لجنة الطاقة الذرية الهندية (AEC)',
      en: 'BARC / Atomic Energy Commission of India (AEC)',
    },
    discipline: 'safety-design',
    disciplineLabel: {
      ar: 'هندسة المفاعلات والسلامة والتوطين الصناعي',
      en: 'Reactor Design, Safety & Indigenization',
    },
    contributionType: {
      ar: 'قائد تطوير PHWR الوطنية ومفهوم AHWR والمفاعل البحثي DHRUVA',
      en: 'Lead Architect of Indigenous PHWR, DHRUVA & AHWR Programs',
    },
    reactorFocus: ['DHRUVA', 'PHWR-220/540/700', 'AHWR'],
    roleSummary: {
      ar: 'مهندس نووي هندي بارز شغل منصب مدير مركز BARC ثم رئيس لجنة الطاقة الذرية الهندية (2000–2009)، ولعب دوراً محورياً في قيادة تصميم مفاعل DHRUVA وتحديث وإعادة تأهيل مفاعلات PHWR وتطوير مفهوم AHWR.',
      en: 'Distinguished Indian nuclear engineer who served as Director of BARC and Chairman of India’s Atomic Energy Commission (2000–2009), driving DHRUVA, PHWR self-reliance, and Advanced Heavy Water Reactor (AHWR) concepts.',
    },
    biography: {
      ar: 'انضم إلى BARC عام 1964 وترأس قسم تصميم المفاعلات حيث قاد إعادة تأهيل مفاعلَي كالباكام (MAPS) وراجستان (RAPS-1) وأشرف على تصميم وبناء مفاعل DHRUVA البحثي. كما قاد تطوير تصاميم PHWR بقدرتَي 540 و700 ميغاواط وشارك في تأليف أوراق علمية مرجعية لدى IAEA حول تصميم AHWR وميزات السلامة السلبية.',
      en: 'Joining BARC in 1964, Kakodkar led the Reactor Design Division, spearheaded refurbishment engineering for MAPS and RAPS-1, played a key role in designing the DHRUVA research reactor, and championed the indigenous 540/700 MWe PHWR and passive-safety AHWR concepts.',
    },
    keyContributions: {
      ar: [
        'تصميم وهندسة مفاعل الماء الثقيل البحثي الوطني DHRUVA (100 MWth).',
        'قيادة جهود التوطين الهندسي وإعادة التأهيل لمحطات PHWR الهندية في مراحل صعبة.',
        'الإشراف العلمي والمشاركة في نشر أبحاث مفاعل AHWR بالتعاون مع IAEA.',
      ],
      en: [
        'Key engineering role in the indigenous DHRUVA heavy-water research reactor.',
        'Led refurbishment and indigenization breakthroughs across India’s PHWR fleet.',
        'Co-authored foundational IAEA technical papers on passive-safety AHWR design.',
      ],
    },
    notablePublications: [
      'IAEA-TECDOC-1117 / IAEA-SM-353/32 — Advanced Heavy Water Reactor Design (with R.K. Sinha, A.K. Anand, V. Venkat Raj)',
      'Indian Nuclear Power Programme: Indigenous PHWR Developments',
    ],
    photoUrl: '/src/assets/photos/anil-kakodkar.jpg',
    photoFallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Anil_Kakodkar.JPG',
    photoCaption: {
      ar: 'صورة فوتوغرافية حقيقية للدكتور أنيل كاكودكار (ترخيص CC BY-SA 3.0).',
      en: 'Verified photograph of Dr. Anil Kakodkar (CC BY-SA 3.0).',
    },
    photoCredit: 'Wikimedia Commons Contributor',
    photoLicense: 'CC BY-SA 3.0',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Anil_Kakodkar.JPG',
    sources: [
      { label: { ar: 'مركز BARC', en: 'BARC Official Portal' }, url: 'https://www.barc.gov.in/' },
      { label: { ar: 'سيرة أنيل كاكودكار المرجعية', en: 'Encyclopedic Biography (Wikipedia)' }, url: 'https://en.wikipedia.org/wiki/Anil_Kakodkar' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'ak-anand',
    name: 'A.K. Anand',
    arabicName: 'إيه. كيه. أناند',
    lifespan: 'غير منشور',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    institution: {
      ar: 'مركز بهابها للأبحاث الذرية (BARC)',
      en: 'Bhabha Atomic Research Centre (BARC)',
    },
    discipline: 'reactor-engineering',
    disciplineLabel: {
      ar: 'هندسة المفاعلات والهيدروليك الحراري',
      en: 'Reactor Engineering & Design Research',
    },
    contributionType: {
      ar: 'باحث ومشارك في تأليف أوراق IAEA حول تصميم AHWR',
      en: 'BARC Researcher & Co-author of IAEA AHWR Design Studies',
    },
    reactorFocus: ['AHWR', 'PHWR'],
    roleSummary: {
      ar: 'باحث ومهندس نووي في مركز بهابها للأبحاث الذرية (BARC) بالهند، موثق كمؤلف مشارك في الوثائق التقنية للوكالة الدولية للطاقة الذرية (IAEA-TECDOC-1117 / IAEA-SM-353/32) حول تصميم مفاعل الماء الثقيل المتقدم (AHWR).',
      en: 'Nuclear researcher at Bhabha Atomic Research Centre (BARC), documented as a co-author of IAEA technical symposium publications (IAEA-TECDOC-1117 / IAEA-SM-353/32) on India’s Advanced Heavy Water Reactor (AHWR) design.',
    },
    biography: {
      ar: 'ساهم إيه. كيه. أناند ضمن فريق مجموعة تصميم المفاعلات في مركز BARC (إلى جانب R.K. Sinha وA. Kakodkar وV. Venkat Raj وK. Balakrishnan) في بلورة الأسس التصميمية للمفاعل المتقدم المهدأ بالماء الثقيل (AHWR) ذي الدوران الطبيعي وأنظمة السلامة السلبية. التزاماً بالدقة العلمية، لا تورد هذه البطاقة سوى الحقائق المنشورة والموثقة رسمياً.',
      en: 'Working alongside R.K. Sinha, A. Kakodkar, V. Venkat Raj, and K. Balakrishnan at BARC, A.K. Anand co-authored IAEA technical papers detailing the vertical natural-circulation, passive-safety design architecture of the Advanced Heavy Water Reactor (AHWR). Biographical dates not publicly verified are listed as unpublished.',
    },
    keyContributions: {
      ar: [
        'المشاركة البحثية في توثيق مفهوم تصميم مفاعل الماء الثقيل المتقدم (AHWR) ضمن منشورات IAEA.',
        'الإسهام في دراسة الدمج بين تهدئة الماء الثقيل وميزات الإزالة السلبية للحرارة.',
      ],
      en: [
        'Co-authored IAEA-documented conceptual design studies for the Advanced Heavy Water Reactor (AHWR).',
        'Contributed to BARC’s engineering assessments integrating heavy-water moderation with passive cooling.',
      ],
    },
    notablePublications: [
      'IAEA-TECDOC-1117 — "Design and Development of Advanced Heavy Water Reactor" (co-author, IAEA Symposium)',
      'IAEA-SM-353/32 — Evolution of Passive Safety Features in AHWR (co-author)',
    ],
    photoStatusNote: {
      ar: 'لا تتوفر صورة بورتريه موثقة بترخيص مفتوح منشورة علناً؛ التزاماً بالمصداقية لا تُعرض صورة بديلة لشخص آخر أو صورة مولدة بالذكاء الاصطناعي.',
      en: 'No verified public open-license portrait is available. To preserve accuracy, no placeholder or AI-generated portrait is substituted.',
    },
    sources: [
      { label: { ar: 'مكتبة منشورات IAEA', en: 'IAEA Technical Publications Portal' }, url: 'https://www.iaea.org/publications' },
      { label: { ar: 'مركز بهابها BARC', en: 'BARC Official Portal' }, url: 'https://www.barc.gov.in/' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
  {
    id: 'v-venkat-raj',
    name: 'V. Venkat Raj',
    arabicName: 'في. فينكات راج',
    lifespan: 'غير منشور',
    country: { ar: 'الهند', en: 'India' },
    countryCode: 'IN',
    institution: {
      ar: 'مركز بهابها للأبحاث الذرية (BARC) — هندسة السلامة والهيدروليك الحراري',
      en: 'Bhabha Atomic Research Centre (BARC) — Safety & Thermal-Hydraulics',
    },
    discipline: 'thermal-hydraulics',
    disciplineLabel: {
      ar: 'الهيدروليك الحراري وسلامة المفاعلات',
      en: 'Thermal-Hydraulics & Reactor Safety',
    },
    contributionType: {
      ar: 'باحث ومشارك في تأليف دراسات IAEA حول سلامة PHWR وAHWR',
      en: 'BARC Researcher & Co-author of IAEA PHWR/AHWR Safety Papers',
    },
    reactorFocus: ['PHWR', 'AHWR', 'Passive Safety'],
    roleSummary: {
      ar: 'باحث نووي بارز في مركز BARC بالهند تخصص في الهيدروليك الحراري وسلامة المفاعلات، وشارك في تأليف الوثائق التقنية الصادرة عن IAEA حول سلامة وتطوير مفاعلات PHWR وAHWR.',
      en: 'Nuclear researcher at BARC specializing in thermal-hydraulics and reactor safety, co-authoring IAEA technical symposium papers (incl. IAEA-TECDOC-1117 / IAEA-SM-353/32) addressing PHWR and AHWR passive safety.',
    },
    biography: {
      ar: 'عمل في. فينكات راج ضمن فرق أبحاث السلامة والهيدروليك الحراري في مركز بهابها للأبحاث الذرية (BARC)، وساهم في نشر دراسات علمية معترف بها دولياً لدى الوكالة الدولية للطاقة الذرية تتناول سلوك التدفق ثنائي الطور وإزالة الحرارة المتبقية سلبياً في مفاعلات الماء الثقيل. لا تتوفر تفاصيل سيرة ذاتية إضافية موثقة علناً.',
      en: 'Part of BARC’s thermal-hydraulics and safety research community, V. Venkat Raj contributed to internationally cited IAEA technical documentation examining natural circulation, two-phase flow behavior, and passive decay heat removal for Indian PHWR and AHWR concepts.',
    },
    keyContributions: {
      ar: [
        'المشاركة في تأليف أوراق IAEA-TECDOC-1117 وIAEA-SM-353/32 حول مفاعل الماء الثقيل المتقدم (AHWR).',
        'دعم أبحاث السلامة والهيدروليك الحراري لمفاعلات PHWR ومفاهيم التبريد الطبيعي السلبي.',
      ],
      en: [
        'Co-authored IAEA-TECDOC-1117 / IAEA-SM-353/32 publications on AHWR safety and design.',
        'Advanced thermal-hydraulic safety evaluations supporting Indian PHWR and passive-cooling systems.',
      ],
    },
    notablePublications: [
      'IAEA-TECDOC-1117 / IAEA-SM-353/32 — AHWR Passive Safety & Thermal-Hydraulics Studies (co-author)',
      'IAEA Technical Reports on PHWR Thermal-Hydraulics and Safety Analysis',
    ],
    photoStatusNote: {
      ar: 'لا تتوفر صورة بورتريه موثقة بترخيص مفتوح منشورة علناً؛ يمكن لمدير المنصة رفع صورة حقيقية مرخصة عند توفرها.',
      en: 'No verified open-license portrait is publicly archived; an administrator can upload a licensed photograph via the CMS panel.',
    },
    sources: [
      { label: { ar: 'مكتبة منشورات IAEA', en: 'IAEA Technical Publications Portal' }, url: 'https://www.iaea.org/publications' },
      { label: { ar: 'مركز بهابها BARC', en: 'BARC Official Portal' }, url: 'https://www.barc.gov.in/' },
    ],
    lastReviewed: REVIEWED,
    published: true,
  },
];
