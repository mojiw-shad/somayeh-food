export type Lang = 'fa' | 'en' | 'ar' | 'ru' | 'de';

export interface LanguageMeta {
  code: Lang;
  short: string;
  native: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'fa', short: 'FA', native: 'فارسی', dir: 'rtl' },
  { code: 'en', short: 'EN', native: 'English', dir: 'ltr' },
  { code: 'ar', short: 'AR', native: 'العربية', dir: 'rtl' },
  { code: 'ru', short: 'RU', native: 'Русский', dir: 'ltr' },
  { code: 'de', short: 'DE', native: 'Deutsch', dir: 'ltr' },
];

export function isRtl(lang: Lang): boolean {
  return lang === 'fa' || lang === 'ar';
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function formatCount(num: number, lang: Lang): string {
  const s = String(num);
  if (lang === 'fa') {
    return s.replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
  }
  return s;
}

export interface BentoRecipe {
  id: string;
  tagFa: string;
  tagEn: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  image: string;
  prepTimeFa: string;
  prepTimeEn: string;
  servingsFa: string;
  servingsEn: string;
  ingredientsFa: string[];
  ingredientsEn: string[];
  stepsFa: string[];
  stepsEn: string[];
  linkedProductIds: string[];
}

export const COPY = {
  fa: {
    brandName: 'سمیه',
    brandFull: 'شرکت فرآورده‌های غذایی سمیه',
    nav: {
      home: 'صفحه اصلی',
      story: 'کشک سمیه',
      kashkam: 'کشکام',
      products: 'محصولات',
      recipes: 'آشپزی',
      wiki: 'بیشتر بدانیم',
      gallery: 'گالری و اخبار',
      about: 'درباره ما',
      careers: 'فرصت‌های شغلی',
      export: 'صادرات و میراث',
      contact: 'تماس با ما',
      shop: 'خرید از دیجی‌کالا',
    },
    hero: {
      eyebrow: 'تأسیس ۱۳۵۹ • اصالت سفره ایرانی',
      headline1: 'مزه‌های ناب سرزمینمان،',
      headline2: 'بر سفره امروز خانواده‌های ایرانی.',
      subtitle:
        'بیش از چهار دهه است که سمیه با نخستین کشک مایع پاستوریزه ایران، اسنک پروتئینی کشکام، آبلیموی طبیعی و رب انار یاقوتی، عطر و اصالت آشپزی ایرانی را با بالاترین استاندارد سلامت به خانه‌ها می‌آورد.',
      ctaExplore: 'مشاهده محصولات',
      ctaKashkam: 'آشنایی با کشکام',
      statYears: '۴۵+ سال سابقه اصیل',
      statProducts: 'محصول اصیل ایرانی',
      statCert: 'استاندارد DAS انگلستان',
      dockHint: 'محصولات شاخص سمیه',
    },
    kashk: {
      eyebrow: 'پرچم‌دار سمیه • از سال ۱۳۵۹',
      title: 'نخستین کشک پاستوریزه ایران؛ غلیظ، مخملی و اصیل.',
      subtitle:
        'سمیه با استانداردسازی سنتی‌ترین چاشنی آشپزخانه ایرانی، طعم خاطره‌انگیز کشک خانگی را با اطمینان کامل بهداشتی و بدون مواد نگهدارنده در دسترس هر خانواده قرار داد.',
      cards: [
        {
          step: '۰۱',
          title: 'کشک زنده و مخملی، بدون مواد نگهدارنده',
          body: 'بافت غلیظ و کرمی کشک مایع سمیه تنها با پاستوریزاسیون دقیق حرارتی و فیلتراسیون مدرن به دست می‌آید و عطر لبنی اصیل را حفظ می‌کند.',
        },
        {
          step: '۰۲',
          title: 'تنوع بسته‌بندی برای هر آشپزخانه',
          body: 'از شیشه ۴۷۰ گرمی کلاسیک و خانواده ۶۵۰ گرمی تا کشک طعم‌دار نعنا و سیر، آسان‌پک انعطاف‌پذیر ۴۵۰ گرمی و لیوانی ۴۶۰ گرمی.',
        },
        {
          step: '۰۳',
          title: 'انتخاب نخست سرآشپزها و صادرات جهانی',
          body: 'حاضر روی میز خانواده‌ها در ایران، آلمان، سوئد، آمریکا، کانادا، امارات، کویت و عراق با گواهینامه‌های ISO 22000 و HACCP.',
        },
      ],
      variantsTitle: 'تنوع وزن و بسته‌بندی کشک مایع سمیه',
    },
    lime: {
      eyebrow: 'سرآغاز داستان سمیه • از سال ۱۳۵۹',
      title: 'آبلیمو طبیعی سمیه؛ طراوت لیموی تازه در هر قطره.',
      subtitle:
        'نخستین محصولی که نام سمیه را در سال ۱۳۵۹ در آشپزخانه‌های ایران ماندگار کرد؛ آبلیمویی شفاف، خوش‌عطر و یکدست برای کباب‌های زعفرانی، سالاد و خورش‌های اصیل.',
      cards: [
        {
          step: '۰۱',
          title: 'نخستین امضای اصالت سمیه از سال ۱۳۵۹',
          body: 'شرکت سمیه فعالیت خود را بیش از چهار دهه پیش با عصاره‌گیری دقیق و استانداردسازی آبلیموی طبیعی آغاز کرد و عطر ناب لیموی ایرانی را حفظ نمود.',
          tag: 'شیشه ۵۰۰ گرم',
        },
        {
          step: '۰۲',
          title: 'بطری‌های شیشه‌ای محافظ عطر و اسانس طبیعی',
          body: 'عرضه در بطری‌های شیشه‌ای ۲۶۰ و ۵۰۰ گرمی رومیزی برای جلوگیری از افت عطر طبیعی لیمو و حفظ شفافیت و طعم واقعی روی میز غذا.',
          tag: 'شیشه ۲۶۰ گرم',
        },
        {
          step: '۰۳',
          title: 'از ساشه تک‌نفره سفر تا گالن آشپزخانه‌های حرفه‌ای',
          body: 'تنوع کامل بسته‌بندی از ساشه بهداشتی ۱۰ گرمی تا بطری‌های ۹۱۰ گرمی، ۱.۵ لیتری خانواده و گالن ۴۰۰۰ سی‌سی ویژه رستوران‌ها و کترینگ‌ها.',
          tag: 'تا گالن ۴ لیتری',
        },
      ],
      variantsTitle: 'تنوع وزن و بسته‌بندی آبلیمو طبیعی سمیه',
      pairingLabel: 'پیشنهاد سرآشپز',
      pairingText:
        'چاشنی بی‌بدیل جوجه‌کباب زعفرانی، سالاد شیرازی، ماهی کبابی، خورش قیمه و شربت خنک تابستانی.',
    },
    kashkam: {
      eyebrow: 'نوآوری سلامت‌محور سمیه',
      title: 'کشکام؛ میان‌وعده‌ای ترد، طبیعی و سرشار از پروتئین.',
      subtitle:
        'کشکام نخستین کشک تنقلاتی ورقه‌ای ایران است؛ طعمی ترد و دلچسب که بدون یک قطره روغن سرخ‌کردنی، جایگزین سالم تنقلات روزمره کودکان، نوجوانان و ورزشکاران می‌شود.',
      metrics: [
        {
          value: '۱۵×',
          label: 'پروتئین بیشتر از شیر',
          sub: 'جایگزین مغذی برای ورزشکاران و مدارس',
          tone: 'red',
        },
        {
          value: '۴×',
          label: 'کلسیم بیشتر از شیر',
          sub: 'غنی از کلسیم طبیعی لبنی برای رشد',
          tone: 'dark',
        },
        {
          value: '۰٪',
          label: 'روغن سرخ‌کردنی',
          sub: 'کاملاً خشک و ترد با فرمولاسیون طبیعی',
          tone: 'warm',
        },
      ],
      flavorsLabel: 'همه طعم‌ها و بسته‌بندی‌های کشکام',
    },
    gallery: {
      eyebrow: 'کلکسیون کامل طعم‌های ایرانی',
      title: 'از باغ‌های لیمو و انار تا عطر سفره‌های اصیل.',
      subtitle:
        'چاشنی‌ها، عرقیات گیاهی، رب انار و خوراک‌های آماده سمیه با انتخاب بهترین محصولات کشاورزی ایران و بسته‌بندی بهداشتی، همراه همیشگی آشپزی خانگی و حرفه‌ای هستند.',
      catalogHeading: 'فهرست کامل محصولات سمیه',
      searchPlaceholder: 'جست‌وجوی نام محصول، طعم یا وزن...',
      allFilter: 'همه محصولات',
      view3D: 'مشاهده محصول',
      b2bOrder: 'سفارش عمده و صادرات',
    },
    recipes: {
      eyebrow: 'مجله آشپزی سمیه',
      title: 'دستورپخت‌های اصیل با چاشنی‌های سمیه.',
      subtitle: 'ایده‌های خوش‌طعم سرآشپز برای آش رشته، کشک بادمجان و خورش فسنجان با محصولات اصیل سمیه.',
      viewRecipe: 'مشاهده دستورپخت',
      ingredientsTitle: 'مواد لازم پیشنهادی',
      stepsTitle: 'مراحل آماده‌سازی سرآشپز',
      productsTitle: 'محصولات سمیه در این دستورپخت',
    },
    heritage: {
      eyebrow: 'چهار دهه اصالت و صادرات جهانی',
      title: 'از سال ۱۳۵۹، نماد کیفیت در صنعت غذای ایران.',
      subtitle:
        'کارخانه سمیه در زمینی به وسعت ۱۰٬۰۰۰ مترمربع در شهرک صنعتی صفادشت، عطر و کیفیت طعم‌های اصیل ایرانی را به بازارهای اروپا، آمریکای شمالی و خلیج فارس می‌رساند.',
      missionTitle: 'ماموریت',
      missionBody:
        'عرضه فرآورده‌های غذایی و لبنی طبیعی، سالم و استاندارد با تکیه بر فناوری روز و حفظ اصالت مزه ایرانی.',
      visionTitle: 'چشم‌انداز',
      visionBody:
        'پیشگامی در نوآوری اسنک‌های سلامت‌محور (کشکام) و حضور پررنگ‌تر در زنجیره تأمین بازارهای بین‌المللی.',
      valuesTitle: 'ارزش‌ها',
      valuesBody:
        'صداقت در سلامت مواد اولیه، احترام به مصرف‌کننده، ثبات کیفیت و پایبندی کامل به استانداردهای جهانی ISO 9001، ISO 22000 و HACCP در تمامی خطوط تولید.',
      certsLabel: 'دارای گواهینامه‌های بین‌المللی از DAS انگلستان',
      marketsTitle: 'بازارهای صادراتی سمیه در جهان',
      b2bBannerTitle: 'تامین عمده فروشگاهی و صادرات B2B',
      b2bBannerBody: 'برای دریافت کاتالوگ عمده‌فروشی، لیست قیمت نمایندگان و پالت‌های صادراتی با واحد فروش سمیه در تماس باشید.',
    },
    contact: {
      eyebrow: 'ارتباط مستقیم و نمایندگی‌ها',
      title: 'همیشه در دسترس شما هستیم.',
      subtitle:
        'دفتر مرکزی تهران، کارخانه صفادشت، واحد فروش و امور مشتریان آماده پاسخ‌گویی به سفارش‌های خرد، عمده و صادراتی هستند.',
      hqTitle: 'دفتر مرکزی تهران',
      hqAddr: 'تهران، بلوار جنت‌آباد مرکزی، خیابان مخبری (۳۵ متری گلستان)، پلاک ۲۱۵',
      factoryTitle: 'کارخانه و شهرک صنعتی صفادشت',
      factoryAddr: 'ملارد، شهرک صنعتی صفادشت، بلوار اردیبهشت، نبش خیابان دوم غربی، پلاک ۲۱۲',
      salesTitle: 'فروش و امور نمایندگان',
      supportTitle: 'صدای مشتری و خرید اینترنتی',
    },
    footer: {
      copy: '© ۱۳۵۹ تا ۱۴۰۵ شرکت فرآورده‌های غذایی سمیه — تمامی حقوق محفوظ است.',
      note: 'مزه‌های ناب سرزمینمان • تولیدشده در کارخانه صفادشت با گواهینامه‌های بین‌المللی',
    },
    modal: {
      notesTitle: 'معرفی محصول',
      pairingTitle: 'پیشنهاد سرو و مصرف',
      variantsTitle: 'سایر وزن‌ها و بسته‌بندی‌های این خانواده',
      close: 'بستن',
    },
  },
  en: {
    brandName: 'SOMAYEH',
    brandFull: 'Somayeh Food Products Co.',
    nav: {
      home: 'Home',
      story: 'Kashk Story',
      kashkam: 'Kashkam',
      products: 'Products',
      recipes: 'Recipes',
      wiki: 'Learn More',
      gallery: 'News',
      about: 'About Us',
      careers: 'Careers',
      export: 'Heritage & Export',
      contact: 'Contact',
      shop: 'Shop Digikala',
    },
    hero: {
      eyebrow: 'EST. 1980 • AUTHENTIC PERSIAN PANTRY',
      headline1: 'Pure Flavors of Our Land,',
      headline2: 'Crafted for Today’s Family Table.',
      subtitle:
        'For over four decades, Somayeh has brought Iran’s first pasteurized Liquid Kashk, high-protein Kashkam crisps, fresh-pressed lime juice, and ruby pomegranate paste to kitchens worldwide.',
      ctaExplore: 'Explore Collection',
      ctaKashkam: 'Discover Kashkam',
      statYears: '45+ Years Heritage',
      statProducts: 'Authentic Pantry SKUs',
      statCert: 'DAS UK Certified',
      dockHint: 'Signature Somayeh Lineup',
    },
    kashk: {
      eyebrow: 'SOMAYEH FLAGSHIP • SINCE 1980',
      title: 'Iran’s First Pasteurized Liquid Kashk.',
      subtitle:
        'By bringing modern food-safety standards to Persia’s most beloved culinary staple, Somayeh delivers velvety richness and pure dairy taste with zero artificial preservatives.',
      cards: [
        {
          step: '01',
          title: 'Thick Velvety Culture, Zero Artificial Preservatives',
          body: 'Only precise thermal pasteurization and clean stainless filtration produce Somayeh’s creamy liquid whey richness.',
        },
        {
          step: '02',
          title: 'Engineered for Every Kitchen Counter',
          body: 'Choose from 470g Classic Flint Glass, 650g Family Glass, Flavored Mint & Garlic, 450g Easy-Squeeze Asan Pack, or 460g Table Tubs.',
        },
        {
          step: '03',
          title: 'Chef-Trusted & Export Ready Across 7 Countries',
          body: 'Certified under ISO 9001:2015, ISO 22000:2018, and HACCP by DAS UK for families in Iran, Europe, North America, and the Gulf.',
        },
      ],
      variantsTitle: 'Liquid Kashk Sizes & Packaging',
    },
    lime: {
      eyebrow: 'SOMAYEH’S FOUNDING SIGNATURE • SINCE 1980',
      title: 'Pure Pressed Lime Juice; Bright Orchard Aroma in Every Drop.',
      subtitle:
        'The founding product that introduced Somayeh to Iranian kitchens in 1980 — crisp, clean citrus brightness crafted for saffron kebabs, garden salads, and traditional stews.',
      cards: [
        {
          step: '01',
          title: 'Our Original Heritage Since 1980',
          body: 'Somayeh began its legacy over four decades ago by bringing rigorous hygiene standards and pure essential-oil retention to natural Iranian lime juice.',
          tag: '500g Glass',
        },
        {
          step: '02',
          title: 'Aroma-Shield Flint Glass Bottles',
          body: 'Bottled in protective 260g and 500g flint glass designed to lock in delicate citrus zest and keep crisp table flavor uncompromised.',
          tag: '260g Table',
        },
        {
          step: '03',
          title: 'From Travel Sachets to Chef Catering Gallons',
          body: 'Six versatile sizes spanning single-serve 10g sachets, 910g and 1500g family bottles, and 4000cc commercial culinary gallons.',
          tag: 'Up to 4000cc',
        },
      ],
      variantsTitle: 'Explore All 6 Natural Lime Juice Packs',
      pairingLabel: 'Chef Pairing Ritual',
      pairingText:
        'Essential for saffron chicken marinades, Shirazi cucumber-tomato salad, grilled fish, and sparkling summer coolers.',
    },
    kashkam: {
      eyebrow: 'MODERN HEALTHY SNACKING',
      title: 'Kashkam: Crispy, Savory & Naturally High-Protein.',
      subtitle:
        'Iran’s first wafer-thin dried kashk snack — crunchy, richly flavored, and made with zero frying oil for active lifestyles, school lunchboxes, and smart everyday snacking.',
      metrics: [
        {
          value: '15×',
          label: 'More Protein Than Milk',
          sub: 'Built for active lifestyles and smart snacking',
          tone: 'red',
        },
        {
          value: '4×',
          label: 'More Calcium Than Milk',
          sub: 'Naturally mineral-rich dairy nutrition',
          tone: 'dark',
        },
        {
          value: '0%',
          label: 'Frying Oil Added',
          sub: 'Baked crisp with balanced sea salt & herbs',
          tone: 'warm',
        },
      ],
      flavorsLabel: 'Explore All 6 Kashkam Flavors & Packs',
    },
    gallery: {
      eyebrow: 'COMPLETE PERSIAN PANTRY',
      title: 'From Citrus Orchards to Evening Stews.',
      subtitle:
        'From pure lime juice and pomegranate reductions to steam-distilled herbal extracts and ready Persian dishes, discover every staple crafted by Somayeh.',
      catalogHeading: 'Full Somayeh Product Catalog',
      searchPlaceholder: 'Search by product name, weight, or packaging...',
      allFilter: 'All Products',
      view3D: 'View Product',
      b2bOrder: 'Wholesale & Export',
    },
    recipes: {
      eyebrow: 'SOMAYEH CULINARY JOURNAL',
      title: 'Iconic Dishes, Elevated Authentically.',
      subtitle: 'Chef-crafted Persian classics elevated with Somayeh Kashk, Pomegranate Paste, and pantry staples.',
      viewRecipe: 'Open Recipe & Pantry',
      ingredientsTitle: 'Pantry Ingredients',
      stepsTitle: 'Chef Preparation Steps',
      productsTitle: 'Somayeh Products Featured',
    },
    heritage: {
      eyebrow: 'FOUR DECADES OF QUALITY & GLOBAL EXPORT',
      title: 'Leading Iranian Food Craft Since 1980.',
      subtitle:
        'Operating across a 10,000 m² facility in Safadasht Industrial Estate, Somayeh unites heritage agricultural sourcing with modern European export discipline.',
      missionTitle: 'Mission',
      missionBody:
        'Deliver natural, clean-label dairy and condiment staples rooted in authentic Iranian flavor with industrial safety.',
      visionTitle: 'Vision',
      visionBody:
        'Pioneer functional traditional snacks like Kashkam while expanding Iranian culinary heritage across international shelves.',
      valuesTitle: 'Values',
      valuesBody:
        'Ingredient honesty, continuous quality consistency, consumer care, and verified compliance with ISO & HACCP standards.',
      certsLabel: 'Internationally Certified by DAS United Kingdom',
      marketsTitle: 'Somayeh Export Destinations Worldwide',
      b2bBannerTitle: 'Wholesale & International Export Partners',
      b2bBannerBody: 'Request dealer price sheets, container quotes, and export documentation directly from Somayeh Sales.',
    },
    contact: {
      eyebrow: 'DIRECT CONTACT & B2B DESK',
      title: 'Always Here to Assist.',
      subtitle:
        'Connect directly with our Tehran Headquarters, Safadasht Manufacturing Plant, National Sales Desk, or Customer Voice team.',
      hqTitle: 'Tehran Headquarters',
      hqAddr: 'No. 215, Mokhberi St. (35m Golestan), Central Jannat Abad Blvd, Tehran, Iran',
      factoryTitle: 'Safadasht Manufacturing Plant',
      factoryAddr: 'No. 212, Corner of 2nd West St., Ordibehesht Blvd, Safadasht Industrial Estate, Malard',
      salesTitle: 'Sales & Distributors',
      supportTitle: 'Customer Voice & Retail',
    },
    footer: {
      copy: '© 1980–2026 Somayeh Food Products Co. — All rights reserved.',
      note: 'Pure Flavors of Our Land • Safadasht Plant • ISO & HACCP Certified',
    },
    modal: {
      notesTitle: 'Product Profile',
      pairingTitle: 'Chef Pairing Ritual',
      variantsTitle: 'Other Weights & Packaging in This Line',
      close: 'Close',
    },
  },
  ar: {
    brandName: 'سمية',
    brandFull: 'شركة سمية للصناعات الغذائية',
    nav: {
      home: 'الرئيسية',
      story: 'كشك سمية',
      kashkam: 'كشكام',
      products: 'المنتجات',
      recipes: 'المطبخ',
      wiki: 'معلومات غذائية',
      gallery: 'المعرض والأخبار',
      about: 'من نحن',
      careers: 'الوظائف',
      export: 'التصدير والإرث',
      contact: 'تواصل معنا',
      shop: 'الشراء الإلكتروني',
    },
    hero: {
      eyebrow: 'تأسست 1980 • أصالة المذاق الإيراني',
      headline1: 'نكهات أرضنا النقية،',
      headline2: 'على مائدة العائلة اليوم.',
      subtitle:
        'منذ أكثر من أربعة عقود، تقدم شركة سمية أول كشك سائل مبستر، ورقائق كشكام الغنية بالبروتين، وعصير الليمون الطبيعي ودبس الرمان الياقوتي بأعلى معايير الجودة والسلامة.',
      ctaExplore: 'تصفح المنتجات',
      ctaKashkam: 'اكتشف كشكام',
      statYears: '45+ عاماً من العراقة',
      statProducts: 'منتجاً غذائياً أصيلاً',
      statCert: 'شهادات DAS البريطانية',
      dockHint: 'منتجات سمية الرائدة',
    },
    kashk: {
      eyebrow: 'المنتج الرائد • منذ عام 1980',
      title: 'أول كشك سائل مبستر؛ قوام كريمي غني وأصيل.',
      subtitle:
        'من خلال توحيد المعايير الصحية لأشهر مكونات المطبخ التقليدي، تقدم سمية مذاق الكشك الأصيل بقوام مخملي وخالٍ تماماً من المواد الحافظة.',
      cards: [
        {
          step: '01',
          title: 'قوام مخملي طبيعي بدون مواد حافظة',
          body: 'نحقق القوام الكريمي الغني لكشك سمية عبر البسترة الحرارية الدقيقة والترشيح الحديث مع الحفاظ على الطعم الأصيل.',
        },
        {
          step: '02',
          title: 'تنوع في العبوات لكل مطبخ',
          body: 'عبوات زجاجية 470 جم و650 جم، كشك منكّه بالنعناع والثوم، عبوة سهلة العصر 450 جم، وعبوة المائدة 460 جم.',
        },
        {
          step: '03',
          title: 'خيار الطهاة والتصدير العالمي',
          body: 'حاضر على موائد العائلات في إيران والخليج العربي وألمانيا والسويد وأمريكا وكندا بشهادات ISO 22000 وHACCP.',
        },
      ],
      variantsTitle: 'الأحجام والعبوات المتوفرة لكشك سمية',
    },
    lime: {
      eyebrow: 'بداية حكاية سمية • منذ 1980',
      title: 'عصير الليمون الطبيعي؛ انتعاش الليمون الطازج في كل قطرة.',
      subtitle:
        'أول منتج أسس مكانة سمية عام 1980؛ عصير ليمون صافي وعطري مثالي لتتبيل المشاوي بالزعفران والسلطات والأطباق التقليدية.',
      cards: [
        {
          step: '01',
          title: 'بصمتنا الأولى منذ عام 1980',
          body: 'انطلقت مسيرة سمية قبل أكثر من أربعة عقود بعصر وتعبئة الليمون الطبيعي وفق أدق معايير النقاء.',
          tag: 'زجاج 500 جم',
        },
        {
          step: '02',
          title: 'قوارير زجاجية تحفظ النكهة العطرية',
          body: 'متوفر في قوارير زجاجية فاخرة سعة 260 جم و500 جم تحمي الزيوت العطرية الطبيعية للّيمون.',
          tag: '260 جم للمائدة',
        },
        {
          step: '03',
          title: 'من الأكياس الفردية حتى عبوات المطاعم',
          body: 'تشكيلة متكاملة من الأكياس الفردية 10 جم إلى العبوات العائلية 910 جم و1.5 لتر وجالون 4 لتر للمطاعم.',
          tag: 'حتى 4 لتر',
        },
      ],
      variantsTitle: 'جميع عبوات عصير الليمون الطبيعي',
      pairingLabel: 'توصية الشيف',
      pairingText:
        'مثالي لتتبيل كباب الدجاج بالزعفران، وسلطة الشيرازي، والأسماك المشوية، والمشروبات الصيفية المنعشة.',
    },
    kashkam: {
      eyebrow: 'ابتكار الوجبات الخفيفة الصحية',
      title: 'كشكام؛ مقرمش، طبيعي وغني بالبروتين.',
      subtitle:
        'أول رقائق كشك مجفف مقرمشة؛ بديل ذكي ومغذي للمقرمشات المقلية بدون قطرة زيت قلي، مثالي للرياضيين والمدارس.',
      metrics: [
        {
          value: '15×',
          label: 'بروتين أكثر من الحليب',
          sub: 'وجبة مغذية للرياضيين والطلبة',
          tone: 'red',
        },
        {
          value: '4×',
          label: 'كالسيوم أكثر من الحليب',
          sub: 'غني بالكالسيوم الطبيعي للنمو',
          tone: 'dark',
        },
        {
          value: '0%',
          label: 'زيوت قلي مضافة',
          sub: 'مخبوز ومقرمش بملح البحر والأعشاب',
          tone: 'warm',
        },
      ],
      flavorsLabel: 'اكتشف جميع نكهات وعبوات كشكام الست',
    },
    gallery: {
      eyebrow: 'مجموعة النكهات المتكاملة',
      title: 'من بساتين الليمون والرمان إلى موائد الضيافة.',
      subtitle:
        'التوابل الطبيعية، المقطرات العشبية، دبس الرمان والأطعمة الجاهزة من سمية بأجود المحاصيل الإيرانية.',
      catalogHeading: 'الدليل الكامل لمنتجات سمية',
      searchPlaceholder: 'ابحث باسم المنتج أو الوزن أو العبوة...',
      allFilter: 'جميع المنتجات',
      view3D: 'عرض المنتج',
      b2bOrder: 'طلبات الجملة والتصدير',
    },
    recipes: {
      eyebrow: 'مطبخ سمية',
      title: 'وصفات أصيلة بلمسة منتجات سمية.',
      subtitle: 'أطباق شهية من إعداد الشيف باستخدام كشك سمية ودبس الرمان والبهارات الطبيعية.',
      viewRecipe: 'عرض الوصفة',
      ingredientsTitle: 'المكونات المقترحة',
      stepsTitle: 'خطوات التحضير',
      productsTitle: 'منتجات سمية في هذه الوصفة',
    },
    heritage: {
      eyebrow: 'أربعة عقود من الجودة والتصدير العالمي',
      title: 'ريادة صناعة الغذاء منذ عام 1980.',
      subtitle:
        'يمتد مصنع سمية على مساحة 10,000 متر مربع في مدينة صفادشت الصناعية، مصدّراً النكهات الأصيلة إلى الخليج العربي وأوروبا وأمريكا الشمالية.',
      missionTitle: 'الرسالة',
      missionBody:
        'تقديم منتجات غذائية وألبان طبيعية وآمنة ترتكز على التكنولوجيا الحديثة والحفاظ على الطعم الأصيل.',
      visionTitle: 'الرؤية',
      visionBody:
        'الريادة في ابتكار الوجبات الصحية (كشكام) وتعزيز الحضور العالمي في الأسواق الدولية.',
      valuesTitle: 'القيم',
      valuesBody:
        'الأمانة في المكونات، استمرارية الجودة، رعاية المستهلك والالتزام بمعايير ISO وHACCP.',
      certsLabel: 'معتمد دولياً من مؤسسة DAS البريطانية',
      marketsTitle: 'أسواق التصدير العالمية النشطة',
      b2bBannerTitle: 'التوريد التجاري وشركاء التصدير',
      b2bBannerBody: 'تواصل مع قسم المبيعات والتصدير للحصول على قوائم الأسعار وعروض الحاويات التصديرية.',
    },
    contact: {
      eyebrow: 'التواصل المباشر والوكلاء',
      title: 'دائماً في خدمتكم.',
      subtitle:
        'تواصل مباشرة مع المقر الرئيسي في طهران، مصنع صفادشت، قسم المبيعات أو خدمة العملاء.',
      hqTitle: 'المقر الرئيسي — طهران',
      hqAddr: 'طهران، شارع جنت آباد المركزي، شارع مخبري، مبنى 215',
      factoryTitle: 'مصنع صفادشت الصناعي',
      factoryAddr: 'ملارد، مدينة صفادشت الصناعية، شارع أرديبهشت، مبنى 212',
      salesTitle: 'المبيعات والوكلاء',
      supportTitle: 'صوت العميل والتسوق',
    },
    footer: {
      copy: '© 1980–2026 شركة سمية للصناعات الغذائية — جميع الحقوق محفوظة.',
      note: 'نكهات أرضنا النقية • مصنع صفادشت • شهادات الجودة العالمية ISO وHACCP',
    },
    modal: {
      notesTitle: 'نبذة عن المنتج',
      pairingTitle: 'أفكار التقديم',
      variantsTitle: 'الأحجام والعبوات الأخرى في هذه المجموعة',
      close: 'إغلاق',
    },
  },
  ru: {
    brandName: 'SOMAYEH',
    brandFull: 'Пищевая компания Somayeh Co.',
    nav: {
      home: 'Главная',
      story: 'Кашк Somayeh',
      kashkam: 'Кашкам',
      products: 'Каталог',
      recipes: 'Рецепты',
      wiki: 'База знаний',
      gallery: 'Новости',
      about: 'О нас',
      careers: 'Вакансии',
      export: 'Экспорт',
      contact: 'Контакты',
      shop: 'Интернет-магазин',
    },
    hero: {
      eyebrow: 'ОСН. В 1980 • АУТЕНТИЧНЫЙ ВКУС',
      headline1: 'Чистые вкусы нашей земли',
      headline2: 'на вашем семейном столе.',
      subtitle:
        'Более четырёх десятилетий Somayeh производит первый пастеризованный жидкий кашк, хрустящие белковые чипсы кашкам, натуральный сок лайма и рубиновый гранатовый соус по мировым стандартам качества.',
      ctaExplore: 'Смотреть каталог',
      ctaKashkam: 'Узнать о Кашкам',
      statYears: '45+ лет опыта',
      statProducts: 'натуральных позиций',
      statCert: 'Сертификация DAS UK',
      dockHint: 'Флагманская линейка Somayeh',
    },
    kashk: {
      eyebrow: 'ФЛАГМАН SOMAYEH • С 1980 ГОДА',
      title: 'Первый пастеризованный жидкий кашк.',
      subtitle:
        'Объединив вековую кулинарную традицию с современной пастеризацией, Somayeh создаёт густой бархатистый кашк без искусственных консервантов.',
      cards: [
        {
          step: '01',
          title: 'Густая кремовая текстура без консервантов',
          body: 'Тщательная термическая пастеризация и современная фильтрация сохраняют насыщенный натуральный вкус.',
        },
        {
          step: '02',
          title: 'Форматы для любой кухни',
          body: 'Стеклянные банки 470 г и 650 г, кашк с мятой и чесноком, удобный дой-пак 450 г и стакан 460 г.',
        },
        {
          step: '03',
          title: 'Выбор шеф-поваров в 7 странах',
          body: 'Поставляется в Германию, Швецию, США, Канаду, ОАЭ, Кувейт и Ирак с сертификатами ISO 22000 и HACCP.',
        },
      ],
      variantsTitle: 'Форматы и объёмы жидкого кашка Somayeh',
    },
    lime: {
      eyebrow: 'ИСТОРИЯ С 1980 ГОДА',
      title: 'Натуральный сок лайма; свежесть в каждой капле.',
      subtitle:
        'Первый продукт компании, покоривший кухни с 1980 года — кристально чистый ароматный сок для маринадов, салатов и горячих блюд.',
      cards: [
        {
          step: '01',
          title: 'Основополагающий продукт с 1980 года',
          body: 'Компания Somayeh начала путь более сорока лет назад с натурального отжима и стандартизации сока лайма.',
          tag: 'Стекло 500 г',
        },
        {
          step: '02',
          title: 'Защитное стекло для сохранения аромата',
          body: 'Стеклянные бутылки 260 г и 500 г надёжно сохраняют натуральные эфирные масла цитруса.',
          tag: '260 г настольный',
        },
        {
          step: '03',
          title: 'От порционных саше до канистр для HoReCa',
          body: 'Шесть форматов: саше 10 г, семейные бутылки 910 г и 1500 г и профессиональные канистры 4000 мл.',
          tag: 'До 4000 мл',
        },
      ],
      variantsTitle: 'Все 6 форматов сока лайма Somayeh',
      pairingLabel: 'Совет шеф-повара',
      pairingText:
        'Незаменим для шафранового маринада, свежего салата Ширази, запечённой рыбы и летних лимонадов.',
    },
    kashkam: {
      eyebrow: 'СОВРЕМЕННЫЙ ЗДОРОВЫЙ ПЕРЕКУС',
      title: 'Кашкам: хрустящий, натуральный и богатый белком.',
      subtitle:
        'Первые в Иране тонкие хрустящие чипсы из сушёного кашка — максимум пользы и вкуса без единой капли масла для жарки.',
      metrics: [
        {
          value: '15×',
          label: 'Больше белка, чем в молоке',
          sub: 'Идеально для спорта и активного дня',
          tone: 'red',
        },
        {
          value: '4×',
          label: 'Больше кальция, чем в молоке',
          sub: 'Натуральные молочные минералы',
          tone: 'dark',
        },
        {
          value: '0%',
          label: 'Масла для жарки',
          sub: 'Хрустящая сушка со специями',
          tone: 'warm',
        },
      ],
      flavorsLabel: 'Все 6 вкусов и упаковок Кашкам',
    },
    gallery: {
      eyebrow: 'ПОЛНАЯ КОЛЛЕКЦИЯ ВКУСОВ',
      title: 'От цитрусовых садов к праздничному столу.',
      subtitle:
        'Натуральный сок лайма и вержуса, гранатовая паста, травяные дистилляты и готовые блюда по традиционным рецептам.',
      catalogHeading: 'Полный каталог продукции Somayeh',
      searchPlaceholder: 'Поиск по названию, весу или упаковке...',
      allFilter: 'Все товары',
      view3D: 'Подробнее',
      b2bOrder: 'Опт и экспорт',
    },
    recipes: {
      eyebrow: 'КУЛИНАРНЫЙ ЖУРНАЛ SOMAYEH',
      title: 'Классические блюда с соусами Somayeh.',
      subtitle: 'Вдохновляющие рецепты от шеф-повара с жидким кашком, гранатовой пастой и соком лайма.',
      viewRecipe: 'Открыть рецепт',
      ingredientsTitle: 'Ингредиенты',
      stepsTitle: 'Этапы приготовления',
      productsTitle: 'Продукты Somayeh в рецепте',
    },
    heritage: {
      eyebrow: 'БОЛЕЕ 40 ЛЕТ КАЧЕСТВА И ЭКСПОРТА',
      title: 'Ведущее пищевое производство с 1980 года.',
      subtitle:
        'Завод Somayeh площадью 10 000 м² в промышленной зоне Сафадашт поставляет сертифицированную продукцию на рынки Европы, Северной Америки и Ближнего Востока.',
      missionTitle: 'Миссия',
      missionBody:
        'Создавать натуральные и безопасные продукты питания, сохраняя подлинный вкус с помощью передовых технологий.',
      visionTitle: 'Видение',
      visionBody:
        'Лидерство в полезных снэках (Кашкам) и расширение международного присутствия бренда.',
      valuesTitle: 'Ценности',
      valuesBody:
        'Честный состав, стабильное качество, забота о потребителе и соответствие ISO и HACCP.',
      certsLabel: 'Международные сертификаты DAS (Великобритания)',
      marketsTitle: 'Активные экспортные рынки Somayeh',
      b2bBannerTitle: 'Оптовые поставки и экспорт B2B',
      b2bBannerBody: 'Свяжитесь с отделом продаж Somayeh для получения прайс-листов и условий экспорта.',
    },
    contact: {
      eyebrow: 'ПРЯМЫЕ КОНТАКТЫ И B2B',
      title: 'Мы всегда на связи.',
      subtitle:
        'Свяжитесь напрямую с главным офисом в Тегеране, заводом в Сафадаште, отделом продаж или службой качества.',
      hqTitle: 'Главный офис в Тегеране',
      hqAddr: 'Тегеран, бул. Джаннат-Абад Меркези, ул. Мохбери, д. 215',
      factoryTitle: 'Завод в Сафадаште',
      factoryAddr: 'Малард, промзона Сафадашт, бул. Ордибехешт, д. 212',
      salesTitle: 'Отдел продаж и дистрибуции',
      supportTitle: 'Поддержка клиентов',
    },
    footer: {
      copy: '© 1980–2026 Somayeh Food Products Co. — Все права защищены.',
      note: 'Чистые вкусы нашей земли • Завод Сафадашт • Сертификация ISO и HACCP',
    },
    modal: {
      notesTitle: 'Описание продукта',
      pairingTitle: 'Рекомендации по подаче',
      variantsTitle: 'Другие объёмы и упаковки линейки',
      close: 'Закрыть',
    },
  },
  de: {
    brandName: 'SOMAYEH',
    brandFull: 'Somayeh Food Products Co.',
    nav: {
      home: 'Startseite',
      story: 'Kashk-Welt',
      kashkam: 'Kashkam',
      products: 'Produkte',
      recipes: 'Rezepte',
      wiki: 'Wissenswertes',
      gallery: 'Aktuelles',
      about: 'Über uns',
      careers: 'Karriere',
      export: 'Export',
      contact: 'Kontakt',
      shop: 'Online-Shop',
    },
    hero: {
      eyebrow: 'SEIT 1980 • AUTHENTISCHE FEINKOST',
      headline1: 'Reine Aromen unserer Heimat,',
      headline2: 'für den modernen Familientisch.',
      subtitle:
        'Seit über vier Jahrzehnten bringt Somayeh pasteurisierten Flüssig-Kashk, proteinreiche Kashkam-Snacks, frischen Limettensaft und rubinrotes Granatapfelmark nach internationalen Qualitätsstandards auf den Tisch.',
      ctaExplore: 'Sortiment entdecken',
      ctaKashkam: 'Kashkam erleben',
      statYears: '45+ Jahre Tradition',
      statProducts: 'Originalprodukte',
      statCert: 'DAS UK Zertifiziert',
      dockHint: 'Ausgewählte Spitzenprodukte',
    },
    kashk: {
      eyebrow: 'SOMAYEH-FLAGGSCHIFF • SEIT 1980',
      title: 'Pasteurisierter Flüssig-Kashk; samtig, rein und traditionell.',
      subtitle:
        'Durch präzise Pasteurisierung verbindet Somayeh authentische persische Kochtradition mit höchster Lebensmittelsicherheit — ganz ohne Konservierungsstoffe.',
      cards: [
        {
          step: '01',
          title: 'Samtig-cremige Textur ohne Konservierungsstoffe',
          body: 'Moderne Filtration und schonende Erhitzung bewahren das volle, natürliche Milcharoma.',
        },
        {
          step: '02',
          title: 'Passende Verpackung für jede Küche',
          body: 'Erhältlich im 470g- und 650g-Glas, verfeinert mit Minze & Knoblauch, im 450g-Spender oder 460g-Becher.',
        },
        {
          step: '03',
          title: 'Von Köchen geschätzt — in 7 Ländern exportiert',
          body: 'Zertifiziert nach ISO 9001, ISO 22000 und HACCP durch DAS UK für Haushalte in Deutschland, Europa, Nordamerika und der Golfregion.',
        },
      ],
      variantsTitle: 'Alle Größen des flüssigen Kashk',
    },
    lime: {
      eyebrow: 'UNSERE GRÜNDUNGSSIGNATUR • SEIT 1980',
      title: 'Natürlicher Limettensaft; frisches Zitrusaroma in jedem Tropfen.',
      subtitle:
        'Das erste Produkt, mit dem Somayeh 1980 begann — klarer, aromatischer Limettensaft für Safran-Grillgerichte, Salate und feine Schmorgerichte.',
      cards: [
        {
          step: '01',
          title: 'Unsere Ursprungsmarke seit 1980',
          body: 'Über vier Jahrzehnte Erfahrung in schonender Pressung und Aromaschutz für naturreinen Limettensaft.',
          tag: '500g Glas',
        },
        {
          step: '02',
          title: 'Aromaschützende Glasflaschen',
          body: '260g- und 500g-Glasflaschen bewahren die feinen ätherischen Zitrusöle bis zum letzten Tropfen.',
          tag: '260g Tischformat',
        },
        {
          step: '03',
          title: 'Vom 10g-Sachet bis zum 4-Liter-Gastrokanister',
          body: 'Sechs flexible Größen für Reise, Familienküche und professionelle Gastronomie.',
          tag: 'Bis 4000 ml',
        },
      ],
      variantsTitle: 'Alle 6 Limettensaft-Verpackungen',
      pairingLabel: 'Küchenempfehlung',
      pairingText:
        'Ideal für Safran-Geflügelmarinaden, Shirazi-Salat, gegrillten Fisch und erfrischende Sommergetränke.',
    },
    kashkam: {
      eyebrow: 'MODERNE PROTEIN-SNACKS',
      title: 'Kashkam: Knusprig, natürlich und proteinreich.',
      subtitle:
        'Hauchdünn gebackene Kashk-Chips mit intensivem Aroma — ohne Frittierfett, reich an Eiweiß und Kalzium für Sport, Schule und Alltag.',
      metrics: [
        {
          value: '15×',
          label: 'Mehr Protein als Milch',
          sub: 'Ideal für Sport und aktive Pausen',
          tone: 'red',
        },
        {
          value: '4×',
          label: 'Mehr Kalzium als Milch',
          sub: 'Natürliche Mineralstoffe aus Milch',
          tone: 'dark',
        },
        {
          value: '0%',
          label: 'Frittieröl zugesetzt',
          sub: 'Knusprig getrocknet mit Meersalz & Kräutern',
          tone: 'warm',
        },
      ],
      flavorsLabel: 'Alle 6 Kashkam-Sorten und Packungen',
    },
    gallery: {
      eyebrow: 'DAS GESAMTE FEINKOST-SORTIMENT',
      title: 'Von Zitrusgärten bis auf den Abendtisch.',
      subtitle:
        'Entdecken Sie naturreinen Limetten- und Verjussaft, Granatapfelmark, Kräuterdestillate, Essige und tafelfertige Spezialitäten.',
      catalogHeading: 'Vollständiger Somayeh-Produktkatalog',
      searchPlaceholder: 'Nach Produktname, Gewicht oder Verpackung suchen...',
      allFilter: 'Alle Produkte',
      view3D: 'Details ansehen',
      b2bOrder: 'Großhandel & Export',
    },
    recipes: {
      eyebrow: 'SOMAYEH KOCHJOURNAL',
      title: 'Authentische Gerichte mit Somayeh verfeinert.',
      subtitle: 'Ausgewählte Rezeptideen mit pasteurisiertem Kashk, Granatapfelmark und Kräuterdestillaten.',
      viewRecipe: 'Rezept öffnen',
      ingredientsTitle: 'Zutaten',
      stepsTitle: 'Zubereitungsschritte',
      productsTitle: 'Verwendete Somayeh-Produkte',
    },
    heritage: {
      eyebrow: 'ÜBER 40 JAHRE QUALITÄT & EXPORT',
      title: 'Lebensmittelhandwerk seit 1980.',
      subtitle:
        'Auf 10.000 m² Fläche im Industriepark Safadasht fertigt Somayeh zertifizierte Spezialitäten für Europa, Nordamerika und den Nahen Osten.',
      missionTitle: 'Mission',
      missionBody:
        'Natürliche, sichere Lebensmittel voller Heimatgeschmack dank moderner Verarbeitungstechnologie.',
      visionTitle: 'Vision',
      visionBody:
        'Vorreiter bei gesunden Traditions-Snacks (Kashkam) und starker Ausbau internationaler Exportmärkte.',
      valuesTitle: 'Werte',
      valuesBody:
        'Ehrliche Rohstoffe, gleichbleibende Qualität, Kundenfokus und gelebte ISO- & HACCP-Standards.',
      certsLabel: 'International zertifiziert durch DAS United Kingdom',
      marketsTitle: 'Aktive Exportziele weltweit',
      b2bBannerTitle: 'B2B-Großhandel & Exportpartnerschaft',
      b2bBannerBody: 'Fordern Sie Händlerpreislisten und Exportkonditionen direkt bei unserem Vertriebsteam an.',
    },
    contact: {
      eyebrow: 'DIREKTKONTAKT & B2B-DESK',
      title: 'Immer für Sie erreichbar.',
      subtitle:
        'Kontaktieren Sie unsere Zentrale in Teheran, das Werk Safadasht, den Vertrieb oder den Kundenservice.',
      hqTitle: 'Hauptsitz Teheran',
      hqAddr: 'Nr. 215, Mokhberi Str., Zentraler Jannat Abad Blvd, Teheran',
      factoryTitle: 'Produktionswerk Safadasht',
      factoryAddr: 'Nr. 212, Ordibehesht Blvd, Industriepark Safadasht, Malard',
      salesTitle: 'Vertrieb & Handelspartner',
      supportTitle: 'Kundenservice & Handel',
    },
    footer: {
      copy: '© 1980–2026 Somayeh Food Products Co. — Alle Rechte vorbehalten.',
      note: 'Reine Aromen unserer Heimat • Werk Safadasht • ISO & HACCP zertifiziert',
    },
    modal: {
      notesTitle: 'Produktprofil',
      pairingTitle: 'Servierempfehlung',
      variantsTitle: 'Weitere Größen dieser Produktlinie',
      close: 'Schließen',
    },
  },
} as const;

export const BENTO_RECIPES: BentoRecipe[] = [
  {
    id: 'ash-reshteh',
    tagFa: 'آش سنتی • کشک ۴۷۰ گرمی + رشته آش',
    tagEn: 'HERITAGE SOUP • KASHK 470G + RESHTE',
    titleFa: 'آش رشته مجلسی با کشک مخملی سمیه',
    titleEn: 'Classic Persian Ash Reshteh with Velvety Kashk',
    descFa: 'ترکیب سبزی معطر، حبوبات لعاب‌دار، رشته آش سمیه و تزیین فراوان با کشک سنتی پاستوریزه.',
    descEn: 'Slow-simmered herbs, heirloom legumes, firm Somayeh Reshte noodles, and generous ribbons of pasteurized Kashk.',
    image: './assets/culinary/ash_reshteh.webp',
    prepTimeFa: '۹۰ دقیقه',
    prepTimeEn: '90 Min',
    servingsFa: '۶ نفر',
    servingsEn: '6 Servings',
    ingredientsFa: [
      'کشک سنتی شیشه‌ای سمیه ۴۷۰ گرمی (۱ شیشه کامل)',
      'رشته آش سمیه (۲۵۰ گرم)',
      'سبزی آش تازه (تره، جعفری، گشنیز، اسفناج)',
      'نخود، لوبیا چیتی و عدس پخته‌شده',
      'پیازداغ طلایی، سیرداغ و نعناداغ با روغن حیوانی سمیه',
    ],
    ingredientsEn: [
      'Somayeh Traditional Glass Jar Kashk 470g (1 full jar)',
      'Somayeh Reshte Aush Noodles (250g)',
      'Fresh mixed herbs (chives, parsley, cilantro, spinach)',
      'Simmered chickpeas, pinto beans & lentils',
      'Crispy caramelized onion, garlic & dried mint infused in Somayeh Animal Oil',
    ],
    stepsFa: [
      'حبوبات پخته‌شده را همراه آب قلم یا آب جوش و سبزی تازه با حرارت ملایم بپزید تا عطر سبزی باز شود.',
      'رشته آش سمیه را به آرامی اضافه کرده و هم بزنید تا لعاب طبیعی و قوام مخملی شکل بگیرد.',
      'نصف کشک سمیه را با کمی آب آش رقیق کرده و در ۱۵ دقیقه پایانی به قابلمه اضافه کنید.',
      'در کاسه سرو، با کشک خالص، نعناداغ، سیرداغ و پیازداغ طلایی تزیین و سرو نمایید.',
    ],
    stepsEn: [
      'Simmer pre-cooked legumes with fresh chopped soup herbs over medium heat until fragrant.',
      'Fold in Somayeh Reshte noodles gently so they soften while holding crisp noodle structure.',
      'Whisk half the jar of Somayeh Kashk with warm broth and stir into the pot during the final 15 minutes.',
      'Ladle into warmed bowls and ribbon generously with undiluted Kashk, crispy mint, garlic, and golden onions.',
    ],
    linkedProductIds: ['kashk-glass-470', 'reshte-aush', 'animal-oil'],
  },
  {
    id: 'kashk-bademjan',
    tagFa: 'پیش‌غذای اصیل • کشک طعم‌دار نعنا و سیر',
    tagEn: 'SIGNATURE DIP • FLAVORED KASHK 230G',
    titleFa: 'کشک بادمجان کرمی با نعنا و گردو',
    titleEn: 'Velvety Kashk-e Bademjan & Walnut Tapenade',
    descFa: 'بادمجان کبابی و طلایی ممزوج با کشک طعم‌دار نعنا و سیر سمیه برای سرو سریع و مجلسی.',
    descEn: 'Char-roasted eggplant folded directly into Somayeh’s mint & garlic flavored pasteurized Kashk.',
    image: './assets/culinary/kashk_bademjan.webp',
    prepTimeFa: '۳۵ دقیقه',
    prepTimeEn: '35 Min',
    servingsFa: '۴ نفر',
    servingsEn: '4 Servings',
    ingredientsFa: [
      'کشک طعم‌دار (نعنا و سیر) سمیه ۲۳۰ گرمی (یا کنسرو خوراک بادمجان سمیه)',
      'بادمجان قلمی سرخ یا کبابی شده (۴ عدد)',
      'گردوی خردشده ایرانی و زردچوبه',
      'نان سنگک تازه برای سرو گرم',
    ],
    ingredientsEn: [
      'Somayeh Flavored Kashk (Mint & Garlic) 230g (or Somayeh Canned Eggplant)',
      'Golden seared or roasted slender eggplants (4 pcs)',
      'Toasted crushed Persian walnuts & turmeric',
      'Warm flatbread for sharing',
    ],
    stepsFa: [
      'بادمجان‌ها را پس از گرفتن تلخی با حرارت یکنواخت طلایی یا کبابی و سپس ساطوری کنید.',
      'بادمجان گرم را با کشک طعم‌دار نعنا و سیر سمیه و نیمی از گردوها روی شعله ملایم مخلوط کنید تا یکدست شود.',
      'در ظرف سرو بکشید و با رگه‌هایی از کشک سفید، نعناداغ و مغز گردو تزیین نمایید.',
    ],
    stepsEn: [
      'Roast or sear salted eggplants until silky and mash coarsely with warm garlic oil.',
      'Fold in Somayeh Mint & Garlic Kashk over low heat until luxuriously blended.',
      'Transfer to a shallow platter and garnish with crushed walnuts and extra ribbons of velvety Kashk.',
    ],
    linkedProductIds: ['kashk-flavored-230', 'kashk-asan-450', 'canned-eggplant'],
  },
  {
    id: 'fesenjan',
    tagFa: 'خورش سلطنتی • رب انار ۳۵۰ گرمی',
    tagEn: 'ROYAL STEW • POMEGRANATE PASTE 350G',
    titleFa: 'خورش فسنجان یاقوتی با رب انار سمیه',
    titleEn: 'Ruby Walnut Fesenjan Stew',
    descFa: 'عطر گردوی بو داده و جاافتاده در آغوش رب انار ملس و یاقوتی سمیه با تعادل بی‌نظیر.',
    descEn: 'Rich toasted walnut reduction balanced cleanly with Somayeh’s glossy 350g Pomegranate Paste.',
    image: './assets/culinary/fesenjan_pomegranate.webp',
    prepTimeFa: '۱۲۰ دقیقه',
    prepTimeEn: '120 Min',
    servingsFa: '۵ نفر',
    servingsEn: '5 Servings',
    ingredientsFa: [
      'رب انار سمیه ۳۵۰ گرمی (۳ تا ۴ قاشق غذاخوری سرپر)',
      'مغز گردوی دو بار چرخ‌شده مرغوب (۳۵۰ گرم)',
      'فیله مرغ یا گوشت قل‌قلی سرخ‌شده',
      'پیاز رنده‌شده و مقدار کمی زعفران دم‌کرده',
    ],
    ingredientsEn: [
      'Somayeh Pomegranate Paste 350g (3–4 generous tbsp)',
      'Finely ground Persian walnuts (350g)',
      'Seared chicken breast or tender meatballs',
      'Finely grated golden onion & brewed saffron',
    ],
    stepsFa: [
      'گردوی چرخ‌شده را ۵ دقیقه تفت ملایم دهید، آب سرد اضافه کنید و بگذارید با حرارت بسیار ملایم به روغن بیفتد.',
      'مرغ تفت‌داده شده را همراه رب انار سمیه اضافه کرده و تا غلیظ‌شدن کامل خورش اجازه پخت بدهید.',
      'در کنار برنج زعفرانی دودی و دانه‌های یاقوتی انار تازه سرو کنید.',
    ],
    stepsEn: [
      'Dry-toast ground walnuts gently for 5 minutes, add cold water, and simmer slowly so natural walnut oil surfaces.',
      'Add seared protein and Somayeh Pomegranate Paste, simmering gently until dark glossy ruby.',
      'Serve alongside fragrant saffron rice and ruby pomegranate arils.',
    ],
    linkedProductIds: ['pomegranate-paste-350', 'pomegranate-sauce', 'animal-oil'],
  },
];
