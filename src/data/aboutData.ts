export interface TimelineMilestone {
  yearFa: string;
  yearEn: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
}

export interface CoreValueItem {
  id: string;
  fa: string;
  en: string;
}

export interface AwardItem {
  id: string;
  group: 'certifications' | 'honors';
  titleFa: string;
  titleEn: string;
  issuerFa: string;
  issuerEn: string;
  yearFa: string;
  yearEn: string;
  image: string;
}

export const HISTORY_DATA = {
  eyebrowFa: 'تأسیس ۱۳۵۹ • میراث صنعتی و اصالت طعم ایرانی',
  eyebrowEn: 'EST. 1980 • FOUR DECADES OF PERSIAN CRAFT',
  paragraphsFa: [
    'از سال ۱۳۵۹ که با تولید آبلیمو و کمی بعد کشک مایع پاستوریزه شروع به کار کردیم سال‌ها می‌گذرد... تا به امروز هم، بعد از حدود چهار دهه، مفتخریم که با محصولات متنوع، از قبیل کشک سنتی، آبلیمو، رب انار، رب گوجه‌فرنگی، شربت سکنجبین، کنسرو خوراک‌ها، آبغوره، سرکه و رشته آش زینت‌بخش سفره‌های ایرانی شده‌ایم.',
    'کارخانه شرکت فرآورده‌های غذایی سمیه در زمینی به مساحت ۱۰٬۰۰۰ مترمربع در شهرک صنعتی صفادشت ملارد استقرار داشته و محصولات خود را با رعایت اصول استانداردهای ISO 9001:2015، ISO 22000:2018 و HACCP از موسسه DAS انگلستان روانه بازار می‌نماید.',
    'علاوه بر داخل ایران، تولیدات شرکت فرآورده‌های غذایی سمیه در کشورهایی چون آلمان، کویت، آمریکا، کانادا، امارات متحده عربی، عراق و سوئد در دسترس مصرف‌کنندگان عزیز است.',
  ],
  paragraphsEn: [
    'Since founding our journey in 1980 (1359 SH) with natural pressed lime juice—soon followed by Iran’s first industrial pasteurized liquid Kashk—over four decades have passed. Today, we are proud to enrich Iranian family tables with an expansive lineup of traditional Kashk, lime juice, pomegranate paste, Sekanjabin syrup, ready canned stews, verjuice, vinegar, and soup noodles.',
    'Situated across a 10,000 m² modern facility in Safadasht Industrial Estate (Malard), Somayeh Food Products Co. manufactures its portfolio in strict accordance with ISO 9001:2015, ISO 22000:2018, and HACCP systems certified by DAS United Kingdom.',
    'Beyond nationwide distribution across Iran, Somayeh products regularly reach households across Germany, Kuwait, the United States, Canada, the United Arab Emirates, Iraq, and Sweden.',
  ],
  exportCountriesFa: ['آلمان', 'سوئد', 'ایالات متحده آمریکا', 'کانادا', 'امارات متحده عربی', 'کویت', 'عراق'],
  exportCountriesEn: ['Germany', 'Sweden', 'United States', 'Canada', 'United Arab Emirates', 'Kuwait', 'Iraq'],
  milestones: [
    {
      yearFa: '۱۳۵۹',
      yearEn: '1980',
      titleFa: 'آغاز راه با آبلیموی طبیعی',
      titleEn: 'Founding With Pure Lime Juice',
      descFa: 'شروع فعالیت تولیدی شرکت فرآورده‌های غذایی سمیه و ورود به سفره‌های ایرانی.',
      descEn: 'Establishment of Somayeh Food Products Co. with aroma-preserved natural citrus juices.',
    },
    {
      yearFa: 'پیشگامی صنعتی',
      yearEn: 'Industrial Pioneer',
      titleFa: 'نخستین کشک پاستوریزه ایران',
      titleEn: 'Iran’s First Pasteurized Kashk',
      descFa: 'استانداردسازی صنعتی کشک مایع سنتی در شیشه‌های بهداشتی بدون مواد نگهدارنده.',
      descEn: 'Industrializing traditional liquid Kashk with clean thermal pasteurization and zero preservatives.',
    },
    {
      yearFa: 'شهرک صنعتی صفادشت',
      yearEn: 'Safadasht Plant',
      titleFa: 'کارخانه ۱۰٬۰۰۰ مترمربعی و خطوط پیشرفته',
      titleEn: '10,000 m² Modern Facility',
      descFa: 'گسترش خطوط رب انار، عرقیات، کنسروجات، سرکه و اخذ گواهینامه‌های DAS انگلستان.',
      descEn: 'Expansion across condiments, distillates & cans under ISO 9001, ISO 22000 & HACCP.',
    },
    {
      yearFa: 'نوآوری و جهان',
      yearEn: 'Global & Kashkam',
      titleFa: 'تولد «کشکام» و صادرات به ۷ کشور',
      titleEn: 'Kashkam Innovation & 7 Export Hubs',
      descFa: 'عرضه نخستین کشک خشک ورقه‌ای ترد ایران و حضور فعال در بازارهای اروپا، آمریکای شمالی و خلیج فارس.',
      descEn: 'Launching crunchy high-protein Kashkam crisps alongside sustainable exports worldwide.',
    },
  ] as TimelineMilestone[],
};

export const CHARTER_DATA = {
  introFa:
    'شرکت فرآورده‌های غذایی سمیه فعالیت خود را از سال ۱۳۵۹ با تولید آبلیمو آغاز نمود. در گذر زمان، سبد محصولات سازمان را گسترش داده و در حال حاضر تولیدکننده گروه محصولات کشک، آبلیمو، نوشیدنی، عرقیات، کنسرو، رب انار، رشته آش، شربت، سرکه، آبغوره و کشک خشک تنقلاتی (کشکام) با بسته‌بندی‌های متنوع می‌باشد.',
  introEn:
    'Somayeh Food Products Co. began operating in 1980 with natural lime juice. Over the decades, our product portfolio expanded across liquid Kashk, beverages, herbal distillates, canned dishes, pomegranate paste, Reshte noodles, syrups, vinegars, sour grape juice, and crispy dried kashk snacks (Kashkam).',
  missionFa:
    'ما در شرکت فرآورده‌های غذایی سمیه با توجه به بینش و آگاهی مصرف‌کننده برآنیم محصولاتی را خلق کنیم که مصرف‌کنندگان، مزه‌های ناب سرزمینمان را با طعم ویژه محصولات ما تجربه نموده و به اشتراک بگذارند.',
  missionEn:
    'Guided by consumer insight and nutritional awareness, we create authentic food products that invite households everywhere to experience and share the pure flavors of our land.',
  visionFa: 'رهبری بازارهای داخلی و حضور فعال در بازارهای جهانی',
  visionEn: 'Leadership in domestic markets and active growth across international retail shelves.',
  coreValues: [
    { id: 'v1', fa: 'احترام و صداقت', en: 'Respect & Integrity' },
    { id: 'v2', fa: 'تعامل، همکاری و کار تیمی', en: 'Collaboration & Teamwork' },
    { id: 'v3', fa: 'مسئولیت‌پذیری', en: 'Accountability' },
    { id: 'v4', fa: 'مشتری‌مداری', en: 'Customer Centricity' },
    { id: 'v5', fa: 'بهبود مستمر', en: 'Continuous Improvement' },
    { id: 'v6', fa: 'رعایت موارد بهداشتی و ایمنی', en: 'Strict Hygiene & Food Safety' },
    { id: 'v7', fa: 'نظم و انضباط', en: 'Operational Discipline' },
    { id: 'v8', fa: 'خلاقیت و نوآوری', en: 'Creativity & Innovation' },
  ] as CoreValueItem[],
  policyGoalsFa: [
    'حفظ و ارتقاء کیفیت و سلامت محصولات در انطباق با الزامات سیستم مدیریت کیفیت و ایمنی مواد غذایی',
    'نوآوری و متمایزسازی سبد محصولات',
    'تمرکز به مشتری با هدف ارتقاء رضایت مشتریان',
    'تعهد به بهبود مداوم و افزایش بهره‌وری فرایندها از طریق رویکردهای نوین از جمله نظام مدیریت ریسک',
    'رشد و توسعه سرمایه‌های سازمان، سرمایه‌های انسانی و سهم بازار داخل و خارج',
  ],
  policyGoalsEn: [
    'Preserve and elevate product quality & safety in full compliance with Food Safety & Quality Management standards.',
    'Drive ongoing innovation and differentiation across Somayeh’s product portfolio.',
    'Maintain unwavering customer focus dedicated to lasting consumer trust and satisfaction.',
    'Commit to continuous process efficiency and modern risk-based management frameworks.',
    'Cultivate organizational equity, empowered human capital, and domestic & export market share.',
  ],
  closingCommitmentFa:
    'باور داریم اصول منشور سازمانی به علاوه دو سرمایه گرانقدر «قدرت و نام نیک سمیه در بازار» و «همکاران متخصص، همدل و آموزش‌پذیر» تضمین‌کننده بقاء و رشد ما در صنعت خواهد بود؛ لذا با استقرار نظام شایستگی منابع انسانی، جذب، توانمندسازی و نگهداشت سرمایه‌های انسانی خود را ارتقاء بخشیده و در راستای حفظ منافع کلی ذی‌نفعان گام برمی‌داریم.',
  closingCommitmentEn:
    'Alongside these guiding principles, we believe two priceless assets—“the strength and good name of Somayeh in the market” and our “dedicated, skilled, and learning-driven colleagues”—secure our enduring industrial growth and shared stakeholder value.',
};

export const AWARDS_LIST: AwardItem[] = [
  {
    id: 'award-01',
    group: 'honors',
    titleFa: 'گواهی اهتمام به کیفیت در پنجمین دوره جایزه ملی کیفیت سازمان غذا و دارو',
    titleEn: 'Certificate of Commitment to Quality — 5th National FDA Quality Award',
    issuerFa: 'سازمان غذا و دارو',
    issuerEn: 'Iran Food & Drug Administration',
    yearFa: 'جایزه ملی کیفیت',
    yearEn: 'National Quality Award',
    image: './assets/about/award_01.webp',
  },
  {
    id: 'award-02',
    group: 'honors',
    titleFa: 'تندیس و گواهی پنجمین دوره جایزه ملی کیفیت سازمان غذا و دارو',
    titleEn: 'Trophy & Commendation — 5th National FDA Quality Award',
    issuerFa: 'سازمان غذا و دارو',
    issuerEn: 'Iran Food & Drug Administration',
    yearFa: 'دوره پنجم',
    yearEn: '5th Edition',
    image: './assets/about/award_02.webp',
  },
  {
    id: 'award-03',
    group: 'certifications',
    titleFa: 'گواهینامه سیستم مدیریت ایمنی مواد غذایی HACCP',
    titleEn: 'HACCP Food Safety Management System Certificate',
    issuerFa: 'موسسه SMG',
    issuerEn: 'SMG Certification Body',
    yearFa: 'استاندارد بین‌المللی',
    yearEn: 'International Standard',
    image: './assets/about/award_03.webp',
  },
  {
    id: 'award-04',
    group: 'certifications',
    titleFa: 'گواهینامه مدیریت کیفیت ISO 9001:2015',
    titleEn: 'ISO 9001:2015 Quality Management System Certificate',
    issuerFa: 'موسسه SMG',
    issuerEn: 'SMG Certification Body',
    yearFa: 'استاندارد بین‌المللی',
    yearEn: 'International Standard',
    image: './assets/about/award_04.webp',
  },
  {
    id: 'award-05',
    group: 'certifications',
    titleFa: 'گواهینامه مدیریت ایمنی مواد غذایی ISO 22000:2018',
    titleEn: 'ISO 22000:2018 Food Safety Management Certificate',
    issuerFa: 'موسسه SMG',
    issuerEn: 'SMG Certification Body',
    yearFa: 'استاندارد بین‌المللی',
    yearEn: 'International Standard',
    image: './assets/about/award_05.webp',
  },
  {
    id: 'award-06',
    group: 'certifications',
    titleFa: 'گواهینامه بین‌المللی حلال (Halal Certificate)',
    titleEn: 'Global Halal Certification',
    issuerFa: 'موسسه جهانی حلال',
    issuerEn: 'World Halal Authority',
    yearFa: 'گواهینامه صادراتی',
    yearEn: 'Export Accreditation',
    image: './assets/about/award_06.webp',
  },
  {
    id: 'award-07',
    group: 'honors',
    titleFa: 'لوح تقدیر از سازمان صنعت، معدن و تجارت — سال ۱۳۹۵',
    titleEn: 'Appreciation Plaque — Ministry of Industry & Trade (2016)',
    issuerFa: 'سازمان صنعت، معدن و تجارت',
    issuerEn: 'Industry, Mine & Trade Organization',
    yearFa: '۱۳۹۵',
    yearEn: '1395 / 2016',
    image: './assets/about/award_07.webp',
  },
  {
    id: 'award-08',
    group: 'honors',
    titleFa: 'لوح تقدیر از سازمان صنعت، معدن و تجارت — سال ۱۳۹۴',
    titleEn: 'Appreciation Plaque — Ministry of Industry & Trade (2015)',
    issuerFa: 'سازمان صنعت، معدن و تجارت',
    issuerEn: 'Industry, Mine & Trade Organization',
    yearFa: '۱۳۹۴',
    yearEn: '1394 / 2015',
    image: './assets/about/award_08.webp',
  },
  {
    id: 'award-09',
    group: 'honors',
    titleFa: 'تندیس و تقدیرنامه نهمین جشنواره ملی مدیران و تولیدکنندگان',
    titleEn: '9th National Festival of Top Managers & Producers',
    issuerFa: 'جشنواره ملی تولیدکنندگان',
    issuerEn: 'National Producers Festival',
    yearFa: 'دوره نهم',
    yearEn: '9th Edition',
    image: './assets/about/award_09.webp',
  },
  {
    id: 'award-10',
    group: 'honors',
    titleFa: 'تندیس همایش محصولات برتر صنایع غذایی',
    titleEn: 'Top Food Industry Products Summit Distinction',
    issuerFa: 'همایش صنایع غذایی ایران',
    issuerEn: 'Iran Food Summit',
    yearFa: 'افتخار ملی',
    yearEn: 'National Distinction',
    image: './assets/about/award_10.webp',
  },
  {
    id: 'award-11',
    group: 'honors',
    titleFa: 'یازدهمین دوره اعطای نشان ایمنی و سلامت',
    titleEn: '11th Safety & Health Symbol Award (Neshan-e Salamat)',
    issuerFa: 'سازمان غذا و دارو',
    issuerEn: 'Ministry of Health / FDA',
    yearFa: 'دوره یازدهم',
    yearEn: '11th Edition',
    image: './assets/about/award_11.webp',
  },
  {
    id: 'award-12',
    group: 'honors',
    titleFa: 'جایزه سیب طلایی صنایع غذایی',
    titleEn: 'Golden Apple of Food Industries Award',
    issuerFa: 'جشنواره صنایع غذایی',
    issuerEn: 'Food Industry Guild',
    yearFa: 'نشان طلایی',
    yearEn: 'Golden Symbol',
    image: './assets/about/award_12.webp',
  },
  {
    id: 'award-13',
    group: 'honors',
    titleFa: 'تندیس گرامیداشت روز ملی صنعت و معدن',
    titleEn: 'National Industry & Mine Day Commemorative Honor',
    issuerFa: 'خانه صنعت و معدن',
    issuerEn: 'House of Industry & Mine',
    yearFa: 'روز صنعت و معدن',
    yearEn: 'Industry Day',
    image: './assets/about/award_13.webp',
  },
  {
    id: 'award-14',
    group: 'honors',
    titleFa: 'چهارمین همایش اعطای گواهینامه و تندیس رعایت حقوق مصرف‌کنندگان — ۱۳۹۵',
    titleEn: '4th Consumer Rights Protection Certificate & Trophy (2016)',
    issuerFa: 'انجمن حمایت از حقوق مصرف‌کنندگان',
    issuerEn: 'Consumer Rights Protection Agency',
    yearFa: '۱۳۹۵',
    yearEn: '1395 / 2016',
    image: './assets/about/award_14.webp',
  },
  {
    id: 'award-15',
    group: 'honors',
    titleFa: 'سومین همایش اعطای گواهینامه و تندیس رعایت حقوق مصرف‌کنندگان — ۱۳۹۴',
    titleEn: '3rd Consumer Rights Protection Certificate & Trophy (2015)',
    issuerFa: 'انجمن حمایت از حقوق مصرف‌کنندگان',
    issuerEn: 'Consumer Rights Protection Agency',
    yearFa: '۱۳۹۴',
    yearEn: '1394 / 2015',
    image: './assets/about/award_15.webp',
  },
];
