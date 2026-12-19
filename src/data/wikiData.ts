export type WikiCategory = 'all' | 'kashk-kashkam' | 'health' | 'condiments';

export interface WikiArticle {
  id: string;
  category: Exclude<WikiCategory, 'all'>;
  titleFa: string;
  titleEn: string;
  summaryFa: string;
  summaryEn: string;
  readTimeFa: string;
  readTimeEn: string;
  bodyFa: string[];
  bodyEn: string[];
  keyTakeawaysFa: string[];
  keyTakeawaysEn: string[];
  image: string;
  linkedProductIds: string[];
  sourceUrl: string;
  featured?: boolean;
}

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    id: 'wiki-boil-kashk',
    category: 'kashk-kashkam',
    titleFa: 'آیا کشک سمیه نیاز به جوشاندن دارد؟',
    titleEn: 'Does Somayeh Liquid Kashk Require Pre-Boiling?',
    summaryFa:
      'چرا کشک مایع پاستوریزه سمیه به‌دلیل pH اسیدی زیر ۴/۵ و بسته‌بندی بهداشتی صنعتی بدون نیاز به جوشاندن آماده مصرف است.',
    summaryEn:
      'Understanding why Somayeh’s acidified pasteurized liquid Kashk (pH < 4.5) and hermetic glass bottling eliminate safety risks without pre-boiling.',
    readTimeFa: '۳ دقیقه مطالعه',
    readTimeEn: '3 min read',
    bodyFa: [
      'در کشک‌های سنتی و غیرصنعتی به‌دلیل نبود نظارت دقیق بر اسیدیته و شرایط نگهداری، احتمال رشد باکتری خطرناک کلستریدیوم بوتولینوم وجود دارد و به همین علت جوشاندن پیش از مصرف توصیه می‌شود.',
      'در مقابل، کشک مورد استفاده در شرکت فرآورده‌های غذایی سمیه از نوع کشک خالص بوده و با کنترل آزمایشگاهی دقیق از pH کمتر از ۴/۵ برخوردار است.',
      'با توجه به قرار گرفتن این محصول در گروه فرآورده‌های اسیدی و انجام پاستوریزاسیون کامل در خطوط مدرن کارخانه، امکان رشد باکتری کلستریدیوم بوتولینوم وجود ندارد.',
      'بنابراین با توجه به فرآیند تولید استاندارد و بسته‌بندی وکیوم بهداشتی کشک سمیه، این محصول نیازی به جوشاندن پیش از مصرف ندارد و به‌صورت مستقیم قابل استفاده روی آش و کشک بادمجان است.',
    ],
    bodyEn: [
      'Traditional unstandardized Kashk manufactured without pH control requires vigorous boiling prior to serving to prevent Clostridium botulinum spore activation.',
      'By contrast, liquid Kashk produced by Somayeh Food Products Co. undergoes strict laboratory acidity verification maintaining a natural pH below 4.5.',
      'Combined with industrial thermal pasteurization and hermetic vacuum glass sealing, this acidic profile prevents pathogenic spore growth throughout its refrigerated shelf life.',
      'Consequently, Somayeh pasteurized Kashk does not require mandatory pre-boiling and can be enjoyed warm or straight over Ash Reshteh and roasted eggplant.',
    ],
    keyTakeawaysFa: [
      'pH کنترل‌شده کمتر از ۴/۵ مانع رشد باکتری بوتولیسم است',
      'پاستوریزاسیون وکیوم بدون افزودنی نگهدارنده',
      'قابل استفاده مستقیم روی آش و کشک بادمجان',
    ],
    keyTakeawaysEn: [
      'Strict pH below 4.5 naturally inhibits botulism bacteria',
      'Industrial thermal pasteurization with zero preservatives',
      'Ready to fold directly into dips and hot Persian soups',
    ],
    image: './assets/wiki/wiki_06.webp',
    linkedProductIds: ['kashk-glass-470', 'kashk-flavored-230', 'kashk-asan-450'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/آیا-کشک-سمیه-نیاز-به-جوشاندن-دارد؟/',
    featured: true,
  },
  {
    id: 'wiki-vinegar-benefits',
    category: 'condiments',
    titleFa: 'خواص شگفت‌انگیز سرکه طبیعی برای بدن',
    titleEn: 'Science-Backed Health Benefits of Natural Vinegar',
    summaryFa:
      'آشنایی با ۴ نقش کلیدی سرکه طبیعی در تنظیم قند خون، کنترل اشتها، تقویت ایمنی و آرامش عضلات.',
    summaryEn:
      'Exploring natural acetic acid’s role in balanced blood glucose, healthy appetite management, antimicrobial defense, and muscle recovery.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'سرکه دارای خواص تغذیه‌ای متعددی است که در طب سنتی و پژوهش‌های نوین تغذیه مورد توجه قرار گرفته است.',
      '۱. کاهش سطح قند خون: سرکه به‌دلیل وجود اسید استیک در کاهش جذب ناگهانی قند در بدن نقش دارد و همراه با سالاد و غذا کمک‌کننده است.',
      '۲. کمک به کاهش وزن: اسید استیک با ایجاد حس سیری طبیعی و کاهش اشتها می‌تواند در رژیم‌های کنترل وزن موثر باشد.',
      '۳. تقویت سیستم ایمنی: ترکیبات طبیعی موجود در سرکه دارای خاصیت آنتی‌باکتریال و ضدقارچی هستند.',
      '۴. تسکین التهاب و خستگی عضلانی: خاصیت ضدالتهابی ملایم سرکه به رفع گرفتگی‌های عضلانی پس از فعالیت بدنی کمک می‌کند.',
    ],
    bodyEn: [
      'Naturally fermented vinegars bring far more than bright acidity to salads and pickles — their organic acetic compounds actively support daily wellness.',
      'Blood sugar moderation: Consuming small amounts of natural vinegar with meals helps slow carbohydrate absorption and flatten post-meal glucose spikes.',
      'Weight & satiety support: Gentle natural acidity promotes prolonged fullness alongside balanced calorie intake.',
      'Antimicrobial & recovery properties: Natural apple and grape vinegars deliver clean antibacterial support and mild anti-inflammatory soothing.',
    ],
    keyTakeawaysFa: [
      'تنظیم قند خون پس از وعده‌های غذایی',
      'ایجاد احساس سیری طبیعی در رژیم لاغری',
      'چاشنی ضدعفونی‌کننده و سالم در کنار سالاد و ترشی',
    ],
    keyTakeawaysEn: [
      'Supports balanced post-meal blood sugar',
      'Natural appetite regulation with clean calories',
      'Ideal daily dressing for fresh crisp salads',
    ],
    image: './assets/wiki/wiki_01.webp',
    linkedProductIds: ['apple-vinegar-280', 'red-vinegar-470', 'white-vinegar-470'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/خواص-سرکه/',
  },
  {
    id: 'wiki-canned-beans',
    category: 'condiments',
    titleFa: 'خواص تغذیه‌ای کنسرو خوراک لوبیا با قارچ',
    titleEn: 'Nutritional Profile of Canned Beans with Mushroom',
    summaryFa:
      'چرا کنسرو لوبیا با قارچ منبع سرشار از پروتئین گیاهی، فیبر رژیمی و آنتی‌اکسیدان برای قلب و گوارش است.',
    summaryEn:
      'How slow-cooked beans and mushrooms provide plant protein, digestive fiber, and heart-healthy antioxidants in minutes.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'کنسرو لوبیا با قارچ یکی از غذاهای سالم، کامل و خوشمزه است که می‌تواند در کوتاه‌ترین زمان بخشی از نیازهای غذایی خانواده را تامین کند.',
      '۱. منبع عالی پروتئین: پروتئین یکی از مواد حیاتی برای ساخت عضلات و رشد کودکان و نوجوانان است که در لوبیا و قارچ به فراوانی یافت می‌شود.',
      '۲. کمک به کاهش وزن با فیبر بالا: این خوراک کم‌چرب و سرشار از فیبر طبیعی است و احساس سیری طولانی ایجاد می‌کند.',
      '۳. سلامت قلب و گوارش: آنتی‌اکسیدان‌های موجود در حبوبات و قارچ از سلول‌های قلب محافظت کرده و فیبر محلول آن عملکرد گوارش را بهبود می‌بخشد.',
    ],
    bodyEn: [
      'Canned Pinto Beans with Mushrooms delivers hearty plant-based nutrition designed for busy modern households.',
      'Rich in protein & fiber: Supports muscle repair, sustained energy, and healthy digestion with minimal dietary fat.',
      'Heart-smart antioxidants: Natural legumes and mushrooms fight oxidative stress while keeping meals satisfying and quick.',
    ],
    keyTakeawaysFa: [
      'منبع کامل پروتئین گیاهی و فیبر گوارشی',
      'کم‌چرب، سیرکننده و مناسب برای قلب',
      'آماده مصرف در قوطی استاندارد آسان‌بازشو',
    ],
    keyTakeawaysEn: [
      'High plant protein & natural digestive fiber',
      'Low fat & naturally heart-friendly nutrition',
      'Ready in minutes from hygienic easy-open cans',
    ],
    image: './assets/wiki/wiki_02.webp',
    linkedProductIds: ['canned-beans-mushroom', 'canned-eggplant', 'canned-sweet-corn'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/بیشتربدانیم-خوراک-لوبیا/',
  },
  {
    id: 'wiki-lime-benefits',
    category: 'condiments',
    titleFa: 'خواص و فواید آبلیموی طبیعی و روش نگهداری آن',
    titleEn: 'Natural Lime Juice Benefits & Aroma Preservation',
    summaryFa:
      'مروری بر نقش ویتامین C و آنتی‌اکسیدان‌های آبلیموی تازه در ایمنی، جذب آهن و سلامت قلب.',
    summaryEn:
      'Discover how pure squeezed lime juice delivers potent Vitamin C, boosts dietary iron absorption, and stays fresh in glass.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'آبلیمو در فرهنگ غذایی ایران و جهان یکی از اصلی‌ترین چاشنی‌هاست؛ ایرانیان از دیرباز از آن برای کمک به تنظیم فشار خون، شادابی و همراهی با نوشیدنی‌های گرم و سرد بهره می‌برده‌اند.',
      'ویتامین C موجود در لیموی طبیعی یک آنتی‌اکسیدان بسیار قوی است که از سلول‌ها در برابر رادیکال‌های آزاد محافظت کرده و جذب آهن موجود در غذاهای گیاهی و کباب‌ها را به‌طور چشمگیری افزایش می‌دهد.',
      'برای حفظ عطر اسانس طبیعی لیمو و جلوگیری از اکسیدشدن، نگهداری آبلیمو در بطری‌های شیشه‌ای استاندارد، دور از نور مستقیم خورشید و در محیط خنک یا یخچال بهترین نتیجه را دارد.',
    ],
    bodyEn: [
      'Fresh lime juice sits at the heart of Iranian cuisine — valued both for crisp flavor and its traditional role in supporting circulation and hydration.',
      'Rich natural Vitamin C acts as an antioxidant shield while dramatically enhancing non-heme iron absorption from meals and leafy greens.',
      'Storing pure lime juice in protective glass bottles away from heat preserves delicate citrus essential oils.',
    ],
    keyTakeawaysFa: [
      'سرشار از ویتامین C و آنتی‌اکسیدان طبیعی',
      'افزایش چشمگیر جذب آهن غذا',
      'نگهداری ایده‌آل در بطری شیشه‌ای و جای خنک',
    ],
    keyTakeawaysEn: [
      'Potent natural Vitamin C antioxidant source',
      'Boosts dietary iron uptake with every meal',
      'Best protected inside dark-stored glass bottles',
    ],
    image: './assets/wiki/wiki_03.webp',
    linkedProductIds: ['lime-glass-500', 'lime-glass-260', 'lime-pet-910'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/خواص-و-فواید-آبلیموی-طبیعی-/',
  },
  {
    id: 'wiki-dried-kashk',
    category: 'kashk-kashkam',
    titleFa: 'خواص کشک خشک در تغذیه روزمره و گوارش',
    titleEn: 'Traditional Benefits of Dried Kashk for Digestion & Energy',
    summaryFa:
      'شناخت ترکیبات معدنی کشک خشک (کلسیم، فسفر، آهن و ویتامین‌های گروه B) و اثر آن بر تعادل اسید معده.',
    summaryEn:
      'Why generations turned to dried kashk sheets for calcium, B-vitamins, stomach comfort, and pure dairy energy.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'در حالی که کشک مایع برای پخت آش و کشک بادمجان کاربرد فراوان دارد، مصرف کشک خشک در طب سنتی ایران نیز سابقه‌ای چند صد ساله دارد و کودکان از دهه‌ها پیش به خوردن آن به‌عنوان تنقلات سالم عادت داشته‌اند.',
      'کشک خشک سرشار از مواد مغذی آهن، کلسیم، فسفر، تیامین، ریبوفلاوین و نیاسین است. طبع کشک سرد و خشک است و مصلح سنتی آن سیر و نعناع می‌باشد.',
      'از مهم‌ترین خواص کشک خشک، کمک به کنترل و ایجاد تعادل اسید معده است؛ به همین دلیل استفاده از چند برگه کشک خشک باکیفیت پس از غذا در کاهش سوءهاضمه بسیار موثر است.',
    ],
    bodyEn: [
      'Alongside liquid culinary Kashk, dried crisp sheets have nourished Iranian families for centuries as a portable mineral-rich snack.',
      'Concentrated with bioavailable calcium, phosphorus, iron, and B-vitamins (thiamine, riboflavin, niacin), dried kashk pairs naturally with cooling mint and aromatic garlic.',
      'Enjoying crispy wafer-thin slices gently helps balance gastric acidity and supports comfortable post-meal digestion.',
    ],
    keyTakeawaysFa: [
      'غنی از آهن، کلسیم، فسفر و ویتامین‌های B',
      'مصلح سنتی کشک، نعناع و سیر است',
      'کمک به تعادل اسید معده و بهبود هضم',
    ],
    keyTakeawaysEn: [
      'Packed with iron, calcium, phosphorus & B vitamins',
      'Traditionally balanced with dried mint & garlic',
      'Gentle on digestion and satisfying between meals',
    ],
    image: './assets/wiki/wiki_04.webp',
    linkedProductIds: ['kashkam-classic-25', 'kashkam-mousir-25', 'kashk-flavored-230'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/خواص-کشک-خشک/',
  },
  {
    id: 'wiki-kashk-factory',
    category: 'kashk-kashkam',
    titleFa: 'فرآیند تولید کشک سنتی در کارخانه مدرن سمیه',
    titleEn: 'How Traditional Kashk Is Crafted in a Modern Factory',
    summaryFa:
      'چگونه مراحل پاستوریزاسیون و هموژنیزاسیون صنعتی، اصالت کشک محلی را با سلامت و ماندگاری ترکیب می‌کنند.',
    summaryEn:
      'Inside the thermal pasteurization and stainless homogenization steps that keep authentic dairy flavor completely hygienic.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'امروزه کارخانه‌های پیشرو با بهره‌گیری از خطوط استیل پیشرفته، فرآیند سنتی تهیه کشک محلی را با اضافه‌کردن مراحل پاستوریزاسیون حرارتی دقیق و هموژنیزاسیون بازآفرینی می‌کنند.',
      'این فناوری سبب می‌شود ارزش غذایی، کلسیم و پروتئین طبیعی کشک کاملاً حفظ شود و در عین حال بار میکروبی محصول تحت نظارت دقیق آزمایشگاه‌های کنترل کیفیت قرار بگیرد.',
      'نتیجه این فرآیند، کشکی یکدست، مخملی و سالم است که دندان‌ها و استخوان‌ها را تقویت کرده و عملکرد دستگاه گوارش را بهبود می‌بخشد.',
    ],
    bodyEn: [
      'Modern food engineering transforms traditional rural kashk-making through precision thermal pasteurization and controlled homogenization.',
      'Closed stainless-steel processing locks in velvet texture, high dairy protein, and probiotic-friendly balance under strict microbiological lab oversight.',
      'Every batch of Somayeh liquid Kashk emerges uniform, safe, and free from artificial preservatives.',
    ],
    keyTakeawaysFa: [
      'ترکیب دستور سنتی با پاستوریزاسیون و هموژنیزاسیون مدرن',
      'کنترل دقیق آزمایشگاهی در تمام مراحل تولید',
      'حفظ کامل کلسیم و پروتئین برای استخوان و دندان',
    ],
    keyTakeawaysEn: [
      'Heritage flavor safeguarded by modern pasteurization',
      'Strict laboratory testing at every batch stage',
      'Maximum retention of natural dairy protein & calcium',
    ],
    image: './assets/wiki/wiki_05.webp',
    linkedProductIds: ['kashk-glass-470', 'kashk-glass-650', 'kashk-cup-460'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/فرآیند-تولید-کشک-سنتی-در-کارخانه/',
  },
  {
    id: 'wiki-kashkam-traits',
    category: 'kashk-kashkam',
    titleFa: 'خصوصیات تغذیه‌ای شگفت‌انگیز کشک تنقلاتی (کشکام)',
    titleEn: 'Nutritional Powerhouse: Protein, Vitamin D & Phosphorus in Kashkam',
    summaryFa:
      'چرا کشک تنقلاتی با ۱۵ تا ۲۰ برابر پروتئین بیشتر از شیر، ویتامین D و عدم نیاز به تحمل لاکتوز یک سوپراسنگ واقعی است.',
    summaryEn:
      'Why crispy dried whey slices offer dramatically higher protein than milk, natural phosphorus, and lactose-friendly fermentation.',
    readTimeFa: '۵ دقیقه مطالعه',
    readTimeEn: '5 min read',
    bodyFa: [
      'کشک تنقلاتی به‌عنوان میان‌وعده‌ای کاملاً سالم و سرشار از مواد مغذی برای کودکان، نوجوانان، سالمندان، زنان باردار و ورزشکاران طراحی شده است.',
      'میزان پروتئین موجود در کشک تنقلاتی بسیار بالاست و حدود ۵۰ تا ۶۰ درصد بافت آن را پروتئین لبنی تشکیل می‌دهد. همچنین میزان کلسیم و فسفر در این محصول به استحکام استخوان‌ها، بافت‌های عضلانی و سلامت مغز و اعصاب کمک شایانی می‌کند.',
      'علاوه بر این، از آنجا که طی تخمیر لاکتیکی تولید کشک، لاکتوز شیر به اسید لاکتیک تبدیل می‌شود، حتی افرادی که دچار عدم تحمل لاکتوز هستند می‌توانند به‌راحتی از این میان‌وعده استفاده کرده و جذب کلسیم بهتری داشته باشند.',
    ],
    bodyEn: [
      'Crafted for school children, endurance athletes, busy professionals, and seniors alike, crispy dried whey sheets rank among the most nutrient-dense savory snacks.',
      'Boasting exceptional dairy protein density alongside abundant calcium, natural Vitamin D, and organic phosphorus (crucial for bone mineralization and muscle metabolism), every pouch fuels smart snacking.',
      'Because natural lactic fermentation breaks down milk lactose into gentle lactic acid, Kashkam is friendly even for mildly lactose-sensitive individuals.',
    ],
    keyTakeawaysFa: [
      'سرشار از پروتئین، کلسیم، فسفر و ویتامین D',
      'قابل استفاده حتی برای افراد حساس به لاکتوز',
      'تبدیل لاکتوز به اسید لاکتیک برای جذب بهتر کلسیم',
    ],
    keyTakeawaysEn: [
      'Packed with concentrated dairy protein & Vitamin D',
      'Natural phosphorus works alongside calcium for bones',
      'Lactic fermentation aids easy lactose-friendly digestion',
    ],
    image: './assets/wiki/wiki_07.webp',
    linkedProductIds: ['kashkam-classic-25', 'kashkam-cheddar-25', 'kashkam-cylinder-85-130'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/خصوصیات-کشک-تنقلاتی/',
  },
  {
    id: 'wiki-what-is-kashkam',
    category: 'kashk-kashkam',
    titleFa: 'کشک تنقلاتی چیست و چرا جایگزین چیپس و پفک می‌شود؟',
    titleEn: 'What Is Crispy Snack Kashk (Kashkam)?',
    summaryFa:
      'آشتی نسل جوان با طعم‌های اصیل ایرانی؛ آشنایی با بسته‌بندی سه‌لایه و غیرقابل نفوذ کشکام.',
    summaryEn:
      'Reconnecting younger generations with heritage Iranian nutrition in modern triple-layer moisture-barrier pouches.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'در سال‌های اخیر مصرف تنقلات صنعتی فاقد ارزش غذایی مشکلاتی مانند کم‌خونی و فقر ویتامین‌ها را در میان کودکان و نوجوانان افزایش داده است؛ از همین رو کشکام با هدف آشتی دادن نسل جوان با خوراکی‌های سالم و اصیل ایرانی خلق شد.',
      'کشک تنقلاتی جایگزینی عالی به جای چیپس و پفک است؛ هم برای کودکان ارزش غذایی بی‌نظیری دارد و هم برای بزرگسالان حس نوستالژی و طعم دلچسب کشک سنتی را زنده می‌کند.',
      'کشکام با بهره‌گیری از فناوری‌های روز در بسته‌بندی سه‌لایه، کاملاً بهداشتی و مقاوم در برابر رطوبت و آلودگی‌های محیطی عرضه می‌شود.',
    ],
    bodyEn: [
      'Born to replace nutrient-empty fried snacks in modern diets, Kashkam bridges beloved Persian culinary heritage with crunchy grab-and-go snacking.',
      'For children and teens, it delivers real protein and bone-building minerals without frying oils; for adults, every wafer-thin crunch awakens nostalgic authentic flavor.',
      'Sealed inside protective three-layer barrier packaging, Kashkam stays dry, sanitary, and crispy from factory to desk or backpack.',
    ],
    keyTakeawaysFa: [
      'جایگزین سالم، ترد و بدون روغن برای چیپس و پفک',
      'بسته‌بندی سه‌لایه بهداشتی و مقاوم در برابر رطوبت',
      'مناسب مدرسه، ورزش، سفر و میز پذیرایی',
    ],
    keyTakeawaysEn: [
      'Nutritious non-fried alternative to potato chips',
      'Hygienic 3-layer moisture-barrier packaging',
      'Loved by kids, athletes & tea-time hosts',
    ],
    image: './assets/wiki/wiki_08.webp',
    linkedProductIds: ['kashkam-qareh-25', 'kashkam-chili-25', 'kashkam-classic-25'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/کشک-تنقلاتی-چیست؟/',
  },
  {
    id: 'wiki-kashk-health-6',
    category: 'health',
    titleFa: 'نکات طلایی درباره کشک و ۶ اثر آن بر سلامت انسان',
    titleEn: '6 Science-Backed Ways Kashk Supports Full-Body Health',
    summaryFa:
      'از تنظیم فشار خون با پتاسیم و تقویت عضلات بدنسازی تا تولید گلوتاتیون برای پیشگیری از پیری زودرس.',
    summaryEn:
      'From low-calorie satiety and potassium blood-pressure balance to glutathione cellular protection and athletic recovery.',
    readTimeFa: '۵ دقیقه مطالعه',
    readTimeEn: '5 min read',
    bodyFa: [
      'هر ۱۰۰ گرم کشک تنها حدود ۱۱۰ کیلوکالری انرژی دارد، فاقد قند افزوده است و حدود ۴ برابر شیر کلسیم دارد. مهم‌ترین اثرات کشک بر سلامت عبارت‌اند از:',
      '۱. سلامت دستگاه گوارش با اسیدهای آلی ضدعفونی‌کننده طبیعی.\n۲. کمک به کاهش وزن با پروتئین بالا و ایجاد احساس سیری طولانی.\n۳. پیشگیری از پوکی استخوان با نسبت ایده‌آل کلسیم به فسفر.',
      '۴. تنظیم فشار خون به‌واسطه پتاسیم قابل توجه موجود در کشک.\n۵. عضله‌سازی در بدنسازی به‌دلیل تراکم پروتئین بالاتر از شیر و پنیر.\n۶. به تاخیر انداختن پیری با کمک به تولید آنتی‌اکسیدان گلوتاتیون.',
      'نکته مهم نگهداری: در صورت مشاهده بوی تند و زننده یا تغییر رنگ غیرعادی در کشک خانگی یا بازشده، از مصرف آن خودداری کنید.',
    ],
    bodyEn: [
      'At roughly 110 kcal per 100g with zero added sugar and four times the calcium density of fluid milk, Kashk delivers six remarkable wellness benefits:',
      'Digestive balance via gentle organic acids; sustainable weight management via high protein satiety; osteoporosis prevention through optimal calcium-to-phosphorus ratios.',
      'Heart rhythm & blood-pressure balance powered by potassium; muscle recovery favored by strength athletes; and cellular protection supporting natural glutathione synthesis.',
    ],
    keyTakeawaysFa: [
      'تنها ۱۱۰ کیلوکالری در هر ۱۰۰ گرم و بدون قند',
      'سرشار از پتاسیم و پروتئین عضله‌ساز ورزشی',
      'کمک به تولید آنتی‌اکسیدان گلوتاتیون در بدن',
    ],
    keyTakeawaysEn: [
      'Only ~110 kcal per 100g with zero added sugar',
      'Potassium supports balanced heart & pressure levels',
      'Supports natural glutathione antioxidant defense',
    ],
    image: './assets/wiki/wiki_09.webp',
    linkedProductIds: ['kashk-glass-470', 'kashk-glass-230', 'kashk-cup-460'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/نکاتی-راجع-به-کشک/',
  },
  {
    id: 'wiki-kashk-pregnancy',
    category: 'health',
    titleFa: 'خواص کشک در دوران بارداری و سلامت مادر و جنین',
    titleEn: 'Role of Pasteurized Kashk in Maternal & Prenatal Nutrition',
    summaryFa:
      'چگونه کشک پاستوریزه با پروبیوتیک‌های مفید، کلسیم بالا و خنک‌کردن معده به سلامت مادر و جنین کمک می‌کند.',
    summaryEn:
      'Why obstetric nutrition values pasteurized dairy kashk for bioavailable calcium, digestive probiotics, and soothing heartburn relief.',
    readTimeFa: '۴ دقیقه مطالعه',
    readTimeEn: '4 min read',
    bodyFa: [
      'دوران بارداری یکی از حساس‌ترین دوره‌های تغذیه‌ای است که نیازمند انتخاب مواد غذایی سالم، پاستوریزه و سرشار از ریزمغذی‌ها برای رشد جنین است.',
      'کشک پاستوریزه ضمن تامین کلسیم و پروتئین ضروری برای شکل‌گیری استخوان‌های جنین، حاوی باکتری‌های مفید پروبیوتیک است که از سلامت گوارش مادر محافظت کرده و جذب سایر مواد مغذی را بهبود می‌بخشد.',
      'همچنین طبع متعادل‌کننده کشک به کاهش حرارت بالای سوخت‌وساز بدن مادر و تسکین سوزش معده ناشی از مصرف غذاهای پرادویه در دوران بارداری کمک می‌کند.',
    ],
    bodyEn: [
      'Prenatal nutrition calls for ultra-safe pasteurized foods concentrated with bone-forming calcium and digestible dairy protein.',
      'Somayeh pasteurized Kashk supports both mother and baby by providing probiotic-friendly gut balance and soothing common pregnancy heartburn after spiced meals.',
      'Always opt exclusively for sealed industrial pasteurized Kashk jars for complete hygiene assurance during pregnancy.',
    ],
    keyTakeawaysFa: [
      'تامین کلسیم و پروتئین ضروری برای رشد جنین',
      'حاوی باکتری‌های مفید برای سلامت گوارش مادر',
      'کاهش سوزش معده و تعدیل گرمای سوخت‌وساز بدن',
    ],
    keyTakeawaysEn: [
      'Delivers vital prenatal calcium & protein',
      'Gentle digestive probiotics enhance nutrient uptake',
      'Calms acidity & spicy-food heartburn naturally',
    ],
    image: './assets/wiki/wiki_10.webp',
    linkedProductIds: ['kashk-glass-470', 'kashk-glass-650', 'kashk-flavored-230'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/کشک-در-بارداری/',
  },
  {
    id: 'wiki-kashk-skin',
    category: 'health',
    titleFa: 'زیبایی، طراوت و جوان‌سازی پوست و مو با ماسک کشک',
    titleEn: 'Natural Skin Rejuvenation & Care Inspired by Kashk',
    summaryFa:
      'آشنایی با کاربردهای سنتی اسید لاکتیک و پروتئین‌های لبنی کشک در ماسک‌های روشن‌کننده و ضدآفتاب خانگی.',
    summaryEn:
      'Traditional dairy-lactic beauty secrets for gentle brightening, after-sun soothing, and revitalizing skin masks.',
    readTimeFa: '۳ دقیقه مطالعه',
    readTimeEn: '3 min read',
    bodyFa: [
      'پروتئین‌های لبنی و اسید لاکتیک طبیعی موجود در کشک از گذشته‌های دور در مراقبت سنتی از پوست برای طراوت، نرمی و لایه‌برداری بسیار ملایم کاربرد داشته‌اند.',
      'در طب خانگی، ترکیب کشک تازه با مقدار اندکی زردچوبه یا آبلیموی طبیعی برای کاهش تیرگی‌های سطحی و تسکین آفتاب‌سوختگی‌های ملایم مورد استفاده قرار می‌گرفته است.',
      'همچنین مخلوط یک قاشق کشک پاستوریزه با عصاره چای سبز و کمی عسل، یک ماسک خانگی لطیف برای شادابی و کاهش خطوط سطحی پوست به‌شمار می‌رود.',
    ],
    bodyEn: [
      'Rich in mild natural lactic acid and nourishing dairy peptides, traditional fermented whey has long served as a soothing botanical skin treatment.',
      'Home beauty rituals blend cooled pasteurized kashk with a pinch of turmeric or fresh honey to help calm sun-warmed skin and refresh dull complexion tone.',
      'Always patch-test natural masks on sensitive skin before full facial application.',
    ],
    keyTakeawaysFa: [
      'لایه برداری ملایم با اسید لاکتیک طبیعی لبنی',
      'ترکیب سنتی کشک، عسل و چای سبز برای شادابی پوست',
      'کمک به تسکین التهابات و آفتاب‌سوختگی ملایم',
    ],
    keyTakeawaysEn: [
      'Natural lactic acid gently refreshes skin texture',
      'Classic soothing mask with honey and green tea',
      'Helps calm mild redness after outdoor sun exposure',
    ],
    image: './assets/wiki/wiki_11.webp',
    linkedProductIds: ['kashk-glass-230', 'rosewater-glass-490', 'lime-glass-260'],
    sourceUrl: 'https://www.somayehco.com/fa/wiki/زیبایی-و-سلامت-پوست-و-مو-با-کشک-/',
  },
];
