export type GalleryCategory = 'all' | 'news' | 'campaigns' | 'interviews';

export interface GalleryNewsItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  dateFa: string;
  dateEn: string;
  venueFa: string;
  venueEn: string;
  titleFa: string;
  titleEn: string;
  subtitleFa: string;
  subtitleEn: string;
  bodyFa: string[];
  bodyEn: string[];
  image: string;
  videoUrl?: string;
  sourceUrl: string;
  featured?: boolean;
}

export const GALLERY_NEWS_ITEMS: GalleryNewsItem[] = [
  {
    id: 'env-projects-solar-wastewater',
    category: 'news',
    dateFa: 'هفته محیط زیست ۱۴۰۴',
    dateEn: 'Environmental Week 2025',
    venueFa: 'کارخانه صفادشت، ملارد',
    venueEn: 'Safadasht Plant, Malard',
    titleFa: 'بهره‌برداری از دو پروژه زیست‌محیطی شرکت سمیه',
    titleEn: 'Inauguration of Two Landmark Environmental Projects at Somayeh',
    subtitleFa: 'دو پروژه مهم زیست‌محیطی شرکت فرآورده‌های غذایی سمیه با حضور مسئولان استانی و شهرستانی به بهره‌برداری رسید.',
    subtitleEn: 'Solar power generation and an advanced industrial wastewater treatment system officially commissioned at the Safadasht facility.',
    bodyFa: [
      'همزمان با هفته محیط زیست و با حضور فرماندار محترم شهرستان ملارد و جمعی از مسئولان استان تهران و شهرستان ملارد، دو پروژه مهم زیست‌محیطی شرکت فرآورده‌های غذایی سمیه به بهره‌برداری رسید.',
      'این پروژه‌ها شامل نیروگاه خورشیدی و سیستم پیشرفته تصفیه‌خانه فاضلاب صنعتی است که در راستای مسئولیت اجتماعی و تعهد شرکت سمیه به توسعه پایدار طراحی و اجرا شده‌اند.',
      'شرکت فرآورده‌های غذایی سمیه با اجرای این طرح‌ها گام مهمی در مسیر کاهش اثرات زیست‌محیطی فعالیت‌های صنعتی، مدیریت بهینه منابع انرژی و آب، و تحقق اهداف تولید پاک در صنعت غذای کشور برداشته است.',
    ],
    bodyEn: [
      'Coinciding with National Environmental Week, Somayeh Food Products Co. officially inaugurated two major sustainability infrastructure projects in the presence of the Governor of Malard County and Tehran provincial officials.',
      'The newly commissioned facilities include an on-site solar photovoltaic power plant and an industrial wastewater treatment complex engineered to preserve regional groundwater and reduce carbon emissions.',
      'Through these long-term investments at its 10,000 m² Safadasht plant, Somayeh reinforces its commitment to clean manufacturing, responsible resource stewardship, and sustainable Iranian food production.',
    ],
    image: './assets/gallery/env_projects.webp',
    videoUrl: 'https://www.somayehco.com/upload/h.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/نیروگاه/',
    featured: true,
  },
  {
    id: 'kashkam-summer-1404',
    category: 'campaigns',
    dateFa: 'شهریور ۱۴۰۴',
    dateEn: 'September 2025 (Shahrivar 1404)',
    venueFa: 'باغ کتاب و بوستان آب و آتش تهران',
    venueEn: 'Tehran Book Garden & Ab-o-Atash Park',
    titleFa: 'کمپین تابستانه کشکام ۱۴۰۴',
    titleEn: 'Kashkam Summer Experience Campaign 1404',
    subtitleFa: 'این کمپین با تمرکز بر طعم‌های متنوع کشکام در شهریور ماه ۱۴۰۴ در باغ کتاب و پارک آب و آتش برگزار شد.',
    subtitleEn: 'A vibrant late-summer tasting and family activation spotlighting Kashkam crispy flavors across Tehran’s flagship cultural parks.',
    bodyFa: [
      'کمپین تابستانه کشکام در شهریور ماه ۱۴۰۴ با محوریت معرفی و تست حضوری طعم‌های گوناگون کشکام، در فضاهای پرمخاطب باغ کتاب تهران و بوستان آب و آتش برگزار گردید.',
      'در جریان این رویداد خانوادگی، بازدیدکنندگان از نزدیک با کشکام به‌عنوان نخستین اسنک ورقه‌ای و ترد کشک خشک ایران آشنا شدند و طعم‌های کلاسیک، قره‌قروت، موسیر، پنیر چدار و چیلی را تجربه کردند.',
      'تمرکز اصلی این کمپین ترویج فرهنگ انتخاب میان‌وعده‌های سالم، پرپروتئین و بدون روغن سرخ‌کردنی در سبد تغذیه روزمره خانواده‌ها بود.',
    ],
    bodyEn: [
      'Held across September 2025 at Tehran’s iconic Book Garden and Ab-o-Atash Park, the Kashkam Summer 1404 campaign invited families to experience Iran’s first wafer-thin dried whey crisp firsthand.',
      'Visitors sampled the complete signature lineup—Classic, tart Qareh-Qorot, Mountain Shallot (Mousir), Cheddar Cheese, and Chili—at interactive tasting pavilions.',
      'The activation championed smart everyday snacking, showcasing Kashkam’s 15× protein and 4× calcium richness compared to milk with zero frying oil.',
    ],
    image: './assets/gallery/summer_1404.webp',
    videoUrl: 'https://www.somayehco.com/upload/zz.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/کمپین-تابستانه-1404/',
  },
  {
    id: 'kashkam-winter-iranmall',
    category: 'campaigns',
    dateFa: 'زمستان ۱۴۰۳',
    dateEn: 'Winter 2025',
    venueFa: 'ایران‌مال، تهران',
    venueEn: 'Iran Mall, Tehran',
    titleFa: 'کمپین زمستانه کشکام در ایران‌مال',
    titleEn: 'Kashkam Winter Activation at Iran Mall',
    subtitleFa: 'این کمپین با هدف معرفی طعم‌های کشکام در فضای زمستانی و خانوادگی در مجموعه ایران‌مال برگزار شد.',
    subtitleEn: 'Interactive winter brand showcase bringing healthy crunchy dairy snacking to families visiting Iran Mall.',
    bodyFa: [
      'رویداد زمستانه کشکام در فضایی گرم و صمیمی در مجموعه فرهنگی و تجاری ایران‌مال برپا شد تا طعم‌های گوناگون این میان‌وعده سلامت‌محور را در روزهای سرد زمستان به بازدیدکنندگان معرفی کند.',
      'خانواده‌ها و نوجوانان ضمن آشنایی با ارزش تغذیه‌ای کشکام (پروتئین بالا و کلسیم طبیعی لبنی)، بسته‌بندی‌های تک‌نفره ۲۵ گرمی و ظروف استوانه‌ای پذیرایی را در کنار هم تجربه کردند.',
    ],
    bodyEn: [
      'Hosted inside Tehran’s grand Iran Mall during the winter season, Somayeh created an engaging family hub celebrating crunchy roasted whey snacks.',
      'Guests explored both single-serve 25g snack pouches and tabletop resealable cylinder jars while learning how traditional Iranian Kashk was reimagined for modern healthy lifestyles.',
    ],
    image: './assets/gallery/winter_kashkam.webp',
    videoUrl: 'https://www.somayehco.com/upload/z.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/زمستانه/',
  },
  {
    id: 'kashkam-schools-1403',
    category: 'campaigns',
    dateFa: 'آذر ۱۴۰۳',
    dateEn: 'December 2024 (Azar 1403)',
    venueFa: '۶ شهر و ۱۷ مدرسه کشور',
    venueEn: '6 Cities & 17 Schools Nationwide',
    titleFa: 'کمپین مدارس کشکام در ۶ شهر کشور',
    titleEn: 'Kashkam Healthy School Campaign Across 6 Cities',
    subtitleFa: 'این کمپین در آذر ماه ۱۴۰۳ در ۶ شهر و ۱۷ مدرسه با هدف معرفی یک میان‌وعده سالم به دانش‌آموزان و اولیای مدرسه برگزار شد.',
    subtitleEn: 'Grassroots nutrition outreach across 17 schools introducing healthy non-fried snacks to students, parents, and educators.',
    bodyFa: [
      'کمپین سراسری مدارس کشکام در آذر ماه ۱۴۰۳ در ۶ شهر و ۱۷ مدرسه با هدف فرهنگ‌سازی تغذیه سالم و جایگزینی تنقلات پرخطر با خوراکی‌های طبیعی لبنی اجرا شد.',
      'در این برنامه آموزشی و سرگرم‌کننده، دانش‌آموزان، معلمان و اولیا با فواید کلسیم و پروتئین کشک خشک ورقه‌ای آشنا شدند و از بسته‌های ۲۵ گرمی کشکام استقبال کردند.',
    ],
    bodyEn: [
      'Throughout Azar 1403, the Somayeh team visited 17 schools across 6 cities to champion healthier lunchbox habits among school-aged children and parents.',
      'Interactive workshops highlighted why oil-free crispy whey chips packed with natural calcium and dairy protein provide a nourishing alternative to conventional fried snacks.',
    ],
    image: './assets/gallery/schools_kashkam.webp',
    videoUrl: 'https://www.somayehco.com/upload/01.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/کمپین-مدارس-کشکام/',
  },
  {
    id: 'kashkam-summer-1403',
    category: 'campaigns',
    dateFa: 'تیر ۱۴۰۳',
    dateEn: 'July 2024 (Tir 1403)',
    venueFa: 'بوستان آب و آتش، تهران',
    venueEn: 'Ab-o-Atash Park, Tehran',
    titleFa: 'کمپین تابستانی لانچ طعم‌های جدید کشکام',
    titleEn: 'Kashkam Qareh-Qorot & Chili Launch Festival',
    subtitleFa: 'این کمپین به منظور لانچ کشکام قره‌قروت و کشکام چیلی از اول تا پانزدهم تیر ماه ۱۴۰۳ در بوستان آب و آتش و در دو حوزه دیجیتال و ایونت تعاملی برگزار شد.',
    subtitleEn: 'Two-week dual digital & experiential park festival launching bold tart Qareh-Qorot and fiery Chili flavors.',
    bodyFa: [
      'کمپین تابستانی کشکام از اول تا پانزدهم تیر ماه ۱۴۰۳ هم‌زمان در فضای دیجیتال و به‌صورت رویداد تعاملی در بوستان آب و آتش تهران برگزار شد.',
      'این جشنواره ویژه به مناسبت معرفی دو عضو جدید خانواده کشکام یعنی «کشکام قره‌قروت» با طعم ترش اصیل و «کشکام چیلی» برای علاقه‌مندان به طعم‌های تند طراحی شده بود و با استقبال چشمگیر خانواده‌ها و جوانان همراه شد.',
    ],
    bodyEn: [
      'Running from Tir 1 to 15, 1403, Somayeh paired wide-reaching digital storytelling with a live 15-day park festival at Ab-o-Atash Park.',
      'The event marked the official debut of Kashkam Qareh-Qorot (authentic black whey tang) and Kashkam Spicy Chili, earning enthusiastic feedback from bold-flavor lovers.',
    ],
    image: './assets/gallery/summer_1403.webp',
    videoUrl: 'https://www.somayehco.com/upload/IMG_7564.MP4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/کمپین-تابستانه-کشکام/',
  },
  {
    id: 'interview-eghtesad-sabz',
    category: 'interviews',
    dateFa: 'گفت‌وگوی رسانه‌ای',
    dateEn: 'Media Feature',
    venueFa: 'رسانه اقتصاد سبز',
    venueEn: 'Eghtesad-e Sabz Media',
    titleFa: 'مصاحبه رئیس هیئت‌مدیره شرکت سمیه با رسانه اقتصاد سبز',
    titleEn: 'Chairman Mohammad Abdollahi Interview with Eghtesad-e Sabz',
    subtitleFa: '«ما سال‌هاست در حال تلاش برای بهبود سیستم قیمت‌گذاری هستیم.»',
    subtitleEn: '“We have been working for years to advance fair, sustainable pricing frameworks across the food industry.”',
    bodyFa: [
      'محمد عبداللهی، رئیس هیئت‌مدیره شرکت فرآورده‌های غذایی سمیه در گفت‌وگوی اختصاصی با رسانه اقتصاد سبز، به تبیین چالش‌های ساختار قیمت‌گذاری در صنایع غذایی و راهکارهای حمایت هم‌زمان از مصرف‌کننده و تولیدکننده پرداخت.',
      'ایشان تأکید کرد که پایداری کیفیت محصولات غذایی و جلوگیری از افت استانداردها در بازار نیازمند نگاه کارشناسی، شفافیت زنجیره تأمین و تعامل سازنده میان بخش خصوصی و نهادهای سیاست‌گذار است.',
    ],
    bodyEn: [
      'In a video interview with Eghtesad-e Sabz Media, Somayeh Chairman Mohammad Abdollahi discussed structural pricing dynamics within Iran’s food manufacturing sector.',
      'He underscored that maintaining uncompromised ingredient quality while keeping nutritious pantry staples accessible requires transparent supply chains and constructive public-private policy coordination.',
    ],
    image: './assets/gallery/eghtesad_sabz.webp',
    videoUrl: 'https://www.somayehco.com/upload/Project_06-28_HD-720p_1.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/مصاحبه-با-اقتصاد-سبز/',
  },
  {
    id: 'interview-agrofood-news',
    category: 'interviews',
    dateFa: 'گفت‌وگوی تخصصی صنعت غذا',
    dateEn: 'Industry Interview',
    venueFa: 'پایگاه خبری اگروفود نیوز',
    venueEn: 'Agrofood News',
    titleFa: 'مصاحبه مدیرعامل شرکت فرآورده‌های غذایی سمیه با اگروفود نیوز',
    titleEn: 'CEO Eng. Majid Kalantari Darian Interview with Agrofood News',
    subtitleFa: '«عدم ثبات در زمینه‌های مختلف، تولیدکنندگان را در تصمیم‌گیری‌هایشان مردد می‌کند.»',
    subtitleEn: '“Stability across currency and regulatory policy empowers food manufacturers to invest in volume and quality.”',
    bodyFa: [
      'مهندس مجید کلانتری داریان، مدیرعامل شرکت فرآورده‌های غذایی سمیه در پاسخ به خبرنگار پایگاه خبری صنعت غذا و کشاورزی «اگروفود نیوز» درباره تأثیر نوسانات نرخ ارز بر روند تولید گفت: «عدم ثبات در زمینه‌های مختلف از جمله نرخ ارز و بخشنامه‌ها چالش بزرگ تولیدکنندگان است.»',
      'ایشان توضیح داد که سیاست قیمت‌گذاری در سمیه بر پایه عرضه و تقاضا، تحقیقات بازار و حفظ قدرت خرید مصرف‌کننده استوار است؛ ازاین‌رو تولیدکننده مواد غذایی به اندازه کالاهای واسطه‌ای امکان تغییر لحظه‌ای قیمت ندارد.',
      'کلانتری داریان با بیان اینکه «چرخ تولید مواد غذایی روی مصرف و تیراژ بالا می‌چرخد، نه فروش محدود با قیمت بالاتر» افزود: پایداری بازار داخلی و تسهیل سازوکار ارز صادراتی، کلید حفظ رقابت‌پذیری برندهای ایرانی در بازارهای بین‌المللی و پاسخ‌گویی به مشتریان خارجی است.',
    ],
    bodyEn: [
      'Speaking with Agrofood News, Somayeh CEO Eng. Majid Kalantari Darian addressed how raw-material price volatility and shifting trade regulations impact food manufacturing decisions.',
      'He explained that food producers base pricing on consumer demand and market research rather than short-term commodity swings, prioritizing accessible everyday pricing for households.',
      'Noting that sustainable industrial manufacturing relies on healthy consumer volume rather than high per-unit margins, he called for streamlined export currency frameworks to help Iranian brands compete cleanly abroad.',
    ],
    image: './assets/gallery/agrofood_news.webp',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/مصاحبه-مدیر-عامل-شرکت-فرآورده‌های-غذایی-سمیه-با-اگروفود-نیوز/',
  },
  {
    id: 'campaign-digital-somayeh',
    category: 'campaigns',
    dateFa: 'کمپین برندینگ دیجیتال',
    dateEn: 'Digital Brand Campaign',
    venueFa: 'رسانه‌های دیجیتال سراسری',
    venueEn: 'Nationwide Digital Channels',
    titleFa: 'کمپین دیجیتال «بدون سمیه نرو!»',
    titleEn: '“Don’t Go Without Somayeh!” Digital Campaign',
    subtitleFa: 'روایتی صمیمی و پرانرژی از حضور طعم‌های همیشگی سمیه در سفر، پیک‌نیک و دورهمی‌های خانوادگی.',
    subtitleEn: 'Celebrating everyday family journeys, outdoor gatherings, and pantry favorites that feel incomplete without Somayeh.',
    bodyFa: [
      'کمپین دیجیتال «بدون سمیه نرو!» با نگاهی طنزآمیز و صمیمی به لحظه‌های خرید، سفر و آشپزی خانواده‌های ایرانی، یادآور جایگاه چاشنی‌ها و محصولات همیشگی سمیه در کنار غذاهای اصیل است.',
      'از کشک پاستوریزه روی آش داغ سفر تا آبلیموی طبیعی و کنسروهای آماده، سمیه همسفر همیشگی لحظه‌های خوش‌طعم خانواده‌هاست.',
    ],
    bodyEn: [
      'The “Don’t Go Without Somayeh!” digital video series captured lighthearted, relatable moments from family road trips, picnics, and weekend kitchens across Iran.',
      'From velvet Liquid Kashk crowning a steaming bowl of Ash to ready-to-warm stews and citrus brightness, Somayeh remains the trusted companion for authentic flavor anywhere.',
    ],
    image: './assets/gallery/digital_campaign.webp',
    videoUrl: 'https://www.somayehco.com/upload/New%20Folder/web01.mp4',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/کمپین-دیجیتال/',
  },
  {
    id: 'interview-donya-eqtesad',
    category: 'interviews',
    dateFa: 'گفت‌وگوی ویژه اقتصادی',
    dateEn: 'Economic Daily Feature',
    venueFa: 'روزنامه دنیای اقتصاد',
    venueEn: 'Donya-e-Eqtesad Newspaper',
    titleFa: 'مصاحبه رئیس هیئت‌مدیره سمیه با دنیای اقتصاد',
    titleEn: 'Chairman Interview with Donya-e-Eqtesad: Innovation in Healthy Food',
    subtitleFa: '«نوآوری یک شرکت داخلی در تولید محصولات سالم؛ از کشک سنتی تا تولد کشکام.»',
    subtitleEn: '“Domestic innovation in healthy food manufacturing: transforming heritage kashk into protein-rich Kashkam snacks.”',
    bodyFa: [
      'محمد عبداللهی، رئیس هیئت‌مدیره شرکت فرآورده‌های غذایی سمیه در گفت‌وگو با روزنامه دنیای اقتصاد، درباره تحول برند سمیه از یک تولیدکننده سنتی باسابقه به برندی خلاق و نوآور در حوزه تنقلات سالم سخن گفت.',
      'وی با اشاره به جایگاه تاریخی برند سمیه در تولید کشک، کنسروها، گلاب و آبلیمو توضیح داد: سمیه با تغییر هویت بصری، گسترش سبد محصولات و هدف‌گذاری نسل جوان، نخستین کشک خشک ورقه‌ای کشور را با نام «کشکام» وارد بازار کرد تا جایگزینی سالم، پرپروتئین و سرشار از کلسیم و فسفر به‌جای چیپس و پفک برای کودکان و حتی سالمندان باشد.',
      'رئیس هیئت‌مدیره سمیه همچنین کیفیت و نظارت بهداشتی صنعت غذای ایران را در تراز استانداردهای جهانی دانست و بر لزوم هم‌افزایی تولیدکنندگان با فروشگاه‌های زنجیره‌ای و توسعه مستمر صادرات با حفظ قیمت‌گذاری حرفه‌ای در بازارهای بین‌المللی تأکید کرد.',
    ],
    bodyEn: [
      'In an extensive feature with Donya-e-Eqtesad newspaper, Chairman Mohammad Abdollahi traced Iran’s private food-processing evolution and Somayeh’s strategic transformation from legacy dairy producer into a modern healthy-food innovator.',
      'Highlighting how the public strongly associates Somayeh with authentic pasteurized Kashk, he detailed the launch of “Kashkam”—crispy, mineral-rich dried kashk sheets rich in protein, calcium, and phosphorus—as a nutritious alternative to fried chips and puffs for children, active youth, and seniors.',
      'He concluded by praising Iran’s strict food hygiene oversight, advocating fair collaboration with modern retail chains, and calling for disciplined pricing standards to expand Iranian food exports across global markets.',
    ],
    image: './assets/gallery/donya_eqtesad.webp',
    sourceUrl: 'https://www.somayehco.com/fa/gallery/مصاحبه-رییس-هیئت-مدیره-شرکت-فرآورده‌های-غذایی-سمیه-با-دنیای-اقتصاد/',
  },
];
