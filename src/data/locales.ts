import { Lang, BentoRecipe } from './i18n';
import { CategoryId, CategoryMeta, ProductItem, ShowcaseChapter } from './products';
import { ExportMarket } from './vessels';
import { GalleryNewsItem } from './galleryNews';
import { WikiArticle } from './wikiData';
import { JobOpening } from './careersData';
import { AwardItem, TimelineMilestone } from './aboutData';

type ExtraLang = 'ar' | 'ru' | 'de';

// 1. Export Markets & Origin
const EXTRA_ORIGIN: Record<ExtraLang, string> = {
  ar: 'طهران • إيران',
  ru: 'Тегеран • Иран',
  de: 'Teheran • Iran',
};

const EXTRA_MARKETS: Record<string, Record<ExtraLang, { name: string; region: string }>> = {
  germany: {
    ar: { name: 'ألمانيا', region: 'مركز الاتحاد الأوروبي' },
    ru: { name: 'Германия', region: 'Европейский союз' },
    de: { name: 'Deutschland', region: 'EU-Drehkreuz' },
  },
  sweden: {
    ar: { name: 'السويد', region: 'أسواق إسكندنافيا' },
    ru: { name: 'Швеция', region: 'Скандинавская розница' },
    de: { name: 'Schweden', region: 'Skandinavien' },
  },
  usa: {
    ar: { name: 'أمريكا', region: 'أمريكا الشمالية' },
    ru: { name: 'США', region: 'Северная Америка' },
    de: { name: 'USA', region: 'Nordamerika' },
  },
  canada: {
    ar: { name: 'كندا', region: 'تورنتو ومونتريال' },
    ru: { name: 'Канада', region: 'Торонто и Монреаль' },
    de: { name: 'Kanada', region: 'Toronto & Montreal' },
  },
  uae: {
    ar: { name: 'الإمارات', region: 'دول مجلس التعاون الخليجي' },
    ru: { name: 'ОАЭ', region: 'Регион Персидского залива' },
    de: { name: 'VAE', region: 'Golfregion (GCC)' },
  },
  kuwait: {
    ar: { name: 'الكويت', region: 'شريك تجاري في الخليج' },
    ru: { name: 'Кувейт', region: 'Партнёр в Заливе' },
    de: { name: 'Kuwait', region: 'Golf-Partnermarkt' },
  },
  iraq: {
    ar: { name: 'العراق', region: 'الممر التجاري الإقليمي' },
    ru: { name: 'Ирак', region: 'Региональный коридор' },
    de: { name: 'Irak', region: 'Regionalkorridor' },
  },
};

export function getOriginLabel(lang: Lang): string {
  if (lang === 'fa') return 'تهران • ایران';
  if (lang === 'en') return 'Tehran • Iran';
  return EXTRA_ORIGIN[lang];
}

export function getMarketLabel(market: ExportMarket, lang: Lang): { name: string; region: string } {
  if (lang === 'fa') return { name: market.fa, region: market.regionFa };
  if (lang === 'en') return { name: market.en, region: market.regionEn };
  return EXTRA_MARKETS[market.id]?.[lang] ?? { name: market.en, region: market.regionEn };
}

// 2. Categories (11 categories)
const EXTRA_CATEGORIES: Record<CategoryId, Record<ExtraLang, string>> = {
  kashk: { ar: 'كشك سائل مبستر', ru: 'Жидкий кашк', de: 'Flüssiger Kashk' },
  kashkam: { ar: 'كشكام مقرمش', ru: 'Снэки Кашкам', de: 'Kashkam-Snacks' },
  'lime-juice': { ar: 'عصير الليمون', ru: 'Сок лайма', de: 'Limettensaft' },
  pomegranate: { ar: 'دبس وصلصة الرمان', ru: 'Гранатовая паста', de: 'Granatapfelmark' },
  'herbal-extracts': { ar: 'المقطرات العشبية', ru: 'Травяные гидролаты', de: 'Kräuterdestillate' },
  'sour-grape': { ar: 'عصير الحصرم', ru: 'Сок незрелого винограда', de: 'Verjus (Saure Traube)' },
  vinegar: { ar: 'خل طبيعي', ru: 'Натуральный уксус', de: 'Natürlicher Essig' },
  syrup: { ar: 'شراب السكنجبين', ru: 'Сироп Секанджабин', de: 'Sekanjabin-Sirup' },
  'canned-food': { ar: 'أطعمة معلبة', ru: 'Консервы и блюда', de: 'Tafelfertige Konserven' },
  reshte: { ar: 'شعيرية الآش والأرز', ru: 'Лапша Реште', de: 'Reshte-Suppennudeln' },
  'animal-oil': { ar: 'سمن حيواني نقي', ru: 'Топлёное масло Гхи', de: 'Reines Butterschmalz' },
};

export function getCategoryLabel(cat: CategoryMeta, lang: Lang): string {
  if (lang === 'fa') return cat.fa;
  if (lang === 'en') return cat.en;
  return EXTRA_CATEGORIES[cat.id]?.[lang] ?? cat.en;
}

export function getCategoryNameById(id: CategoryId, lang: Lang): string {
  if (lang === 'ar' || lang === 'ru' || lang === 'de') {
    return EXTRA_CATEGORIES[id]?.[lang] ?? id;
  }
  return id;
}

// 3. Products (All 37 products concise native names & packaging descriptors)
const EXTRA_PRODUCTS: Record<string, Record<ExtraLang, { name: string; pkg: string }>> = {
  'kashk-glass-470': {
    ar: { name: 'كشك تقليدي زجاجي 470 جم', pkg: 'مرطبان زجاجي مفرغ الهواء' },
    ru: { name: 'Традиционный кашк, стекло 470 г', pkg: 'Вакуумная стеклянная банка' },
    de: { name: 'Traditioneller Kashk — Glas 470 g', pkg: 'Vakuum-Klarglas' },
  },
  'kashk-glass-230': {
    ar: { name: 'كشك تقليدي زجاجي 230 جم', pkg: 'مرطبان زجاجي مدمج' },
    ru: { name: 'Традиционный кашк, стекло 230 г', pkg: 'Компактное стекло' },
    de: { name: 'Traditioneller Kashk — Glas 230 g', pkg: 'Kompaktglas' },
  },
  'kashk-glass-650': {
    ar: { name: 'كشك عائلي زجاجي 650 جم', pkg: 'مرطبان عائلي كبير' },
    ru: { name: 'Семейный кашк, стекло 650 г', pkg: 'Большая семейная банка' },
    de: { name: 'Familien-Kashk — Glas 650 g', pkg: 'Großes Familienglas' },
  },
  'kashk-flavored-230': {
    ar: { name: 'كشك منكّه بالنعناع والثوم 230 جم', pkg: 'زجاج محكم الإغلاق' },
    ru: { name: 'Кашк с мятой и чесноком 230 г', pkg: 'Герметичная банка' },
    de: { name: 'Kashk mit Minze & Knoblauch 230 g', pkg: 'Aromaschutz-Glas' },
  },
  'kashk-asan-450': {
    ar: { name: 'كشك عبوة سهلة العصر 450 جم', pkg: 'عبوة مرنة للتزيين' },
    ru: { name: 'Кашк в мягкой упаковке 450 г', pkg: 'Гибкий дой-пак' },
    de: { name: 'Kashk im Easy-Pack 450 g', pkg: 'Flexibler Spenderbeutel' },
  },
  'kashk-cup-460': {
    ar: { name: 'كشك في كوب المائدة 460 جم', pkg: 'كوب محكم الغلق' },
    ru: { name: 'Кашк в стакане 460 г', pkg: 'Пищевой контейнер с крышкой' },
    de: { name: 'Kashk im Tischbecher 460 g', pkg: 'Wiederverschließbarer Becher' },
  },
  'kashkam-classic-25': {
    ar: { name: 'كشكام كلاسيك — عبوة 25 جم', pkg: 'كيس مقرمش فردي' },
    ru: { name: 'Кашкам Классик — снэк 25 г', pkg: 'Порционная хрустящая пачка' },
    de: { name: 'Kashkam Klassik — Snackpack 25 g', pkg: 'Knuspriger Einzelbeutel' },
  },
  'kashkam-qareh-25': {
    ar: { name: 'كشكام قره قروت الحامض 25 جم', pkg: 'كيس مقرمش فردي' },
    ru: { name: 'Кашкам Каракурт (кисло-пряный) 25 г', pkg: 'Порционная хрустящая пачка' },
    de: { name: 'Kashkam Qareh-Qorot — 25 g', pkg: 'Knuspriger Einzelbeutel' },
  },
  'kashkam-mousir-25': {
    ar: { name: 'كشكام بالثوم البري (موسير) 25 جم', pkg: 'كيس مقرمش فردي' },
    ru: { name: 'Кашкам с горным луком Мусир 25 г', pkg: 'Порционная хрустящая пачка' },
    de: { name: 'Kashkam Bergschalotte (Mousir) 25 g', pkg: 'Knuspriger Einzelbeutel' },
  },
  'kashkam-cheddar-25': {
    ar: { name: 'كشكام بجبنة الشيدر 25 جم', pkg: 'كيس مقرمش فردي' },
    ru: { name: 'Кашкам со вкусом сыра Чеддер 25 г', pkg: 'Порционная хрустящая пачка' },
    de: { name: 'Kashkam Cheddar-Käse 25 g', pkg: 'Knuspriger Einzelbeutel' },
  },
  'kashkam-chili-25': {
    ar: { name: 'كشكام بالفلفل الحار (تشيلي) 25 جم', pkg: 'كيس مقرمش فردي' },
    ru: { name: 'Кашкам Острый Чили 25 г', pkg: 'Порционная хрустящая пачка' },
    de: { name: 'Kashkam Chili Scharf 25 g', pkg: 'Knuspriger Einzelbeutel' },
  },
  'kashkam-cylinder-85-130': {
    ar: { name: 'كشكام أسطواني للضيافة 85 و130 جم', pkg: 'عبوة أسطوانية فاخرة' },
    ru: { name: 'Кашкам в цилиндре 85 и 130 г', pkg: 'Удобная туба с крышкой' },
    de: { name: 'Kashkam Zylinderdose (85 g & 130 g)', pkg: 'Wiederverschließbare Dose' },
  },
  'lime-glass-500': {
    ar: { name: 'عصير ليمون طبيعي زجاجي 500 جم', pkg: 'قارورة زجاجية فاخرة' },
    ru: { name: 'Натуральный сок лайма, стекло 500 г', pkg: 'Стеклянная бутылка' },
    de: { name: 'Natürlicher Limettensaft — Glas 500 g', pkg: 'Schlanke Glasflasche' },
  },
  'lime-glass-260': {
    ar: { name: 'عصير ليمون طبيعي زجاجي 260 جم', pkg: 'قارورة زجاجية للمائدة' },
    ru: { name: 'Натуральный сок лайма, стекло 260 г', pkg: 'Настольная бутылка' },
    de: { name: 'Natürlicher Limettensaft — Glas 260 g', pkg: 'Tisch-Glasflasche' },
  },
  'lime-pet-910': {
    ar: { name: 'عصير ليمون طبيعي 910 جم', pkg: 'عبوة عائلية قياسية' },
    ru: { name: 'Натуральный сок лайма 910 г', pkg: 'Семейная бутылка' },
    de: { name: 'Natürlicher Limettensaft — 910 g', pkg: 'Familienflasche' },
  },
  'lime-pet-1500': {
    ar: { name: 'عصير ليمون عائلي 1500 جم', pkg: 'عبوة 1.5 لتر اقتصادية' },
    ru: { name: 'Сок лайма семейный 1500 г', pkg: 'Бутылка ПЭТ 1.5 л' },
    de: { name: 'Limettensaft — Familiengröße 1500 g', pkg: 'PET-Flasche 1,5 L' },
  },
  'lime-gallon-4000': {
    ar: { name: 'عصير ليمون للمطاعم 4000 مل', pkg: 'جالون الضيافة والمطاعم' },
    ru: { name: 'Сок лайма HoReCa 4000 мл', pkg: 'Канистра для ресторанов' },
    de: { name: 'Limettensaft — Gastro-Kanister 4000 ml', pkg: 'Gastronomie-Kanister' },
  },
  'lime-sachet-10': {
    ar: { name: 'ساشيه عصير ليمون فردي 10 جم', pkg: 'ظرف صحي للاستعمال الفردي' },
    ru: { name: 'Порционное саше лайма 10 г', pkg: 'Гигиеническое саше' },
    de: { name: 'Einzel-Sachet Limettensaft 10 g', pkg: 'Hygienischer Portionsbeutel' },
  },
  'sour-grape-500': {
    ar: { name: 'عصير الحصرم الطبيعي زجاجي 500 جم', pkg: 'قارورة زجاجية' },
    ru: { name: 'Натуральный вержус (сок незрелого винограда) 500 г', pkg: 'Стеклянная бутылка' },
    de: { name: 'Natürlicher Verjus (Saure Traube) 500 g', pkg: 'Glasflasche' },
  },
  'sour-grape-250': {
    ar: { name: 'عصير الحصرم الطبيعي 250 جم', pkg: 'قارورة مائدة مدمجة' },
    ru: { name: 'Вержус компактный 250 г', pkg: 'Настольная стеклянная бутылка' },
    de: { name: 'Verjus Kompaktflasche 250 g', pkg: 'Kleine Tischflasche' },
  },
  'pomegranate-paste-350': {
    ar: { name: 'دبس الرمان النقي زجاجي 350 جم', pkg: 'قارورة زجاجية كلاسيكية' },
    ru: { name: 'Чистая гранатовая паста 350 г', pkg: 'Классическая стеклянная бутылка' },
    de: { name: 'Reines Granatapfelmark — Glas 350 g', pkg: 'Klassische Glasflasche' },
  },
  'pomegranate-paste-285': {
    ar: { name: 'دبس الرمان النقي زجاجي 285 جم', pkg: 'مرطبان زجاجي وكيوم' },
    ru: { name: 'Чистая гранатовая паста 285 г', pkg: 'Вакуумное стекло' },
    de: { name: 'Reines Granatapfelmark — Glas 285 g', pkg: 'Vakuum-Glas' },
  },
  'pomegranate-sauce': {
    ar: { name: 'صلصة الرمان للسلطات 300 جم', pkg: 'عبوة سكويز للتزيين' },
    ru: { name: 'Гранатовый соус для салатов 300 г', pkg: 'Бутылка с дозатором' },
    de: { name: 'Granatapfel-Würzsauce 300 g', pkg: 'Dosierflasche' },
  },
  'rosewater-glass-490': {
    ar: { name: 'ماء الورد الإيراني النقي 490 جم', pkg: 'قارورة زجاجية للروائح' },
    ru: { name: 'Натуральная розовая вода, стекло 490 г', pkg: 'Стеклянная бутылка' },
    de: { name: 'Reines Damaszener Rosenwasser 490 g', pkg: 'Aromaschutz-Glas' },
  },
  'mint-glass-490': {
    ar: { name: 'مقطر النعناع الطبيعي زجاجي 490 جم', pkg: 'قارورة زجاجية' },
    ru: { name: 'Мятный гидролат, стекло 490 г', pkg: 'Стеклянная бутылка' },
    de: { name: 'Reines Minzdestillat — Glas 490 g', pkg: 'Glasflasche' },
  },
  'chicory-900': {
    ar: { name: 'مقطر الهندباء (كاسني) 900 جم', pkg: 'عبوة عائلية' },
    ru: { name: 'Гидролат цикория 900 г', pkg: 'Семейная бутылка' },
    de: { name: 'Zichoriendestillat 900 g', pkg: 'Familienflasche' },
  },
  'willow-900': {
    ar: { name: 'مقطر زهر الصفصاف (بيدمشك) 900 جم', pkg: 'عبوة عائلية' },
    ru: { name: 'Гидролат цветков ивы (Бидмешк) 900 г', pkg: 'Семейная бутылка' },
    de: { name: 'Weidenblütendestillat (Bidmeshk) 900 g', pkg: 'Familienflasche' },
  },
  'sekanjabin-syrup': {
    ar: { name: 'شراب السكنجبين التقليدي 750 جم', pkg: 'زجاجة التقديم الفاخرة' },
    ru: { name: 'Традиционный сироп Секанджабин 750 г', pkg: 'Премиум-бутылка' },
    de: { name: 'Traditioneller Sekanjabin-Sirup 750 g', pkg: 'Servierflasche' },
  },
  'apple-vinegar-280': {
    ar: { name: 'خل التفاح الطبيعي المخمر 280 جم', pkg: 'قارورة زجاجية' },
    ru: { name: 'Натуральный яблочный уксус 280 г', pkg: 'Стеклянная бутылка' },
    de: { name: 'Natürlicher Apfelessig 280 g', pkg: 'Glasflasche' },
  },
  'red-vinegar-470': {
    ar: { name: 'خل العنب الأحمر 470 جم', pkg: 'زجاجة كلاسيكية' },
    ru: { name: 'Красный винный уксус 470 г', pkg: 'Классическая бутылка' },
    de: { name: 'Roter Traubenessig 470 g', pkg: 'Klassische Flasche' },
  },
  'white-vinegar-470': {
    ar: { name: 'خل أبيض نقي 470 جم', pkg: 'زجاجة قياسية' },
    ru: { name: 'Чистый белый уксус 470 г', pkg: 'Стандартная бутылка' },
    de: { name: 'Reiner Weißweinessig 470 g', pkg: 'Standardflasche' },
  },
  'canned-beans-mushroom': {
    ar: { name: 'فاصوليا مع الفطر جاهزة للأكل 380 جم', pkg: 'علبة سهلة الفتح' },
    ru: { name: 'Фасоль с грибами (консервы) 380 г', pkg: 'Банка с ключом' },
    de: { name: 'Bohnen mit Champignons (Konserve) 380 g', pkg: 'Easy-Open-Dose' },
  },
  'canned-eggplant': {
    ar: { name: 'خوراك الباذنجان الإيراني 380 جم', pkg: 'علبة سهلة الفتح' },
    ru: { name: 'Тушёные баклажаны 380 г', pkg: 'Банка с ключом' },
    de: { name: 'Geschmorte Auberginen (Konserve) 380 g', pkg: 'Easy-Open-Dose' },
  },
  'canned-pasta-sauce': {
    ar: { name: 'صلصة المكرونة الإيرانية الغنية 380 جم', pkg: 'علبة سهلة الفتح' },
    ru: { name: 'Соус для пасты домашний 380 г', pkg: 'Банка с ключом' },
    de: { name: 'Herzhafte Pastasauce (Konserve) 380 g', pkg: 'Easy-Open-Dose' },
  },
  'canned-sweet-corn': {
    ar: { name: 'ذرة حلوة ذهبية 340 جم', pkg: 'علبة سهلة الفتح' },
    ru: { name: 'Сладкая кукуруза в зёрнах 340 г', pkg: 'Банка с ключом' },
    de: { name: 'Zuckermais-Körner (Konserve) 340 g', pkg: 'Easy-Open-Dose' },
  },
  'reshte-aush': {
    ar: { name: 'شعيرية الآش التقليدية 500 جم', pkg: 'عبوة محكمة الغلق' },
    ru: { name: 'Традиционная лапша Реште для Аш 500 г', pkg: 'Герметичная коробка' },
    de: { name: 'Traditionelle Reshte-Suppennudeln 500 g', pkg: 'Frischhaltepackung' },
  },
  'animal-oil': {
    ar: { name: 'سمن حيواني نقي تقليدي 450 جم', pkg: 'عبوة محكمة' },
    ru: { name: 'Натуральное топлёное масло Гхи 450 г', pkg: 'Герметичная банка' },
    de: { name: 'Reines Weide-Butterschmalz (Ghee) 450 g', pkg: 'Aromaschutz-Dose' },
  },
};

const CONCISE_VARIANT_LABELS: Record<string, Record<Lang, string>> = {
  'kashk-glass-470': {
    fa: 'شیشه‌ای کلاسیک',
    en: 'Classic Glass',
    ar: 'زجاجي كلاسيكي',
    ru: 'Классика стекло',
    de: 'Klassik-Glas',
  },
  'kashk-glass-230': {
    fa: 'شیشه‌ای کوچک',
    en: 'Compact Glass',
    ar: 'زجاجي مدمج',
    ru: 'Компакт стекло',
    de: 'Kompaktglas',
  },
  'kashk-glass-650': {
    fa: 'شیشه‌ای خانواده',
    en: 'Family Glass',
    ar: 'زجاجي عائلي',
    ru: 'Семейная банка',
    de: 'Familienglas',
  },
  'kashk-flavored-230': {
    fa: 'طعم‌دار نعنا و سیر',
    en: 'Mint & Garlic',
    ar: 'بالنعناع والثوم',
    ru: 'Мята и чеснок',
    de: 'Minze & Knoblauch',
  },
  'kashk-asan-450': {
    fa: 'پاکت آسان‌پک',
    en: 'Asan Easy-Pack',
    ar: 'عبوة سهلة العصر',
    ru: 'Мягкий дой-пак',
    de: 'Easy-Pack Beutel',
  },
  'kashk-cup-460': {
    fa: 'لیوانی رومیزی',
    en: 'Table Tub Cup',
    ar: 'كوب المائدة',
    ru: 'Стакан с крышкой',
    de: 'Tischbecher',
  },
  'kashkam-classic-25': {
    fa: 'کشکام کلاسیک',
    en: 'Classic Flavor',
    ar: 'كلاسيك أصيل',
    ru: 'Классический',
    de: 'Klassik',
  },
  'kashkam-qareh-25': {
    fa: 'طعم قره‌قروت',
    en: 'Qareh-Qorot',
    ar: 'قره قروت حامض',
    ru: 'Каракурт',
    de: 'Qareh-Qorot',
  },
  'kashkam-mousir-25': {
    fa: 'طعم موسیر',
    en: 'Persian Shallot',
    ar: 'بالموسير البري',
    ru: 'Горный лук',
    de: 'Bergschalotte',
  },
  'kashkam-cheddar-25': {
    fa: 'پنیر چدار',
    en: 'Cheddar Cheese',
    ar: 'جبنة الشيدر',
    ru: 'Сыр Чеддер',
    de: 'Cheddar-Käse',
  },
  'kashkam-chili-25': {
    fa: 'فلفل چیلی',
    en: 'Spicy Chili',
    ar: 'فلفل تشيلي',
    ru: 'Острый чили',
    de: 'Chili Scharf',
  },
  'kashkam-cylinder-85-130': {
    fa: 'استوانه‌ای مجلسی',
    en: 'Cylinder Jars',
    ar: 'عبوة أسطوانية',
    ru: 'Цилиндр-туба',
    de: 'Zylinderdose',
  },
  'lime-glass-500': {
    fa: 'شیشه‌ای کلاسیک',
    en: 'Flint Glass',
    ar: 'زجاجي كلاسيكي',
    ru: 'Стеклянная',
    de: 'Klassik-Glas',
  },
  'lime-glass-260': {
    fa: 'شیشه‌ای رومیزی',
    en: 'Tabletop Glass',
    ar: 'زجاجي للمائدة',
    ru: 'Настольная',
    de: 'Tischflasche',
  },
  'lime-pet-910': {
    fa: 'بطری استاندارد',
    en: 'Family Bottle',
    ar: 'عبوة قياسية',
    ru: 'Стандартная',
    de: 'Familienflasche',
  },
  'lime-pet-1500': {
    fa: 'خانواده ۱.۵ لیتری',
    en: '1.5L Economy',
    ar: 'عائلي 1.5 لتر',
    ru: 'Семейная 1.5 л',
    de: '1,5L Vorrat',
  },
  'lime-gallon-4000': {
    fa: 'گالن رستورانی',
    en: 'Chef Gallon',
    ar: 'جالون المطاعم',
    ru: 'Канистра HoReCa',
    de: 'Gastro-Kanister',
  },
  'lime-sachet-10': {
    fa: 'ساشه تک‌نفره',
    en: 'Single Sachet',
    ar: 'كيس فردي',
    ru: 'Саше 10 г',
    de: 'Einzelsachet',
  },
  'sour-grape-500': {
    fa: 'آبغوره شیشه‌ای',
    en: 'Verjuice Glass',
    ar: 'حصرم زجاجي',
    ru: 'Вержус стекло',
    de: 'Verjus-Glas',
  },
  'sour-grape-250': {
    fa: 'آبغوره رومیزی',
    en: 'Table Verjuice',
    ar: 'حصرم للمائدة',
    ru: 'Вержус малый',
    de: 'Tisch-Verjus',
  },
  'pomegranate-paste-350': {
    fa: 'رب انار بطری',
    en: 'Ruby Paste Bottle',
    ar: 'دبس رمان قارورة',
    ru: 'Паста бутылка',
    de: 'Granatapfelmark',
  },
  'pomegranate-paste-285': {
    fa: 'رب انار جار',
    en: 'Wide-Mouth Jar',
    ar: 'دبس رمان مرطبان',
    ru: 'Паста банка',
    de: 'Klassik-Glas',
  },
  'pomegranate-sauce': {
    fa: 'سس انار رومیزی',
    en: 'Pourable Sauce',
    ar: 'صلصة رمان',
    ru: 'Гранатовый соус',
    de: 'Granatapfelsauce',
  },
  'rosewater-glass-490': {
    fa: 'گلاب ناب سنتی',
    en: 'Pure Rosewater',
    ar: 'ماء ورد نقي',
    ru: 'Розовая вода',
    de: 'Rosenwasser',
  },
  'mint-glass-490': {
    fa: 'عرق نعنا خالص',
    en: 'Mint Distillate',
    ar: 'مقطر النعناع',
    ru: 'Гидролат мяты',
    de: 'Minzdestillat',
  },
  'chicory-900': {
    fa: 'عرق کاسنی',
    en: 'Chicory (Kasni)',
    ar: 'مقطر الهندباء',
    ru: 'Цикорий (Касни)',
    de: 'Zichorie',
  },
  'willow-900': {
    fa: 'عرق بیدمشک',
    en: 'Willow Blossom',
    ar: 'مقطر الصفصاف',
    ru: 'Ива (Бидмешк)',
    de: 'Weidenblüte',
  },
  'sekanjabin-syrup': {
    fa: 'شربت سکنجبین',
    en: 'Sekanjabin Syrup',
    ar: 'شراب السكنجبين',
    ru: 'Сироп Секанджабин',
    de: 'Sekanjabin-Sirup',
  },
  'apple-vinegar-280': {
    fa: 'سرکه سیب طبیعی',
    en: 'Apple Vinegar',
    ar: 'خل التفاح',
    ru: 'Яблочный уксус',
    de: 'Apfelessig',
  },
  'red-vinegar-470': {
    fa: 'سرکه انگور قرمز',
    en: 'Red Grape Vinegar',
    ar: 'خل العنب الأحمر',
    ru: 'Красный уксус',
    de: 'Rotweinessig',
  },
  'white-vinegar-470': {
    fa: 'سرکه سفید خالص',
    en: 'White Vinegar',
    ar: 'خل أبيض نقي',
    ru: 'Белый уксус',
    de: 'Weißer Essig',
  },
  'canned-beans-mushroom': {
    fa: 'خوراک لوبیا و قارچ',
    en: 'Beans & Mushroom',
    ar: 'فاصوليا بالفطر',
    ru: 'Фасоль с грибами',
    de: 'Bohnen & Pilze',
  },
  'canned-eggplant': {
    fa: 'خوراک بادمجان',
    en: 'Roasted Eggplant',
    ar: 'خوراك الباذنجان',
    ru: 'Баклажаны',
    de: 'Auberginen',
  },
  'canned-pasta-sauce': {
    fa: 'سس ماکارونی',
    en: 'Pasta Ragout',
    ar: 'صلصة المكرونة',
    ru: 'Соус для пасты',
    de: 'Pastasauce',
  },
  'canned-sweet-corn': {
    fa: 'ذرت شیرین طلایی',
    en: 'Golden Sweet Corn',
    ar: 'ذرة حلوة',
    ru: 'Сладкая кукуруза',
    de: 'Zuckermais',
  },
  'reshte-aush': {
    fa: 'رشته آش سنتی',
    en: 'Reshte Noodles',
    ar: 'شعيرية الآش',
    ru: 'Лапша Реште',
    de: 'Reshte-Nudeln',
  },
  'animal-oil': {
    fa: 'روغن حیوانی خالص',
    en: 'Pure Clarified Ghee',
    ar: 'سمن حيواني نقي',
    ru: 'Масло Гхи',
    de: 'Butterschmalz',
  },
};

export function getConciseVariantLabel(product: ProductItem, lang: Lang): string {
  return CONCISE_VARIANT_LABELS[product.id]?.[lang] ?? getProductText(product, lang).name;
}

export function getProductText(product: ProductItem, lang: Lang) {
  if (lang === 'fa') {
    return {
      name: product.nameFa,
      packaging: product.packagingFa,
      notes: product.notesFa,
      pairing: product.pairingFa,
    };
  }
  if (lang === 'en') {
    return {
      name: product.nameEn,
      packaging: product.packaging,
      notes: product.notesEn,
      pairing: product.pairingEn,
    };
  }
  const extra = EXTRA_PRODUCTS[product.id]?.[lang];
  return {
    name: extra?.name ?? product.nameEn,
    packaging: extra?.pkg ?? product.packaging,
    notes: product.notesEn,
    pairing: product.pairingEn,
  };
}

// 4. Showcase Chapters & Short Shelf Labels
export const CHAPTER_SHORT_LABELS_5L: Record<string, Record<Lang, string>> = {
  'section-kashk': {
    fa: 'کشک پاستوریزه',
    en: 'Liquid Kashk',
    ar: 'كشك سائل مبستر',
    ru: 'Жидкий кашк',
    de: 'Flüssig-Kashk',
  },
  'section-kashkam': {
    fa: 'کشکام ترد',
    en: 'Kashkam Crisps',
    ar: 'كشكام مقرمش',
    ru: 'Кашкам-чипсы',
    de: 'Kashkam-Chips',
  },
  'section-lime': {
    fa: 'آبلیمو و آبغوره',
    en: 'Lime & Verjuice',
    ar: 'الليمون والحصرم',
    ru: 'Лайм и вержус',
    de: 'Limette & Verjus',
  },
  'section-pomegranate': {
    fa: 'رب و سس انار',
    en: 'Pomegranate',
    ar: 'دبس وصلصة الرمان',
    ru: 'Гранатовая паста',
    de: 'Granatapfel',
  },
  'section-herbal': {
    fa: 'عرقیات و سرکه',
    en: 'Herbal & Vinegar',
    ar: 'مقطرات وخل',
    ru: 'Гидролаты и уксус',
    de: 'Kräuter & Essig',
  },
  'section-canned': {
    fa: 'کنسرو و رشته',
    en: 'Canned & Pantry',
    ar: 'معلبات وشعيرية',
    ru: 'Консервы и лапша',
    de: 'Konserven & Pasta',
  },
};

const EXTRA_CHAPTERS: Record<
  string,
  Record<ExtraLang, { eyebrow: string; title: string; story: string; ritualTitle: string; ritual: string }>
> = {
  'section-kashk': {
    ar: {
      eyebrow: 'كشك سائل مبستر • منذ 1980',
      title: 'كشك سمية السائل المبستر',
      story: 'أول منتج صناعي للكشك السائل المبستر بنكهة أصيلة وقوام مخملي خالٍ من المواد الحافظة.',
      ritualTitle: 'توصية التقديم',
      ritual: 'مثالي فوق أطباق الآش الساخنة وكشك الباذنجان مع النعناع والثوم.',
    },
    ru: {
      eyebrow: 'ПАСТЕРИЗОВАННЫЙ КАШК • С 1980',
      title: 'Жидкий пастеризованный кашк',
      story: 'Первый в Иране промышленный пастеризованный кашк с густой кремовой текстурой без консервантов.',
      ritualTitle: 'Совет шеф-повара',
      ritual: 'Идеально для классического супа Аш Реште и закуски из запечённых баклажанов.',
    },
    de: {
      eyebrow: 'PASTEURISIERTER KASHK • SEIT 1980',
      title: 'Pasteurisierter Flüssig-Kashk',
      story: 'Irans erster industriell pasteurisierter Kashk mit samtiger Konsistenz ohne Konservierungsstoffe.',
      ritualTitle: 'Servierempfehlung',
      ritual: 'Perfekt für Ash Reshteh, geschmorte Auberginen und würzige Kräuter-Dips.',
    },
  },
  'section-kashkam': {
    ar: {
      eyebrow: 'أول وجبة كشك مقرمشة',
      title: 'كشكام — رقائق الكشك المقرمشة',
      story: 'شرائح كشك جافة مقرمشة تحتوي على 15 ضعف بروتين و4 أضعاف كالسيوم الحليب بدون زيت قلي.',
      ritualTitle: 'وجبة صحية يومية',
      ritual: 'بديل مثالي للرقائق المقلية في المدارس والرياضة وجلسات الضيافة.',
    },
    ru: {
      eyebrow: 'ПЕРВЫЕ ХРУСТЯЩИЕ ЧИПСЫ ИЗ КАШКА',
      title: 'Кашкам — белковые хрустящие пластинки',
      story: 'В 15 раз больше белка и в 4 раза больше кальция, чем в молоке, без капли масла для жарки.',
      ritualTitle: 'Умный перекус',
      ritual: 'Здоровая альтернатива картофельным чипсам для школы, спорта и чаепития.',
    },
    de: {
      eyebrow: 'INNOVATIVER PROTEIN-SNACK',
      title: 'Kashkam — Knusprige Kashk-Chips',
      story: '15× mehr Eiweiß und 4× mehr Kalzium als Milch — hauchdünn getrocknet ohne Frittieröl.',
      ritualTitle: 'Smarter Genuss',
      ritual: 'Die nährstoffreiche Alternative zu Kartoffelchips für Schule, Sport und Büro.',
    },
  },
  'section-lime': {
    ar: {
      eyebrow: 'خط التأسيس عام 1980',
      title: 'عصير الليمون والحصرم الطبيعي',
      story: 'عصير الليمون الطبيعي وعصير الحصرم الأخضر في عبوات تحافظ على العطر الطازج.',
      ritualTitle: 'توصية الشيف',
      ritual: 'مكون أساسي لتتبيل المشاوي، السلطة الشيرازية والمشروبات المنعشة.',
    },
    ru: {
      eyebrow: 'ЛИНИЯ ОСНОВАНИЯ С 1980 ГОДА',
      title: 'Натуральный сок лайма и вержус',
      story: 'Ароматный цитрусовый сок и сок незрелого винограда в защитном стекле и семейных бутылках.',
      ritualTitle: 'Совет шеф-повара',
      ritual: 'Незаменим для шафранового маринада и свежего салата Ширази.',
    },
    de: {
      eyebrow: 'GRÜNDUNGSLINIE SEIT 1980',
      title: 'Natürlicher Limettensaft & Verjus',
      story: 'Erntefrisch gepresst in aromaschützenden Glasflaschen, Familienformaten und Portionsbeuteln.',
      ritualTitle: 'Servierempfehlung',
      ritual: 'Ideal für Safran-Marinaden, feine Schmorgerichte und frische Salate.',
    },
  },
  'section-pomegranate': {
    ar: {
      eyebrow: 'دبس الرمان الياقوتي',
      title: 'دبس وصلصة الرمان النقية',
      story: 'دبس رمان مركز بلون ياقوتي وتوازن مثالي بين الحموضة والحلاوة لإثراء الأطباق.',
      ritualTitle: 'توصية الشيف',
      ritual: 'سر الطعم الأصيل في يخنة الفسنجان والزيتون المتبل والمشاوي.',
    },
    ru: {
      eyebrow: 'РУБИНОВЫЙ ГРАНАТОВЫЙ КОНЦЕНТРАТ',
      title: 'Чистая гранатовая паста и соус',
      story: 'Насыщенная гранатовая паста с идеальным кисло-сладким балансом для рагу и салатов.',
      ritualTitle: 'Совет шеф-повара',
      ritual: 'Секрет настоящего орехового рагу Фесенджан и глазированных блюд.',
    },
    de: {
      eyebrow: 'RUBINROTE REDUKTION',
      title: 'Reines Granatapfelmark & Würzsauce',
      story: 'Ausgewogen süß-herb reduziert für tiefdunkle Saucen, Eintöpfe und feine Dressings.',
      ritualTitle: 'Servierempfehlung',
      ritual: 'Unverzichtbar für klassisches Fesenjan-Walnussragout und Salate.',
    },
  },
  'section-herbal': {
    ar: {
      eyebrow: 'عطور البساتين الإيرانية',
      title: 'المقطرات العشبية، السكنجبين والخل',
      story: 'ماء الورد والنعناع المقطر بالبخار إلى جانب شراب السكنجبين التقليدي والخل الطبيعي المخمر.',
      ritualTitle: 'توصية الشيف',
      ritual: 'شراب سكنجبين مثلج مع الخس الطازج أو ماء الورد في الحلويات الفاخرة.',
    },
    ru: {
      eyebrow: 'РАСТИТЕЛЬНЫЕ ДИСТИЛЛЯТЫ И СИРОПЫ',
      title: 'Гидролаты, Секанджабин и уксус',
      story: 'Розовая вода, мята, цикорий и традиционный мятный сироп Секанджабин рядом с натуральными уксусами.',
      ritualTitle: 'Совет шеф-повара',
      ritual: 'Подавайте охлаждённый Секанджабин или используйте розовую воду для десертов.',
    },
    de: {
      eyebrow: 'BOTANISCHE DESTILLATE & ESSIGE',
      title: 'Kräuterdestillate, Sirup & Essig',
      story: 'Schonend dampfdestilliertes Rosen- und Minzwasser, Sekanjabin-Sirup und reiner Gärungsessig.',
      ritualTitle: 'Servierempfehlung',
      ritual: 'Verfeinert feine Süßspeisen, Erfrischungsgetränke und knackige Salate.',
    },
  },
  'section-canned': {
    ar: {
      eyebrow: 'وجبات تقليدية سريعة',
      title: 'المعلبات، شعيرية الآش والسمن الحيواني',
      story: 'أطباق جاهزة في علب سهلة الفتح وشعيرية متماسكة وسمن حيواني نقي للطهي الأصيل.',
      ritualTitle: 'توصية الشيف',
      ritual: 'امزج معلب الباذنجان مع كشك سمية لإعداد طبق تقليدي في دقائق.',
    },
    ru: {
      eyebrow: 'ГОТОВЫЕ БЛЮДА И БАКАЛЕЯ',
      title: 'Консервы, лапша Реште и масло Гхи',
      story: 'Готовые блюда в удобных банках с ключом, плотная суповая лапша и ароматное топлёное масло.',
      ritualTitle: 'Совет шеф-повара',
      ritual: 'Сочетайте консервированные баклажаны напрямую с жидким кашком Somayeh.',
    },
    de: {
      eyebrow: 'TAFELFERTIGE KÜCHENKLASSIKER',
      title: 'Konserven, Reshte-Nudeln & Ghee',
      story: 'Fertig gegarte Gerichte in Easy-Open-Dosen, kochfeste Suppennudeln und reines Butterschmalz.',
      ritualTitle: 'Servierempfehlung',
      ritual: 'Kombinieren Sie unsere geschmorten Auberginen direkt mit Somayeh Kashk.',
    },
  },
};

export function getChapterText(ch: ShowcaseChapter, lang: Lang) {
  if (lang === 'fa') {
    return {
      eyebrow: ch.eyebrowFa,
      title: ch.titleFa,
      story: ch.storyFa,
      highlights: ch.highlightsFa,
      ritualTitle: ch.ritualTitleFa,
      ritual: ch.ritualFa,
    };
  }
  if (lang === 'en') {
    return {
      eyebrow: ch.eyebrowEn,
      title: ch.titleEn,
      story: ch.storyEn,
      highlights: ch.highlightsEn,
      ritualTitle: ch.ritualTitleEn,
      ritual: ch.ritualEn,
    };
  }
  const ex = EXTRA_CHAPTERS[ch.id]?.[lang];
  return {
    eyebrow: ex?.eyebrow ?? ch.eyebrowEn,
    title: ex?.title ?? ch.titleEn,
    story: ex?.story ?? ch.storyEn,
    highlights: ch.highlightsEn,
    ritualTitle: ex?.ritualTitle ?? ch.ritualTitleEn,
    ritual: ex?.ritual ?? ch.ritualEn,
  };
}

// 5. Shared UI Page Strings across all subpages & components
export const PAGES_I18N: Record<
  Lang,
  {
    backHome: string;
    rotateView: string;
    spinGlobe: string;
    detailsBtn: string;
    globeOriginBadge: string;
    globeBottomText: string;
    galleryHeroBtn: string;
    recipesHeroBtn: string;
    catalogBannerSub: string;
    browseCatalogBtn: string;
    availablePacksLabel: string;
    catalogSubBadge: (count: string, cats: string) => string;
    catalogTitlePre: string;
    catalogTitleGrad: string;
    catalogDesc: string;
    catalogEmptyTitle: string;
    catalogEmptySub: string;
    catalogShowAll: string;
    clearSearch: string;
    recipesBtnText: string;
    recipesBtnSub: string;
    recipesTopBadge: string;
    recipesTitlePre: string;
    recipesTitleGrad: string;
    recipesDesc: string;
    recipesSearchPlaceholder: string;
    recipesSignatureBadge: string;
    recipesArchiveEyebrow: string;
    recipesArchiveTitle: string;
    recipesArchiveBtn: string;
    recipesPrev: string;
    recipesNext: string;
    recipesOfficialBtn: string;
    recipeFilters: Record<'all' | 'kashk' | 'pomegranate' | 'lime-herbal' | 'vinegar-canned', string>;
    wikiTopBadge: string;
    wikiTitlePre: string;
    wikiTitleGrad: string;
    wikiDesc: string;
    wikiSearchPlaceholder: string;
    wikiFeaturedBadge: string;
    wikiReadFull: string;
    wikiReadMore: string;
    wikiKeyTakeaways: string;
    wikiRelatedProducts: string;
    wikiPrev: string;
    wikiNext: string;
    wikiOfficialBtn: string;
    wikiEmpty: string;
    wikiShowAll: string;
    wikiFilters: Record<'all' | 'kashk-kashkam' | 'health' | 'condiments', string>;
    newsTopBadge: string;
    newsTitlePre: string;
    newsTitleGrad: string;
    newsDesc: string;
    newsFeaturedBadge: string;
    newsVideoBadge: string;
    newsWatchRead: string;
    newsReadMore: string;
    newsWatchShort: string;
    newsReadInterview: string;
    newsPrev: string;
    newsNext: string;
    newsOfficialBtn: string;
    newsFilters: Record<'all' | 'news' | 'campaigns' | 'interviews', string>;
    aboutHistoryJump: string;
    aboutCharterJump: string;
    aboutAwardsJump: string;
    aboutTitlePre: string;
    aboutTitleGrad: string;
    aboutKpiYearNum: string;
    aboutKpiYearLabel: string;
    aboutKpiAreaNum: string;
    aboutKpiAreaLabel: string;
    aboutKpiExportNum: string;
    aboutKpiExportLabel: string;
    aboutKpiAwardsNum: string;
    aboutKpiAwardsLabel: string;
    aboutHistoryPill: string;
    aboutHistoryTitle: string;
    aboutExportTitle: string;
    aboutCharterEyebrow: string;
    aboutCharterTitle: string;
    aboutMissionLabel: string;
    aboutVisionLabel: string;
    aboutIsoAligned: string;
    aboutValuesLabel: string;
    aboutGoalsLabel: string;
    aboutCapitalPill: string;
    aboutCapitalNote: string;
    aboutAwardsEyebrow: string;
    aboutAwardsTitle: string;
    aboutAwardsDesc: string;
    aboutAwardsAll: string;
    aboutAwardsCerts: string;
    aboutAwardsHonors: string;
    aboutPrevCert: string;
    aboutNextCert: string;
    careersTopBadge: string;
    careersTitlePre: string;
    careersTitleGrad: string;
    careersDesc: string;
    careersSubmitGeneralBtn: string;
    careersFilterAll: string;
    careersFilterSafadasht: string;
    careersFilterTehran: string;
    careersOfficialPortal: string;
    careersApplyBtn: string;
    careersPortalBtn: string;
    careersPoolEyebrow: string;
    careersPoolTitle: string;
    careersPoolDesc: string;
    careersPoolBtn: string;
    careersFormBadge: string;
    careersFormApplyTitle: string;
    careersFormGeneralTitle: string;
    careersFormSuccessTitle: string;
    careersFormSuccessDesc: string;
    careersFormContinueBtn: string;
    careersFormFullName: string;
    careersFormMobile: string;
    careersFormEmail: string;
    careersFormPosition: string;
    careersFormGeneralOption: string;
    careersFormEducation: string;
    careersFormExperience: string;
    careersFormSummary: string;
    careersFormSubmitBtn: string;
    careersFormErr: string;
    kashkCardTags: [string, string, string];
    kashkamDetailsBtn: string;
    contactPostal: string;
    contactSalesPrefix: string;
    contactRepsPrefix: string;
    itemCountUnit: (n: string) => string;
  }
> = {
  fa: {
    backHome: 'بازگشت به صفحه اصلی',
    rotateView: 'نمایش زاویه کامل محصول',
    spinGlobe: 'چرخش نقشه صادرات',
    detailsBtn: 'مشخصات محصول',
    globeOriginBadge: 'مبدا: صفادشت، تهران ← ۷ مقصد جهانی',
    globeBottomText: 'ارسال منظم به اروپا، آمریکای شمالی و خلیج فارس',
    galleryHeroBtn: 'مشاهده جزئیات',
    recipesHeroBtn: 'آشپزی با محصولات سمیه',
    catalogBannerSub:
      'تمامی وزن‌ها، بسته‌بندی‌ها و محصولات سمیه را با فیلتر دسته‌بندی و جست‌وجوی سریع مشاهده کنید.',
    browseCatalogBtn: 'مشاهده فهرست کامل محصولات',
    availablePacksLabel: 'بسته‌بندی‌ها و وزن‌های این خانواده:',
    catalogSubBadge: (count, cats) => `سبد کامل محصولات سمیه • ${count} محصول در ${cats} گروه`,
    catalogTitlePre: 'فهرست کامل ',
    catalogTitleGrad: 'محصولات سمیه',
    catalogDesc:
      'از کشک پاستوریزه و اسنک پروتئینی کشکام تا آبلیمو، رب انار، عرقیات گیاهی و کنسروجات اصیل؛ محصول دلخواه را جست‌وجو یا بر اساس دسته‌بندی انتخاب کنید.',
    catalogEmptyTitle: 'محصولی با این مشخصات پیدا نشد.',
    catalogEmptySub: 'عبارت جست‌وجو را تغییر دهید یا فیلترها را بازنشانی کنید.',
    catalogShowAll: 'نمایش همه محصولات',
    clearSearch: 'پاک کردن جست‌وجو',
    recipesBtnText: 'آشپزی با محصولات سمیه',
    recipesBtnSub: '۱۵ دستورپخت برگزیده سرآشپز با محصولات سمیه',
    recipesTopBadge: 'مجله سرآشپز سمیه • دستورپخت‌های اصیل و فوری',
    recipesTitlePre: 'آشپزی با ',
    recipesTitleGrad: 'محصولات سمیه',
    recipesDesc:
      'مجموعه‌ای از خوشمزه‌ترین دستورپخت‌های سنتی، فینگرفودها، سالادها و دسرهای ایرانی برگرفته از بخش سرآشپز وب‌سایت سمیه؛ روی هر غذا کلیک کنید تا طرز تهیه و محصولات مرتبط آن را ببینید.',
    recipesSearchPlaceholder: 'جست‌وجوی نام غذا یا چاشنی سمیه...',
    recipesSignatureBadge: 'انتخاب ویژه سرآشپز',
    recipesArchiveEyebrow: 'آرشیو سرآشپز سمیه',
    recipesArchiveTitle: 'آرشیو کامل ویدئوهای آشپزی در وب‌سایت رسمی سمیه',
    recipesArchiveBtn: 'مشاهده صفحه سرآشپز سمیه',
    recipesPrev: 'دستور قبلی',
    recipesNext: 'دستور بعدی',
    recipesOfficialBtn: 'مشاهده در سایت رسمی سمیه',
    recipeFilters: {
      all: 'همه دستورپخت‌ها',
      kashk: 'با کشک سمیه',
      pomegranate: 'با رب و سس انار',
      'lime-herbal': 'با آبلیمو و گلاب',
      'vinegar-canned': 'با سرکه و کنسروجات',
    },
    wikiTopBadge: 'دانشنامه تغذیه و سلامت سمیه • بیشتر بدانیم',
    wikiTitlePre: 'بیشتر بدانیم: ',
    wikiTitleGrad: 'دانش سلامت و تغذیه',
    wikiDesc:
      'مقالات علمی و کاربردی درباره خواص کشک پاستوریزه و کشکام، نحوه تولید صنعتی بدون نیاز به جوشاندن، فواید آبلیمو، سرکه و تغذیه سالم خانواده.',
    wikiSearchPlaceholder: 'جست‌وجوی موضوع یا ماده غذایی...',
    wikiFeaturedBadge: 'پاسخ علمی پرمخاطب',
    wikiReadFull: 'مطالعه کامل مقاله',
    wikiReadMore: 'مطالعه مقاله',
    wikiKeyTakeaways: 'نکات کلیدی مقاله',
    wikiRelatedProducts: 'محصولات مرتبط سمیه (کلیک برای بررسی)',
    wikiPrev: 'مقاله قبلی',
    wikiNext: 'مقاله بعدی',
    wikiOfficialBtn: 'مشاهده در وب‌سایت رسمی سمیه',
    wikiEmpty: 'مقاله‌ای با این عنوان پیدا نشد.',
    wikiShowAll: 'نمایش همه مقالات',
    wikiFilters: {
      all: 'همه دانستنی‌ها',
      'kashk-kashkam': 'کشک و کشکام',
      health: 'سلامت و زیبایی',
      condiments: 'آبلیمو، سرکه و کنسرو',
    },
    newsTopBadge: 'اتاق خبر، رویدادها و گالری رسانه‌ای سمیه',
    newsTitlePre: 'گالری، کمپین‌ها و ',
    newsTitleGrad: 'اخبار سمیه',
    newsDesc:
      'مروری بر تازه‌ترین رویدادهای زیست‌محیطی کارخانه صفادشت، جشنواره‌ها و کمپین‌های سراسری کشکام و گفت‌وگوهای مدیران سمیه با رسانه‌های اقتصادی کشور.',
    newsFeaturedBadge: 'خبر ویژه',
    newsVideoBadge: 'گزارش ویدیویی',
    newsWatchRead: 'تماشای گزارش و مطالعه خبر',
    newsReadMore: 'مطالعه گزارش کامل',
    newsWatchShort: 'مشاهده ویدیو و جزئیات',
    newsReadInterview: 'خواندن گفت‌وگو',
    newsPrev: 'مطلب قبلی',
    newsNext: 'مطلب بعدی',
    newsOfficialBtn: 'مشاهده در وب‌سایت رسمی سمیه',
    newsFilters: {
      all: 'همه مطالب',
      news: 'اخبار و مسئولیت اجتماعی',
      campaigns: 'کمپین‌ها و رویدادها',
      interviews: 'گفت‌وگوهای رسانه‌ای',
    },
    aboutHistoryJump: 'تاریخچه',
    aboutCharterJump: 'منشور سازمانی',
    aboutAwardsJump: 'جوایز و افتخارات',
    aboutTitlePre: 'درباره شرکت ',
    aboutTitleGrad: 'فرآورده‌های غذایی سمیه',
    aboutKpiYearNum: '۱۳۵۹',
    aboutKpiYearLabel: 'سال تأسیس و آغاز فعالیت',
    aboutKpiAreaNum: '۱۰٬۰۰۰ م²',
    aboutKpiAreaLabel: 'کارخانه شهرک صنعتی صفادشت',
    aboutKpiExportNum: '۷ کشور',
    aboutKpiExportLabel: 'صادرات فعال به ۳ قاره',
    aboutKpiAwardsNum: '۱۵+',
    aboutKpiAwardsLabel: 'گواهینامه و تندیس رسمی کیفیت',
    aboutHistoryPill: 'تاریخچه سمیه',
    aboutHistoryTitle: 'چهار دهه حضور اصیل در سفره‌های ایرانی',
    aboutExportTitle: 'مقصدهای صادراتی سمیه در جهان:',
    aboutCharterEyebrow: 'منشور سازمانی و خط‌مشی کیفیت',
    aboutCharterTitle: 'بیانیه ماموریت، چشم‌انداز و ارزش‌های بنیادین سمیه',
    aboutMissionLabel: 'ماموریت (Mission)',
    aboutVisionLabel: 'چشم‌انداز (Vision)',
    aboutIsoAligned: 'انطباق کامل با ISO 9001:2015 • ISO 22000:2018 • HACCP',
    aboutValuesLabel: 'ارزش‌های سازمان (Core Values)',
    aboutGoalsLabel: 'رئوس خط مشی کیفیت، سلامت و ایمنی مواد غذایی',
    aboutCapitalPill: 'سرمایه اجتماعی و انسانی سمیه',
    aboutCapitalNote: '«قدرت و نام نیک سمیه در بازار» • «همکاران متخصص، همدل و آموزش‌پذیر»',
    aboutAwardsEyebrow: 'افتخارات و گواهینامه‌های رسمی',
    aboutAwardsTitle: 'جوایز و افتخارات سمیه',
    aboutAwardsDesc: 'برای مشاهده تصویر بزرگ و جزئیات هر گواهینامه یا لوح افتخار روی آن کلیک کنید.',
    aboutAwardsAll: 'همه',
    aboutAwardsCerts: 'گواهینامه‌های بین‌المللی',
    aboutAwardsHonors: 'جوایز و لوح‌های ملی',
    aboutPrevCert: 'گواهی قبلی',
    aboutNextCert: 'گواهی بعدی',
    careersTopBadge: 'پورتال جذب سرمایه انسانی و فرم الکترونیکی رزومه سازمانی',
    careersTitlePre: 'فرصت‌های شغلی ',
    careersTitleGrad: 'شرکت سمیه',
    careersDesc:
      'همگام با ارزش‌های منشور سازمانی سمیه، همکاران متخصص و همدل بزرگ‌ترین سرمایه ما هستند. موقعیت‌های شغلی فعال در کارخانه صفادشت و دفتر مرکزی جنت‌آباد تهران را بررسی و درخواست خود را ثبت کنید.',
    careersSubmitGeneralBtn: 'تکمیل فرم الکترونیکی رزومه',
    careersFilterAll: 'همه موقعیت‌ها',
    careersFilterSafadasht: 'کارخانه صفادشت',
    careersFilterTehran: 'دفتر مرکزی تهران',
    careersOfficialPortal: 'صفحه رسمی فرصت‌های شغلی سمیه',
    careersApplyBtn: 'ثبت درخواست و ارسال رزومه',
    careersPortalBtn: 'درگاه رسمی استخدام سمیه',
    careersPoolEyebrow: 'بانک رزومه و استعدادهای سمیه',
    careersPoolTitle: 'موقعیت دلخواه خود را پیدا نکردید؟ رزومه خود را ارسال کنید',
    careersPoolDesc:
      'تیم منابع انسانی سمیه تمامی رزومه‌های تخصصی در حوزه‌های تولید، کنترل کیفیت، فروش و مالی را بررسی می‌کند.',
    careersPoolBtn: 'ارسال رزومه آزاد',
    careersFormBadge: 'فرم الکترونیکی رزومه سازمانی',
    careersFormApplyTitle: 'درخواست برای:',
    careersFormGeneralTitle: 'ثبت رزومه همکاری با شرکت سمیه',
    careersFormSuccessTitle: 'رزومه شما با موفقیت ثبت شد',
    careersFormSuccessDesc:
      'برای ثبت نهایی پرونده در سامانه رسمی جذب نیرو و بارگذاری فایل رزومه، می‌توانید هم‌اکنون وارد صفحه اختصاصی همین موقعیت در سایت سمیه شوید یا از طریق ایمیل info@somayehco.com در ارتباط باشید.',
    careersFormContinueBtn: 'ادامه در سامانه رسمی سمیه',
    careersFormFullName: 'نام و نام خانوادگی *',
    careersFormMobile: 'شماره تماس *',
    careersFormEmail: 'پست الکترونیک (ایمیل)',
    careersFormPosition: 'موقعیت شغلی مورد نظر',
    careersFormGeneralOption: 'ارسال رزومه عمومی / سایر رشته‌ها',
    careersFormEducation: 'آخرین مدرک و رشته تحصیلی',
    careersFormExperience: 'سابقه کار مرتبط (سال)',
    careersFormSummary: 'خلاصه سوابق و مهارت‌های تخصصی',
    careersFormSubmitBtn: 'ثبت درخواست همکاری',
    careersFormErr: 'لطفاً نام و نام خانوادگی و شماره تماس معتبر خود را وارد نمایید.',
    kashkCardTags: ['شیشه ۴۷۰ گرم', 'تنوع ۶ بسته', 'صادرات جهانی'],
    kashkamDetailsBtn: 'مشخصات محصول',
    contactPostal: 'کد پستی: ۳۱۶۴۱۱۵۴۴۳',
    contactSalesPrefix: 'فروش',
    contactRepsPrefix: 'نمایندگان',
    itemCountUnit: (n) => `${n} محصول`,
  },
  en: {
    backHome: 'Back to Home',
    rotateView: 'Rotate product view',
    spinGlobe: 'Rotate export map',
    detailsBtn: 'Details',
    globeOriginBadge: 'Tehran Origin → 7 Global Hubs',
    globeBottomText: 'Regular Exports Across Europe, North America & The Gulf',
    galleryHeroBtn: 'Inspect',
    recipesHeroBtn: 'Cooking with Somayeh Products',
    catalogBannerSub:
      'Explore every weight, jar, pouch, and bottle with instant search and category filters.',
    browseCatalogBtn: 'Browse Full Catalog',
    availablePacksLabel: 'Available Packs in This Line:',
    catalogSubBadge: (count, cats) => `COMPLETE SOMAYEH PANTRY • ${count} PRODUCTS IN ${cats} LINES`,
    catalogTitlePre: 'Full Somayeh ',
    catalogTitleGrad: 'Product Catalog',
    catalogDesc:
      'Search or filter Somayeh’s complete pantry of pasteurized Kashk, Kashkam protein crisps, pressed lime juice, pomegranate paste, herbal extracts, and prepared dishes.',
    catalogEmptyTitle: 'No products matched your search or filter.',
    catalogEmptySub: 'Try adjusting your keywords or reset all category filters.',
    catalogShowAll: 'Show All Products',
    clearSearch: 'Clear search',
    recipesBtnText: 'Cooking with Somayeh Products',
    recipesBtnSub: 'Explore 15 authentic chef recipes crafted with Somayeh staples',
    recipesTopBadge: 'SOMAYEH CHEF STUDIO • HERITAGE & QUICK RECIPES',
    recipesTitlePre: 'Cooking with ',
    recipesTitleGrad: 'Somayeh Products',
    recipesDesc:
      'Curated Persian classics, 30-minute savory snacks, crisp salads, and fragrant desserts inspired by Somayeh’s Chef kitchen — complete with direct product pairings.',
    recipesSearchPlaceholder: 'Search recipes by dish or Somayeh ingredient...',
    recipesSignatureBadge: 'CHEF SIGNATURE',
    recipesArchiveEyebrow: 'OFFICIAL SOMAYEH RECIPE ARCHIVE',
    recipesArchiveTitle: 'Explore the Full Somayeh Cooking Video Archive',
    recipesArchiveBtn: 'Visit somayehco.com/fa/recipe/',
    recipesPrev: 'Previous',
    recipesNext: 'Next',
    recipesOfficialBtn: 'View on somayehco.com',
    recipeFilters: {
      all: 'All Recipes',
      kashk: 'With Kashk',
      pomegranate: 'Pomegranate & Sauce',
      'lime-herbal': 'Lime, Verjuice & Rosewater',
      'vinegar-canned': 'Vinegar & Canned Pantry',
    },
    wikiTopBadge: 'SOMAYEH NUTRITION KNOWLEDGE BASE',
    wikiTitlePre: 'Learn More: ',
    wikiTitleGrad: 'Nutrition & Craft',
    wikiDesc:
      'Evidence-grounded guides on pasteurized Kashk hygiene, high-protein Kashkam nutrition, pressed lime juice, natural vinegar, and family wellness.',
    wikiSearchPlaceholder: 'Search nutrition topics or ingredients...',
    wikiFeaturedBadge: 'FEATURED INSIGHT',
    wikiReadFull: 'Read Full Article',
    wikiReadMore: 'Read Article',
    wikiKeyTakeaways: 'Key Takeaways',
    wikiRelatedProducts: 'Related Somayeh Products',
    wikiPrev: 'Previous',
    wikiNext: 'Next',
    wikiOfficialBtn: 'View on somayehco.com',
    wikiEmpty: 'No knowledge articles matched your search.',
    wikiShowAll: 'Show All Articles',
    wikiFilters: {
      all: 'All Articles',
      'kashk-kashkam': 'Kashk & Kashkam',
      health: 'Wellness & Health',
      condiments: 'Citrus, Vinegar & Pantry',
    },
    newsTopBadge: 'SOMAYEH NEWSROOM, CAMPAIGNS & MEDIA GALLERY',
    newsTitlePre: 'Somayeh ',
    newsTitleGrad: 'Gallery & Newsroom',
    newsDesc:
      'Highlights from Somayeh’s sustainability milestones in Safadasht, nationwide Kashkam family & school activations, and executive interviews across economic media.',
    newsFeaturedBadge: 'FEATURED STORY',
    newsVideoBadge: 'Video Report',
    newsWatchRead: 'Watch Report & Read More',
    newsReadMore: 'Read Full Story',
    newsWatchShort: 'Watch Video & Story',
    newsReadInterview: 'Read Interview',
    newsPrev: 'Previous',
    newsNext: 'Next',
    newsOfficialBtn: 'View on somayehco.com',
    newsFilters: {
      all: 'All Stories',
      news: 'News & Sustainability',
      campaigns: 'Campaigns & Events',
      interviews: 'Media Interviews',
    },
    aboutHistoryJump: 'History',
    aboutCharterJump: 'Corporate Charter',
    aboutAwardsJump: 'Awards & Honors',
    aboutTitlePre: 'About ',
    aboutTitleGrad: 'Somayeh Food Products Co.',
    aboutKpiYearNum: '1980',
    aboutKpiYearLabel: 'Year Established',
    aboutKpiAreaNum: '10,000 m²',
    aboutKpiAreaLabel: 'Safadasht Plant Area',
    aboutKpiExportNum: '7 Nations',
    aboutKpiExportLabel: 'Active Export Markets',
    aboutKpiAwardsNum: '15+',
    aboutKpiAwardsLabel: 'ISO, Quality & National Honors',
    aboutHistoryPill: 'OUR HERITAGE & STORY',
    aboutHistoryTitle: 'Over Four Decades Enriching Family Tables',
    aboutExportTitle: 'Global Export Presence:',
    aboutCharterEyebrow: 'ORGANIZATIONAL CHARTER & QUALITY POLICY',
    aboutCharterTitle: 'Mission Statement, Vision & Core Corporate Values',
    aboutMissionLabel: 'Our Mission',
    aboutVisionLabel: 'Our Vision',
    aboutIsoAligned: 'Aligned with ISO 9001:2015 • ISO 22000:2018 • HACCP',
    aboutValuesLabel: 'Core Organizational Values',
    aboutGoalsLabel: 'Key Strategic Quality & Food Safety Policy Goals',
    aboutCapitalPill: 'Our Enduring Capital',
    aboutCapitalNote: '“Somayeh Brand Trust” • “Empowered, Dedicated Colleagues”',
    aboutAwardsEyebrow: 'OFFICIAL ACCREDITATIONS & AWARDS',
    aboutAwardsTitle: 'Awards, Certifications & Honors',
    aboutAwardsDesc: 'Select any certificate, ISO accreditation, or national trophy to inspect in full size.',
    aboutAwardsAll: 'All',
    aboutAwardsCerts: 'International ISO & Halal',
    aboutAwardsHonors: 'National Honors',
    aboutPrevCert: 'Previous',
    aboutNextCert: 'Next',
    careersTopBadge: 'SOMAYEH TALENT & ELECTRONIC RESUME PORTAL',
    careersTitlePre: 'Careers at ',
    careersTitleGrad: 'Somayeh Co.',
    careersDesc:
      'Grounded in Somayeh’s Corporate Charter, skilled and collaborative colleagues remain our greatest strength. Explore current openings across our Safadasht Plant and Tehran HQ.',
    careersSubmitGeneralBtn: 'Submit General Resume',
    careersFilterAll: 'All Openings',
    careersFilterSafadasht: 'Safadasht Plant',
    careersFilterTehran: 'Tehran HQ',
    careersOfficialPortal: 'somayehco.com/fa/job/',
    careersApplyBtn: 'Apply & Submit Resume',
    careersPortalBtn: 'Official Portal',
    careersPoolEyebrow: 'GENERAL TALENT POOL',
    careersPoolTitle: 'Didn’t see your exact role? Submit a spontaneous application',
    careersPoolDesc:
      'Somayeh HR reviews specialists across food engineering, QC laboratories, sales distribution, and finance.',
    careersPoolBtn: 'Open Resume Form',
    careersFormBadge: 'Electronic Organizational Resume',
    careersFormApplyTitle: 'Applying for:',
    careersFormGeneralTitle: 'General Application — Somayeh Co.',
    careersFormSuccessTitle: 'Your Application Was Prepared Successfully',
    careersFormSuccessDesc:
      'To complete official recruitment portal submission or attach a PDF CV, proceed to the Somayeh official application portal or email info@somayehco.com.',
    careersFormContinueBtn: 'Continue on Official Portal',
    careersFormFullName: 'Full Name *',
    careersFormMobile: 'Mobile Number *',
    careersFormEmail: 'Email Address',
    careersFormPosition: 'Target Position',
    careersFormGeneralOption: 'General Application',
    careersFormEducation: 'Education & Major',
    careersFormExperience: 'Relevant Experience (Years)',
    careersFormSummary: 'Skills & Experience Summary',
    careersFormSubmitBtn: 'Submit Application',
    careersFormErr: 'Please provide your full name and phone number.',
    kashkCardTags: ['470g Glass', '6 Real Packs', 'Global Export'],
    kashkamDetailsBtn: 'Product Details',
    contactPostal: 'Postal Code: 3164115443',
    contactSalesPrefix: 'Sales',
    contactRepsPrefix: 'Reps',
    itemCountUnit: (n) => `${n} items`,
  },
  ar: {
    backHome: 'العودة إلى الرئيسية',
    rotateView: 'تدوير عرض المنتج',
    spinGlobe: 'تدوير خريطة التصدير',
    detailsBtn: 'التفاصيل',
    globeOriginBadge: 'المنشأ: طهران ← 7 أسواق عالمية',
    globeBottomText: 'تصدير منتظم إلى أوروبا وأمريكا الشمالية والخليج العربي',
    galleryHeroBtn: 'عرض المنتج',
    recipesHeroBtn: 'الطبخ بمنتجات سمية',
    catalogBannerSub:
      'استعرض جميع الأوزان والعبوات والمنتجات مع بحث فوري وتصفية ذكية حسب الفئة.',
    browseCatalogBtn: 'تصفح الدليل الكامل للمنتجات',
    availablePacksLabel: 'الأحجام والعبوات المتوفرة في هذه المجموعة:',
    catalogSubBadge: (count, cats) => `دليل سمية الكامل • ${count} منتجاً في ${cats} فئة`,
    catalogTitlePre: 'الدليل الكامل ',
    catalogTitleGrad: 'لمنتجات سمية',
    catalogDesc:
      'ابحث وصفّ تشكيلة سمية الكاملة من الكشك المبستر، ورقائق كشكام الغنية بالبروتين، وعصير الليمون، ودبس الرمان، والمقطرات العشبية والمعلبات.',
    catalogEmptyTitle: 'لم يتم العثور على منتجات مطابقة لبحثك.',
    catalogEmptySub: 'جرّب تعديل كلمات البحث أو إعادة ضبط الفئات.',
    catalogShowAll: 'عرض جميع المنتجات',
    clearSearch: 'مسح البحث',
    recipesBtnText: 'الطبخ بمنتجات سمية',
    recipesBtnSub: 'اكتشف 15 وصفة مختارة من الشيف بمنتجات سمية',
    recipesTopBadge: 'مطبخ الشيف سمية • وصفات أصيلة وسريعة',
    recipesTitlePre: 'الطبخ مع ',
    recipesTitleGrad: 'منتجات سمية',
    recipesDesc:
      'وصفات فارسية وعربية مختارة بعناية من مطبخ سمية تشمل الأطباق التقليدية، المقبلات السريعة، السلطات والحلويات.',
    recipesSearchPlaceholder: 'ابحث باسم الطبق أو مكون سمية...',
    recipesSignatureBadge: 'اختيار الشيف',
    recipesArchiveEyebrow: 'أرشيف مطبخ سمية الرسمي',
    recipesArchiveTitle: 'استعرض أرشيف فيديوهات الطهي على الموقع الرسمي',
    recipesArchiveBtn: 'زيارة صفحة الشيف سمية',
    recipesPrev: 'السابق',
    recipesNext: 'التالي',
    recipesOfficialBtn: 'عرض على somayehco.com',
    recipeFilters: {
      all: 'جميع الوصفات',
      kashk: 'مع كشك سمية',
      pomegranate: 'دبس وصلصة الرمان',
      'lime-herbal': 'الليمون وماء الورد',
      'vinegar-canned': 'الخل والمعلبات',
    },
    wikiTopBadge: 'موسوعة التغذية والصحة • سمية',
    wikiTitlePre: 'معلومات غذائية: ',
    wikiTitleGrad: 'الصحة والجودة',
    wikiDesc:
      'مقالات علمية وعملية حول الكشك المبستر وبروتين الكشكام، ومعايير الإنتاج الصناعي بدون غلي مسبق، وفوائد الليمون والخل الطبيعي.',
    wikiSearchPlaceholder: 'ابحث في المقالات الغذائية...',
    wikiFeaturedBadge: 'معلومة مميزة',
    wikiReadFull: 'قراءة المقال كاملاً',
    wikiReadMore: 'اقرأ المزيد',
    wikiKeyTakeaways: 'أبرز النقاط',
    wikiRelatedProducts: 'منتجات سمية المرتبطة',
    wikiPrev: 'السابق',
    wikiNext: 'التالي',
    wikiOfficialBtn: 'عرض على somayehco.com',
    wikiEmpty: 'لا توجد مقالات مطابقة للبحث.',
    wikiShowAll: 'عرض جميع المقالات',
    wikiFilters: {
      all: 'جميع المقالات',
      'kashk-kashkam': 'الكشك وكشكام',
      health: 'الصحة والجمال',
      condiments: 'الليمون والخل والمعلبات',
    },
    newsTopBadge: 'غرفة الأخبار والحملات والمعرض الإعلامي',
    newsTitlePre: 'معرض ',
    newsTitleGrad: 'وأخبار سمية',
    newsDesc:
      'متابعة لأحدث مشاريع الاستدامة البيئية في مصنع صفادشت، وحملات كشكام الوطنية واللقاءات الإعلامية التنفيذية.',
    newsFeaturedBadge: 'خبر رئيسي',
    newsVideoBadge: 'تقرير مرئي',
    newsWatchRead: 'مشاهدة التقرير والقراءة',
    newsReadMore: 'قراءة الخبر كاملاً',
    newsWatchShort: 'مشاهدة الفيديو والخبر',
    newsReadInterview: 'قراءة المقابلة',
    newsPrev: 'السابق',
    newsNext: 'التالي',
    newsOfficialBtn: 'عرض على somayehco.com',
    newsFilters: {
      all: 'جميع المنشورات',
      news: 'الأخبار والاستدامة',
      campaigns: 'الحملات والفعاليات',
      interviews: 'اللقاءات الإعلامية',
    },
    aboutHistoryJump: 'التاريخ',
    aboutCharterJump: 'الميثاق المؤسسي',
    aboutAwardsJump: 'الجوائز والشهادات',
    aboutTitlePre: 'عن شركة ',
    aboutTitleGrad: 'سمية للصناعات الغذائية',
    aboutKpiYearNum: '1980',
    aboutKpiYearLabel: 'سنة التأسيس',
    aboutKpiAreaNum: '10,000 م²',
    aboutKpiAreaLabel: 'مساحة مصنع صفادشت',
    aboutKpiExportNum: '7 دول',
    aboutKpiExportLabel: 'أسواق التصدير النشطة',
    aboutKpiAwardsNum: '15+',
    aboutKpiAwardsLabel: 'شهادات ISO وجوائز وطنية',
    aboutHistoryPill: 'تاريخنا وإرثنا',
    aboutHistoryTitle: 'أكثر من أربعة عقود في إثراء الموائد',
    aboutExportTitle: 'الحضور التصديري العالمي:',
    aboutCharterEyebrow: 'الميثاق المؤسسي وسياسة الجودة',
    aboutCharterTitle: 'بيان الرسالة والرؤية والقيم الجوهرية لسمية',
    aboutMissionLabel: 'الرسالة (Mission)',
    aboutVisionLabel: 'الرؤية (Vision)',
    aboutIsoAligned: 'متوافق مع ISO 9001:2015 • ISO 22000:2018 • HACCP',
    aboutValuesLabel: 'القيم التنظيمية',
    aboutGoalsLabel: 'أهداف سياسة الجودة وسلامة الغذاء',
    aboutCapitalPill: 'رأس المال البشري والمؤسسي',
    aboutCapitalNote: '«ثقة اسم سمية في السوق» • «كفاءاتنا المتخصصة والمتعاونة»',
    aboutAwardsEyebrow: 'الاعتمادات والجوائز الرسمية',
    aboutAwardsTitle: 'الجوائز وشهادات الجودة',
    aboutAwardsDesc: 'اضغط على أي شهادة أو درع تكريمي لعرضه بالحجم الكامل.',
    aboutAwardsAll: 'الكل',
    aboutAwardsCerts: 'شهادات ISO والحلال الدولية',
    aboutAwardsHonors: 'الجوائز الوطنية',
    aboutPrevCert: 'السابق',
    aboutNextCert: 'التالي',
    careersTopBadge: 'بوابة التوظيف واستمارة السيرة الذاتية الإلكترونية',
    careersTitlePre: 'الوظائف في ',
    careersTitleGrad: 'شركة سمية',
    careersDesc:
      'انطلاقاً من ميثاقنا المؤسسي، يشكل فريقنا المتميز ركيزة نجاحنا. استعرض الشواغر المتاحة في مصنع صفادشت والمقر الرئيسي بطهران.',
    careersSubmitGeneralBtn: 'تقديم سيرة ذاتية عامة',
    careersFilterAll: 'جميع الوظائف',
    careersFilterSafadasht: 'مصنع صفادشت',
    careersFilterTehran: 'المقر الرئيسي — طهران',
    careersOfficialPortal: 'somayehco.com/fa/job/',
    careersApplyBtn: 'التقديم وإرسال السيرة',
    careersPortalBtn: 'البوابة الرسمية',
    careersPoolEyebrow: 'بنك المواهب والكفاءات',
    careersPoolTitle: 'لم تجد الوظيفة المطابقة؟ أرسل سيرتك الذاتية الآن',
    careersPoolDesc:
      'يستقبل فريق الموارد البشرية الطلبات التخصصية في الهندسة الغذائية والمختبرات والمبيعات والمالية.',
    careersPoolBtn: 'فتح استمارة التوظيف',
    careersFormBadge: 'استمارة السيرة الذاتية الإلكترونية',
    careersFormApplyTitle: 'التقديم لوظيفة:',
    careersFormGeneralTitle: 'طلب توظيف عام — شركة سمية',
    careersFormSuccessTitle: 'تم إعداد طلب التوظيف بنجاح',
    careersFormSuccessDesc:
      'لإتمام التسجيل الرسمي وإرفاق السيرة الذاتية، يمكنكم المتابعة عبر بوابة التوظيف الرسمية أو التواصل عبر البريد info@somayehco.com.',
    careersFormContinueBtn: 'المتابعة في البوابة الرسمية',
    careersFormFullName: 'الاسم الكامل *',
    careersFormMobile: 'رقم الجوال *',
    careersFormEmail: 'البريد الإلكتروني',
    careersFormPosition: 'الوظيفة المطلوبة',
    careersFormGeneralOption: 'طلب عام / تخصصات أخرى',
    careersFormEducation: 'المؤهل العلمي والتخصص',
    careersFormExperience: 'سنوات الخبرة',
    careersFormSummary: 'ملخص المهارات والخبرات',
    careersFormSubmitBtn: 'إرسال الطلب',
    careersFormErr: 'يرجى إدخال الاسم الكامل ورقم الهاتف بشكل صحيح.',
    kashkCardTags: ['زجاج 470 جم', '6 عبوات متنوعة', 'تصدير عالمي'],
    kashkamDetailsBtn: 'تفاصيل المنتج',
    contactPostal: 'الرمز البريدي: 3164115443',
    contactSalesPrefix: 'المبيعات',
    contactRepsPrefix: 'الوكلاء',
    itemCountUnit: (n) => `${n} منتجات`,
  },
  ru: {
    backHome: 'На главную',
    rotateView: 'Повернуть модель',
    spinGlobe: 'Вращать глобус',
    detailsBtn: 'Подробнее',
    globeOriginBadge: 'Тегеран → 7 рынков мира',
    globeBottomText: 'Регулярный экспорт в Европу, Северную Америку и страны Залива',
    galleryHeroBtn: 'Подробнее',
    recipesHeroBtn: 'Готовим с продуктами Somayeh',
    catalogBannerSub:
      'Изучите все форматы, банки и упаковки с быстрым поиском и фильтрами по категориям.',
    browseCatalogBtn: 'Открыть полный каталог',
    availablePacksLabel: 'Доступные форматы линейки:',
    catalogSubBadge: (count, cats) => `ПОЛНЫЙ АССОРТИМЕНТ • ${count} ТОВАРОВ В ${cats} КАТЕГОРИЯХ`,
    catalogTitlePre: 'Полный каталог ',
    catalogTitleGrad: 'продукции Somayeh',
    catalogDesc:
      'Найдите и отфильтруйте весь ассортимент: пастеризованный кашк, хрустящие снэки Кашкам, сок лайма, гранатовую пасту, травяные гидролаты и готовые блюда.',
    catalogEmptyTitle: 'По вашему запросу товары не найдены.',
    catalogEmptySub: 'Попробуйте изменить поисковый запрос или сбросить фильтры.',
    catalogShowAll: 'Показать все товары',
    clearSearch: 'Очистить поиск',
    recipesBtnText: 'Готовим с продуктами Somayeh',
    recipesBtnSub: '15 авторских рецептов с традиционными соусами и приправами Somayeh',
    recipesTopBadge: 'КУЛИНАРНАЯ СТУДИЯ SOMAYEH • КЛАССИКА И БЫСТРЫЕ БЛЮДА',
    recipesTitlePre: 'Готовим с ',
    recipesTitleGrad: 'продукцией Somayeh',
    recipesDesc:
      'Подборка фирменных блюд от шеф-повара: традиционные супы, тёплые закуски, свежие салаты и десерты с привязкой к конкретным товарам.',
    recipesSearchPlaceholder: 'Поиск рецепта или ингредиента...',
    recipesSignatureBadge: 'ВЫБОР ШЕФА',
    recipesArchiveEyebrow: 'ОФИЦИАЛЬНЫЙ АРХИВ РЕЦЕПТОВ',
    recipesArchiveTitle: 'Смотрите все видеорецепты на сайте Somayeh',
    recipesArchiveBtn: 'Перейти в раздел рецептов',
    recipesPrev: 'Назад',
    recipesNext: 'Вперёд',
    recipesOfficialBtn: 'Открыть на somayehco.com',
    recipeFilters: {
      all: 'Все рецепты',
      kashk: 'С кашком Somayeh',
      pomegranate: 'Гранат и соус',
      'lime-herbal': 'Лайм и розовая вода',
      'vinegar-canned': 'Уксус и консервы',
    },
    wikiTopBadge: 'БАЗА ЗНАНИЙ О ПИТАНИИ И ПОЛЬЗЕ',
    wikiTitlePre: 'База знаний: ',
    wikiTitleGrad: 'здоровье и традиции',
    wikiDesc:
      'Познавательные статьи о безопасности пастеризованного кашка, питательности чипсов Кашкам, пользе лайма и натурального уксуса.',
    wikiSearchPlaceholder: 'Поиск статьи по теме...',
    wikiFeaturedBadge: 'ПОПУЛЯРНЫЙ ОТВЕТ',
    wikiReadFull: 'Читать статью полностью',
    wikiReadMore: 'Читать статью',
    wikiKeyTakeaways: 'Главные факты',
    wikiRelatedProducts: 'Связанные продукты Somayeh',
    wikiPrev: 'Назад',
    wikiNext: 'Вперёд',
    wikiOfficialBtn: 'Открыть на somayehco.com',
    wikiEmpty: 'Статьи по запросу не найдены.',
    wikiShowAll: 'Все статьи',
    wikiFilters: {
      all: 'Все статьи',
      'kashk-kashkam': 'Кашк и Кашкам',
      health: 'Здоровье и уход',
      condiments: 'Лайм, уксус и консервы',
    },
    newsTopBadge: 'НОВОСТИ, КАМПАНИИ И МЕДИАГАЛЕРЕЯ',
    newsTitlePre: 'Новости ',
    newsTitleGrad: 'и галерея Somayeh',
    newsDesc:
      'Экологические проекты завода в Сафадаште, фестивали Кашкам по всей стране и интервью руководства в деловых СМИ.',
    newsFeaturedBadge: 'ГЛАВНАЯ НОВОСТЬ',
    newsVideoBadge: 'Видеорепортаж',
    newsWatchRead: 'Смотреть видео и читать',
    newsReadMore: 'Читать подробнее',
    newsWatchShort: 'Видео и детали',
    newsReadInterview: 'Читать интервью',
    newsPrev: 'Назад',
    newsNext: 'Вперёд',
    newsOfficialBtn: 'Открыть на somayehco.com',
    newsFilters: {
      all: 'Все публикации',
      news: 'Новости и экология',
      campaigns: 'Кампании и события',
      interviews: 'Интервью в СМИ',
    },
    aboutHistoryJump: 'История',
    aboutCharterJump: 'Хартия компании',
    aboutAwardsJump: 'Награды',
    aboutTitlePre: 'О компании ',
    aboutTitleGrad: 'Somayeh Food Products',
    aboutKpiYearNum: '1980',
    aboutKpiYearLabel: 'Год основания',
    aboutKpiAreaNum: '10 000 м²',
    aboutKpiAreaLabel: 'Завод в Сафадаште',
    aboutKpiExportNum: '7 стран',
    aboutKpiExportLabel: 'Экспортные рынки',
    aboutKpiAwardsNum: '15+',
    aboutKpiAwardsLabel: 'Сертификаты ISO и награды',
    aboutHistoryPill: 'НАША ИСТОРИЯ',
    aboutHistoryTitle: 'Более четырёх десятилетий мастерства',
    aboutExportTitle: 'География мирового экспорта:',
    aboutCharterEyebrow: 'КОРПОРАТИВНАЯ ХАРТИЯ И ПОЛИТИКА КАЧЕСТВА',
    aboutCharterTitle: 'Миссия, видение и ключевые ценности компании',
    aboutMissionLabel: 'Миссия (Mission)',
    aboutVisionLabel: 'Видение (Vision)',
    aboutIsoAligned: 'Стандарты ISO 9001:2015 • ISO 22000:2018 • HACCP',
    aboutValuesLabel: 'Корпоративные ценности',
    aboutGoalsLabel: 'Стратегические цели качества и пищевой безопасности',
    aboutCapitalPill: 'Наш главный капитал',
    aboutCapitalNote: '«Репутация Somayeh на рынке» • «Сильная команда профессионалов»',
    aboutAwardsEyebrow: 'ОФИЦИАЛЬНЫЕ СЕРТИФИКАТЫ И ПРЕМИИ',
    aboutAwardsTitle: 'Награды и сертификаты качества',
    aboutAwardsDesc: 'Нажмите на любой сертификат или диплом для подробного просмотра.',
    aboutAwardsAll: 'Все',
    aboutAwardsCerts: 'Международные ISO и Халяль',
    aboutAwardsHonors: 'Национальные награды',
    aboutPrevCert: 'Назад',
    aboutNextCert: 'Вперёд',
    careersTopBadge: 'КАРЬЕРНЫЙ ПОРТАЛ И ЭЛЕКТРОННОЕ РЕЗЮМЕ',
    careersTitlePre: 'Вакансии в ',
    careersTitleGrad: 'Somayeh Co.',
    careersDesc:
      'Талантливые и вовлечённые специалисты — главная ценность нашей компании. Ознакомьтесь с открытыми позициями на заводе в Сафадаште и в офисе в Тегеране.',
    careersSubmitGeneralBtn: 'Отправить резюме',
    careersFilterAll: 'Все вакансии',
    careersFilterSafadasht: 'Завод Сафадашт',
    careersFilterTehran: 'Офис Тегеран',
    careersOfficialPortal: 'somayehco.com/fa/job/',
    careersApplyBtn: 'Откликнуться на вакансию',
    careersPortalBtn: 'Официальный портал',
    careersPoolEyebrow: 'КАДРОВЫЙ РЕЗЕРВ',
    careersPoolTitle: 'Не нашли подходящую вакансию? Отправьте общее резюме',
    careersPoolDesc:
      'Отдел кадров рассматривает заявки специалистов пищевого производства, лабораторий, логистики и финансов.',
    careersPoolBtn: 'Открыть анкету',
    careersFormBadge: 'Электронная форма резюме',
    careersFormApplyTitle: 'Отклик на вакансию:',
    careersFormGeneralTitle: 'Инициативная заявка — Somayeh Co.',
    careersFormSuccessTitle: 'Заявка успешно подготовлена',
    careersFormSuccessDesc:
      'Для завершения отправки резюме перейдите на официальный портал или свяжитесь по адресу info@somayehco.com.',
    careersFormContinueBtn: 'Перейти на официальный портал',
    careersFormFullName: 'ФИО *',
    careersFormMobile: 'Телефон *',
    careersFormEmail: 'Email',
    careersFormPosition: 'Желаемая должность',
    careersFormGeneralOption: 'Общий кадровый резерв',
    careersFormEducation: 'Образование и специальность',
    careersFormExperience: 'Стаж работы (лет)',
    careersFormSummary: 'Опыт и ключевые навыки',
    careersFormSubmitBtn: 'Отправить заявку',
    careersFormErr: 'Пожалуйста, укажите ФИО и контактный номер телефона.',
    kashkCardTags: ['Стекло 470 г', '6 форматов', 'Мировой экспорт'],
    kashkamDetailsBtn: 'О продукте',
    contactPostal: 'Индекс: 3164115443',
    contactSalesPrefix: 'Продажи',
    contactRepsPrefix: 'Дилеры',
    itemCountUnit: (n) => `${n} позиций`,
  },
  de: {
    backHome: 'Zur Startseite',
    rotateView: 'Produktansicht drehen',
    spinGlobe: 'Globus drehen',
    detailsBtn: 'Details',
    globeOriginBadge: 'Teheran → 7 Weltmärkte',
    globeBottomText: 'Regelmäßige Exporte nach Europa, Nordamerika & in die Golfregion',
    galleryHeroBtn: 'Details',
    recipesHeroBtn: 'Kochen mit Somayeh',
    catalogBannerSub:
      'Alle Gewichte, Gläser und Beutel mit Sofortsuche und Kategorien im Überblick.',
    browseCatalogBtn: 'Gesamten Katalog öffnen',
    availablePacksLabel: 'Verfügbare Größen dieser Linie:',
    catalogSubBadge: (count, cats) => `GESAMTSORTIMENT • ${count} PRODUKTE IN ${cats} KATEGORIEN`,
    catalogTitlePre: 'Vollständiger ',
    catalogTitleGrad: 'Somayeh-Katalog',
    catalogDesc:
      'Durchsuchen oder filtern Sie Somayehs Sortiment an pasteurisiertem Kashk, Kashkam-Snacks, Limettensaft, Granatapfelmark, Destillaten und Konserven.',
    catalogEmptyTitle: 'Keine passenden Produkte gefunden.',
    catalogEmptySub: 'Passen Sie Suchbegriff oder Kategorie-Filter an.',
    catalogShowAll: 'Alle Produkte anzeigen',
    clearSearch: 'Suche löschen',
    recipesBtnText: 'Kochen mit Somayeh-Produkten',
    recipesBtnSub: '15 authentische Küchenrezepte mit Somayeh-Spezialitäten entdecken',
    recipesTopBadge: 'SOMAYEH KOCHSTUDIO • KLASSIKER & SCHNELLE KÜCHE',
    recipesTitlePre: 'Kochen mit ',
    recipesTitleGrad: 'Somayeh-Produkten',
    recipesDesc:
      'Ausgewählte Klassiker, schnelle Snacks, Salate und Desserts aus Somayehs Rezeptwelt — mit direkter Produktverlinkung.',
    recipesSearchPlaceholder: 'Nach Gericht oder Zutat suchen...',
    recipesSignatureBadge: 'CHEF-EMPFEHLUNG',
    recipesArchiveEyebrow: 'OFFIZIELLES SOMAYEH-REZEPTARCHIV',
    recipesArchiveTitle: 'Alle Kochvideos auf der offiziellen Website entdecken',
    recipesArchiveBtn: 'Somayeh-Rezeptseite besuchen',
    recipesPrev: 'Zurück',
    recipesNext: 'Weiter',
    recipesOfficialBtn: 'Auf somayehco.com öffnen',
    recipeFilters: {
      all: 'Alle Rezepte',
      kashk: 'Mit Kashk',
      pomegranate: 'Granatapfelmark',
      'lime-herbal': 'Limette & Rosenwasser',
      'vinegar-canned': 'Essig & Konserven',
    },
    wikiTopBadge: 'SOMAYEH ERNÄHRUNGS- & WISSENSGUIDE',
    wikiTitlePre: 'Wissenswertes: ',
    wikiTitleGrad: 'Ernährung & Qualität',
    wikiDesc:
      'Fundierte Ratgeber zu pasteurisiertem Kashk ohne Vorkochen, Kashkam-Nährwerten, Limettensaft und naturreinem Essig.',
    wikiSearchPlaceholder: 'Themen oder Zutaten durchsuchen...',
    wikiFeaturedBadge: 'BELIEBTER RATGEBER',
    wikiReadFull: 'Ganzen Artikel lesen',
    wikiReadMore: 'Artikel lesen',
    wikiKeyTakeaways: 'Wichtigste Erkenntnisse',
    wikiRelatedProducts: 'Passende Somayeh-Produkte',
    wikiPrev: 'Zurück',
    wikiNext: 'Weiter',
    wikiOfficialBtn: 'Auf somayehco.com öffnen',
    wikiEmpty: 'Keine passenden Artikel gefunden.',
    wikiShowAll: 'Alle Artikel zeigen',
    wikiFilters: {
      all: 'Alle Artikel',
      'kashk-kashkam': 'Kashk & Kashkam',
      health: 'Gesundheit & Pflege',
      condiments: 'Zitrus, Essig & Vorrat',
    },
    newsTopBadge: 'NEWSROOM, KAMPAGNEN & MEDIENGALERIE',
    newsTitlePre: 'Somayeh ',
    newsTitleGrad: 'Galerie & Aktuelles',
    newsDesc:
      'Nachhaltigkeitsprojekte im Werk Safadasht, landesweite Kashkam-Events sowie Interviews der Geschäftsführung.',
    newsFeaturedBadge: 'TOP-MELDUNG',
    newsVideoBadge: 'Videobericht',
    newsWatchRead: 'Bericht & Video ansehen',
    newsReadMore: 'Ganzen Bericht lesen',
    newsWatchShort: 'Video & Story',
    newsReadInterview: 'Interview lesen',
    newsPrev: 'Zurück',
    newsNext: 'Weiter',
    newsOfficialBtn: 'Auf somayehco.com öffnen',
    newsFilters: {
      all: 'Alle Beiträge',
      news: 'News & Nachhaltigkeit',
      campaigns: 'Kampagnen & Events',
      interviews: 'Presseinterviews',
    },
    aboutHistoryJump: 'Geschichte',
    aboutCharterJump: 'Leitbild',
    aboutAwardsJump: 'Auszeichnungen',
    aboutTitlePre: 'Über ',
    aboutTitleGrad: 'Somayeh Food Products Co.',
    aboutKpiYearNum: '1980',
    aboutKpiYearLabel: 'Gründungsjahr',
    aboutKpiAreaNum: '10.000 m²',
    aboutKpiAreaLabel: 'Werksfläche Safadasht',
    aboutKpiExportNum: '7 Länder',
    aboutKpiExportLabel: 'Aktive Exportmärkte',
    aboutKpiAwardsNum: '15+',
    aboutKpiAwardsLabel: 'ISO- & Qualitätspreise',
    aboutHistoryPill: 'UNSERE GESCHICHTE',
    aboutHistoryTitle: 'Über vier Jahrzehnte kulinarische Tradition',
    aboutExportTitle: 'Weltweite Exportpräsenz:',
    aboutCharterEyebrow: 'UNTERNEHMENSLEITBILD & QUALITÄTSPOLITIK',
    aboutCharterTitle: 'Mission, Vision & Grundwerte von Somayeh',
    aboutMissionLabel: 'Mission',
    aboutVisionLabel: 'Vision',
    aboutIsoAligned: 'Zertifiziert nach ISO 9001:2015 • ISO 22000:2018 • HACCP',
    aboutValuesLabel: 'Unternehmenswerte',
    aboutGoalsLabel: 'Ziele der Qualitäts- und Lebensmittelsicherheitspolitik',
    aboutCapitalPill: 'Unser nachhaltiges Kapital',
    aboutCapitalNote: '„Vertrauen der Marke Somayeh“ • „Engagierte Fachkräfte“',
    aboutAwardsEyebrow: 'OFFIZIELLE ZERTIFIKATE & EHRUNGEN',
    aboutAwardsTitle: 'Preise & Auszeichnungen',
    aboutAwardsDesc: 'Klicken Sie auf eine Urkunde für die vergrößerte Ansicht.',
    aboutAwardsAll: 'Alle',
    aboutAwardsCerts: 'ISO- & Halal-Zertifikate',
    aboutAwardsHonors: 'Nationale Preise',
    aboutPrevCert: 'Zurück',
    aboutNextCert: 'Weiter',
    careersTopBadge: 'KARRIEREPORTAL & ONLINE-BEWERBUNG',
    careersTitlePre: 'Karriere bei ',
    careersTitleGrad: 'Somayeh Co.',
    careersDesc:
      'Kompetente und engagierte Mitarbeitende sind unsere größte Stärke. Entdecken Sie aktuelle Positionen im Werk Safadasht und in unserer Zentrale in Teheran.',
    careersSubmitGeneralBtn: 'Initiativbewerbung senden',
    careersFilterAll: 'Alle Stellen',
    careersFilterSafadasht: 'Werk Safadasht',
    careersFilterTehran: 'Zentrale Teheran',
    careersOfficialPortal: 'somayehco.com/fa/job/',
    careersApplyBtn: 'Jetzt bewerben',
    careersPortalBtn: 'Offizielles Portal',
    careersPoolEyebrow: 'TALENTPOOL',
    careersPoolTitle: 'Keine passende Stelle dabei? Senden Sie Ihre Initiativbewerbung',
    careersPoolDesc:
      'Unsere Personalabteilung prüft gerne Profile aus Produktion, Qualitätskontrolle, Logistik und Finanzen.',
    careersPoolBtn: 'Bewerbungsformular öffnen',
    careersFormBadge: 'Elektronisches Bewerbungsformular',
    careersFormApplyTitle: 'Bewerbung für:',
    careersFormGeneralTitle: 'Initiativbewerbung — Somayeh Co.',
    careersFormSuccessTitle: 'Bewerbung erfolgreich vorbereitet',
    careersFormSuccessDesc:
      'Für den offiziellen Abschluss oder Dateianhänge nutzen Sie bitte das Bewerbungsportal oder schreiben Sie an info@somayehco.com.',
    careersFormContinueBtn: 'Zum offiziellen Portal',
    careersFormFullName: 'Vor- und Nachname *',
    careersFormMobile: 'Telefonnummer *',
    careersFormEmail: 'E-Mail-Adresse',
    careersFormPosition: 'Gewünschte Position',
    careersFormGeneralOption: 'Initiativbewerbung',
    careersFormEducation: 'Abschluss & Fachrichtung',
    careersFormExperience: 'Berufserfahrung (Jahre)',
    careersFormSummary: 'Fähigkeiten & Kurzprofil',
    careersFormSubmitBtn: 'Bewerbung absenden',
    careersFormErr: 'Bitte geben Sie Ihren vollständigen Namen und eine Telefonnummer an.',
    kashkCardTags: ['470 g Glas', '6 Packungen', 'Weltexport'],
    kashkamDetailsBtn: 'Produktdetails',
    contactPostal: 'Postleitzahl: 3164115443',
    contactSalesPrefix: 'Vertrieb',
    contactRepsPrefix: 'Händler',
    itemCountUnit: (n) => `${n} Produkte`,
  },
};

// 6. Subpage List Item Translators (Gallery/News, Wiki, Jobs, Recipes, Awards/About)
const EXTRA_NEWS_TITLES: Record<string, Record<ExtraLang, { title: string; subtitle: string; venue: string; date: string }>> = {
  'env-projects-solar-wastewater': {
    ar: {
      title: 'تدشين مشروعين بيئيين رائدين في شركة سمية',
      subtitle: 'تشغيل محطة طاقة شمسية ونظام متطور لمعالجة المياه الصناعية بمصنع صفادشت.',
      venue: 'مصنع صفادشت، ملارد',
      date: 'أسبوع البيئة 2025',
    },
    ru: {
      title: 'Запуск двух экологических проектов на заводе Somayeh',
      subtitle: 'Ввод в эксплуатацию солнечной электростанции и системы очистки промышленных стоков.',
      venue: 'Завод Сафадашт, Малард',
      date: 'Неделя экологии 2025',
    },
    de: {
      title: 'Inbetriebnahme zweier Umweltprojekte bei Somayeh',
      subtitle: 'Solarkraftwerk und moderne Industrie-Kläranlage im Werk Safadasht eingeweiht.',
      venue: 'Werk Safadasht, Malard',
      date: 'Umweltwoche 2025',
    },
  },
  'kashkam-summer-1404': {
    ar: {
      title: 'حملة كشكام الصيفية التفاعلية 1404',
      subtitle: 'تذوق وفعاليات عائلية لنكهات كشكام في حديقة الكتاب وحديقة آب وآتش.',
      venue: 'طهران — حديقة الكتاب',
      date: 'سبتمبر 2025',
    },
    ru: {
      title: 'Летняя кампания Кашкам 1404',
      subtitle: 'Семейные дегустации всех вкусов Кашкам в Саду книги и парке Аб-о-Аташ в Тегеране.',
      venue: 'Тегеран, парк Аб-о-Аташ',
      date: 'Сентябрь 2025',
    },
    de: {
      title: 'Kashkam Sommer-Kampagne 1404',
      subtitle: 'Großes Probierfestival rund um alle Kashkam-Sorten im Book Garden & Ab-o-Atash Park.',
      venue: 'Teheran, Book Garden',
      date: 'September 2025',
    },
  },
  'kashkam-winter-iranmall': {
    ar: {
      title: 'حملة كشكام الشتوية في إيران مول',
      subtitle: 'تعريف العائلات بمذاقات كشكام الصحية في أجواء شتوية تفاعلية.',
      venue: 'إيران مول، طهران',
      date: 'شتاء 2025',
    },
    ru: {
      title: 'Зимний фестиваль Кашкам в Iran Mall',
      subtitle: 'Интерактивный семейный стенд со здоровыми хрустящими снэками.',
      venue: 'Iran Mall, Тегеран',
      date: 'Зима 2025',
    },
    de: {
      title: 'Kashkam Winter-Event in der Iran Mall',
      subtitle: 'Familienfreundliche Präsentation knuspriger Kashkam-Snacks.',
      venue: 'Iran Mall, Teheran',
      date: 'Winter 2025',
    },
  },
  'kashkam-schools-1403': {
    ar: {
      title: 'حملة كشكام للمدارس في 6 مدن',
      subtitle: 'زيارة 17 مدرسة لتعزيز ثقافة الوجبات المدرسية الصحية الغنية بالكالسيوم.',
      venue: '6 مدن و17 مدرسة',
      date: 'ديسمبر 2024',
    },
    ru: {
      title: 'Школьная программа Кашкам в 6 городах',
      subtitle: 'Просветительская акция в 17 школах о пользе белковых молочных перекусов без масла.',
      venue: '6 городов, 17 школ',
      date: 'Декабрь 2024',
    },
    de: {
      title: 'Kashkam-Schulkampagne in 6 Städten',
      subtitle: 'Aufklärungsaktion in 17 Schulen über gesunde Pausensnacks ohne Frittierfett.',
      venue: '6 Städte & 17 Schulen',
      date: 'Dezember 2024',
    },
  },
  'kashkam-summer-1403': {
    ar: {
      title: 'مهرجان إطلاق نكهتي قره قروت وتشيلي لكشكام',
      subtitle: 'فعالية رقمية وميدانية لمدة 15 يوماً لإطلاق النكهات الجديدة.',
      venue: 'حديقة آب وآتش، طهران',
      date: 'يوليو 2024',
    },
    ru: {
      title: 'Фестиваль запуска Кашкам Каракурт и Чили',
      subtitle: 'Двухнедельный праздник и цифровая кампания в честь двух новых ярких вкусов.',
      venue: 'Парк Аб-о-Аташ, Тегеран',
      date: 'Июль 2024',
    },
    de: {
      title: 'Launch-Festival für Kashkam Qareh-Qorot & Chili',
      subtitle: '15-tägige Outdoor- und Digitalkampagne zur Einführung zweier neuer Sorten.',
      venue: 'Ab-o-Atash Park, Teheran',
      date: 'Juli 2024',
    },
  },
  'interview-eghtesad-sabz': {
    ar: {
      title: 'حوار رئيس مجلس إدارة سمية مع إعلام اقتصاد سبز',
      subtitle: '«نعمل منذ سنوات على تطوير منظومة تسعير عادلة ومستدامة في قطاع الغذاء.»',
      venue: 'اقتصاد سبز الإعلامية',
      date: 'حوار إعلامي',
    },
    ru: {
      title: 'Интервью председателя правления для Eghtesad-e Sabz',
      subtitle: '«Мы годами работаем над совершенствованием справедливого ценообразования в отрасли».',
      venue: 'Eghtesad-e Sabz Media',
      date: 'Медиа-интервью',
    },
    de: {
      title: 'Vorstandsinterview mit Eghtesad-e Sabz',
      subtitle: '„Wir setzen uns seit Jahren für nachhaltige Preismodelle im Lebensmittelsektor ein.“',
      venue: 'Eghtesad-e Sabz',
      date: 'Medienbeitrag',
    },
  },
  'interview-agrofood-news': {
    ar: {
      title: 'حوار المدير العام لشركة سمية مع أغروفود نيوز',
      subtitle: 'المهندس مجيد كلانتري: الاستقرار الاقتصادي يدعم حجم الإنتاج والتنافسية التصديرية.',
      venue: 'وكالة أغروفود نيوز',
      date: 'حوار اقتصادي',
    },
    ru: {
      title: 'Интервью гендиректора Somayeh для Agrofood News',
      subtitle: 'Инж. Маджид Калантари Дарян о стабильности производства, спросе и экспортной политике.',
      venue: 'Agrofood News',
      date: 'Отраслевое интервью',
    },
    de: {
      title: 'CEO-Interview mit Agrofood News',
      subtitle: 'Ing. Majid Kalantari Darian über Produktionsstabilität, Preise und Exportchancen.',
      venue: 'Agrofood News',
      date: 'Branchen-Interview',
    },
  },
  'campaign-digital-somayeh': {
    ar: {
      title: 'الحملة الرقمية «لا تذهب بدون سمية!»',
      subtitle: 'سلسلة مقاطع عائلية تحتفي بحضور منتجات سمية في الرحلات والتجمعات اليومية.',
      venue: 'المنصات الرقمية الوطنية',
      date: 'حملة رقمية',
    },
    ru: {
      title: 'Цифровая кампания «Не уходи без Somayeh!»',
      subtitle: 'Семейная серия роликов о любимых вкусах в путешествиях и за домашним столом.',
      venue: 'Цифровые медиа',
      date: 'Цифровая кампания',
    },
    de: {
      title: 'Digital-Kampagne „Geh nicht ohne Somayeh!“',
      subtitle: 'Lebendige Kurzclips rund um Familienausflüge und unverzichtbare Klassiker.',
      venue: 'Digitale Kanäle',
      date: 'Markenkampagne',
    },
  },
  'interview-donya-eqtesad': {
    ar: {
      title: 'حوار رئيس مجلس إدارة سمية مع صحيفة دنياي اقتصاد',
      subtitle: 'الابتكار الغذائي وتوسيع خطوط الإنتاج الصحية من الكشك السائل إلى كشكام.',
      venue: 'صحيفة دنياي اقتصاد',
      date: 'ملف اقتصادي',
    },
    ru: {
      title: 'Интервью в газете Donya-e-Eqtesad: инновации в здоровом питании',
      subtitle: 'Трансформация традиционного бренда в новатора рынка с запуском снэков Кашкам.',
      venue: 'Газета Donya-e-Eqtesad',
      date: 'Экономический обзор',
    },
    de: {
      title: 'Interview in Donya-e-Eqtesad: Innovation für gesunde Kost',
      subtitle: 'Vom traditionellen Milchprodukt-Hersteller zum modernen Snack-Pionier mit Kashkam.',
      venue: 'Donya-e-Eqtesad',
      date: 'Wirtschaftsfeature',
    },
  },
};

export function localizeNewsItem(item: GalleryNewsItem, lang: Lang) {
  if (lang === 'fa') {
    return {
      title: item.titleFa,
      subtitle: item.subtitleFa,
      venue: item.venueFa,
      date: item.dateFa,
      body: item.bodyFa,
    };
  }
  if (lang === 'en') {
    return {
      title: item.titleEn,
      subtitle: item.subtitleEn,
      venue: item.venueEn,
      date: item.dateEn,
      body: item.bodyEn,
    };
  }
  const ex = EXTRA_NEWS_TITLES[item.id]?.[lang];
  return {
    title: ex?.title ?? item.titleEn,
    subtitle: ex?.subtitle ?? item.subtitleEn,
    venue: ex?.venue ?? item.venueEn,
    date: ex?.date ?? item.dateEn,
    body: item.bodyEn,
  };
}

const EXTRA_WIKI_MAP: Record<string, Record<ExtraLang, { title: string; summary: string; readTime: string }>> = {
  'wiki-boil-kashk': {
    ar: {
      title: 'هل يحتاج كشك سمية المبستر إلى الغلي المسبق؟',
      summary: 'كيف تحمي درجة الحموضة المضبوطة (pH < 4.5) والتعبئة المفرغة من الهواء الكشك بدون حاجة للغلي.',
      readTime: '3 دقائق',
    },
    ru: {
      title: 'Нужно ли кипятить пастеризованный кашк Somayeh?',
      summary: 'Почему контролируемый pH < 4.5 и вакуумное стекло делают продукт готовым к употреблению.',
      readTime: '3 мин чтения',
    },
    de: {
      title: 'Muss pasteurisierter Somayeh-Kashk aufgekocht werden?',
      summary: 'Warum der kontrollierte pH-Wert (< 4,5) und die Vakuum-Abfüllung Sicherheit garantieren.',
      readTime: '3 Min. Lesezeit',
    },
  },
  'wiki-vinegar-benefits': {
    ar: {
      title: 'الفوائد الصحية المثبتة للخل الطبيعي',
      summary: 'دور حمض الخليك العضوي في موازنة سكر الدم والشعور بالشبع وتقوية المناعة.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Научно доказанная польза натурального уксуса',
      summary: 'Роль органической уксусной кислоты в контроле сахара, аппетита и поддержании тонуса.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Gesundheitliche Vorteile von natürlichem Essig',
      summary: 'Wie natürliche Essigsäure Blutzucker, Sättigung und Verdauung positiv unterstützt.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-canned-beans': {
    ar: {
      title: 'القيمة الغذائية لفاصوليا سمية مع الفطر',
      summary: 'مصدر غني بالبروتين النباتي والألياف ومضادات الأكسدة المفيدة لصحة القلب والهضم.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Пищевая ценность консервированной фасоли с грибами',
      summary: 'Отличный источник растительного белка, клетчатки и антиоксидантов за пару минут.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Nährwertprofil von Bohnen mit Champignons',
      summary: 'Pflanzliches Eiweiß, Ballaststoffe und Antioxidantien für Herz und Verdauung.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-lime-benefits': {
    ar: {
      title: 'فوائد عصير الليمون الطبيعي وطرق حفظ عطره',
      summary: 'أهمية فيتامين C في تعزيز المناعة وامتصاص الحديد، والحفظ المثالي في الزجاج.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Польза натурального сока лайма и сохранение аромата',
      summary: 'Витамин С для иммунитета и усвоения железа, а также правила хранения в стекле.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Vorteile von Limettensaft & richtige Lagerung',
      summary: 'Vitamin C für Immunabwehr und Eisenaufnahme sowie optimaler Aromaschutz im Glas.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-dried-kashk': {
    ar: {
      title: 'فوائد الكشك المجفف في الهضم والطاقة اليومية',
      summary: 'معادن الكشك المجفف من كالسيوم وفوسفور وحديد وتوازنه الطبيعي للمعدة.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Традиционная польза сушёного кашка для пищеварения',
      summary: 'Богатый состав минералов (кальций, фосфор, железо) и комфорт для желудка.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Traditionelle Wirkung von getrocknetem Kashk',
      summary: 'Mineralstoffe wie Kalzium, Phosphor und Eisen zur sanften Unterstützung der Verdauung.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-kashk-factory': {
    ar: {
      title: 'كيف يُصنع الكشك التقليدي في مصنع سمية الحديث؟',
      summary: 'مراحل البسترة الحرارية والتجانس المخبرية للحفاظ على الطعم الأصيل والأمان التام.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Как традиционный кашк производят на современном заводе',
      summary: 'Пастеризация, гомогенизация и лабораторный контроль каждой партии в Сафадаште.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Traditioneller Kashk aus moderner Produktion',
      summary: 'Schonende Pasteurisierung, Homogenisierung und Laborkontrolle bei Somayeh.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-kashkam-traits': {
    ar: {
      title: 'الخصائص الغذائية المذهلة لرقائق كشكام',
      summary: 'بروتين مركّز وفيتامين D وفوسفور طبيعي مع قابلية هضم لطيفة لعدم تحمل اللاكتوز.',
      readTime: '5 دقائق',
    },
    ru: {
      title: 'Уникальные свойства Кашкам: белок, витамин D и фосфор',
      summary: 'Высокая плотность молочного белка и естественная ферментация лактозы.',
      readTime: '5 мин чтения',
    },
    de: {
      title: 'Nährstoffkraft von Kashkam: Protein, Vitamin D & Phosphor',
      summary: 'Konzentriertes Milcheiweiß und sanfte Verträglichkeit dank Milchsäuregärung.',
      readTime: '5 Min. Lesezeit',
    },
  },
  'wiki-what-is-kashkam': {
    ar: {
      title: 'ما هو كشكام ولماذا يستبدل المقرمشات المقلية؟',
      summary: 'ربط الأجيال الجديدة بالتغذية الإيرانية الأصيلة في تغليف صحي ثلاثي الطبقات.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Что такое Кашкам и почему он лучше жареных чипсов?',
      summary: 'Здоровый хрустящий снэк в гигиеничной трёхслойной упаковке для всей семьи.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Was ist Kashkam — die gesunde Chips-Alternative?',
      summary: 'Knusprige Tradition neu gedacht in hygienischen Dreischicht-Beuteln.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-kashk-health-6': {
    ar: {
      title: '6 فوائد علمية للكشك في صحة القلب والعضلات والعظام',
      summary: 'من ضبط ضغط الدم بالبوتاسيوم ودعم العضلات حتى مضادات الأكسدة وتقوية العظام.',
      readTime: '5 دقائق',
    },
    ru: {
      title: '6 полезных свойств кашка для здоровья организма',
      summary: 'Низкая калорийность, калий для давления, укрепление костей и поддержка антиоксидантов.',
      readTime: '5 мин чтения',
    },
    de: {
      title: '6 wissenschaftliche Vorteile von Kashk für den Körper',
      summary: 'Kalium für den Blutdruck, kalorienarme Sättigung und starke Knochen.',
      readTime: '5 Min. Lesezeit',
    },
  },
  'wiki-kashk-pregnancy': {
    ar: {
      title: 'دور الكشك المبستر في التغذية الصحية أثناء الحمل',
      summary: 'مصدر آمن للكالسيوم والبروبيوتيك وتخفيف حموضة المعدة للأم والجنين.',
      readTime: '4 دقائق',
    },
    ru: {
      title: 'Пастеризованный кашк в рационе при беременности',
      summary: 'Безопасный источник кальция, пробиотиков и мягкое облегчение изжоги.',
      readTime: '4 мин чтения',
    },
    de: {
      title: 'Pasteurisierter Kashk in der Schwangerschaft',
      summary: 'Sichere Kalziumversorgung, Probiotika und milde Linderung bei Sodbrennen.',
      readTime: '4 Min. Lesezeit',
    },
  },
  'wiki-kashk-skin': {
    ar: {
      title: 'أسرار النضارة والعناية الطبيعية بالبشرة مع الكشك',
      summary: 'فوائد حمض اللاكتيك الطبيعي وببتيدات الألبان في الماسكات المهدئة للبشرة.',
      readTime: '3 دقائق',
    },
    ru: {
      title: 'Натуральный уход и свежесть кожи с кашком',
      summary: 'Традиционные маски с молочными пептидами, зелёным чаем и мёдом.',
      readTime: '3 мин чтения',
    },
    de: {
      title: 'Natürliche Hautpflege mit Milch-Milchsäure aus Kashk',
      summary: 'Traditionelle Masken mit mildem Peeling-Effekt, Honig und Grüntee.',
      readTime: '3 Min. Lesezeit',
    },
  },
};

export function localizeWikiArticle(art: WikiArticle, lang: Lang) {
  if (lang === 'fa') {
    return {
      title: art.titleFa,
      summary: art.summaryFa,
      readTime: art.readTimeFa,
      body: art.bodyFa,
      takeaways: art.keyTakeawaysFa,
    };
  }
  if (lang === 'en') {
    return {
      title: art.titleEn,
      summary: art.summaryEn,
      readTime: art.readTimeEn,
      body: art.bodyEn,
      takeaways: art.keyTakeawaysEn,
    };
  }
  const ex = EXTRA_WIKI_MAP[art.id]?.[lang];
  return {
    title: ex?.title ?? art.titleEn,
    summary: ex?.summary ?? art.summaryEn,
    readTime: ex?.readTime ?? art.readTimeEn,
    body: art.bodyEn,
    takeaways: art.keyTakeawaysEn,
  };
}

const EXTRA_JOBS_MAP: Record<
  string,
  Record<ExtraLang, { title: string; location: string; department: string; experience: string; education: string }>
> = {
  'job-facilities-supervisor': {
    ar: {
      title: 'مشرف المرافق والصيانة الصناعية',
      location: 'مصنع صفادشت',
      department: 'الهندسة والمرافق',
      experience: 'خبرة لا تقل عن 10 سنوات',
      education: 'دبلوم فأعلى',
    },
    ru: {
      title: 'Руководитель инженерной службы и котельной',
      location: 'Завод в Сафадаште',
      department: 'Инженерия и инфраструктура',
      experience: 'Опыт от 10 лет',
      education: 'Среднее специальное / Высшее',
    },
    de: {
      title: 'Leiter Industrieanlagen & Versorgungstechnik',
      location: 'Werk Safadasht',
      department: 'Technik & Anlagenbau',
      experience: 'Mind. 10 Jahre Erfahrung',
      education: 'Fachabschluss oder höher',
    },
  },
  'job-warehouse-logistics': {
    ar: {
      title: 'أخصائي المستودعات والخدمات اللوجستية',
      location: 'مصنع صفادشت',
      department: 'سلسلة الإمداد والمستودعات',
      experience: 'خبرة لا تقل عن 3 سنوات',
      education: 'دبلوم فأعلى',
    },
    ru: {
      title: 'Специалист склада и логистики',
      location: 'Завод в Сафадаште',
      department: 'Логистика и складской учёт',
      experience: 'Опыт от 3 лет',
      education: 'Среднее специальное / Высшее',
    },
    de: {
      title: 'Mitarbeiter Lager & Logistik',
      location: 'Werk Safadasht',
      department: 'Supply Chain & Lager',
      experience: 'Mind. 3 Jahre Erfahrung',
      education: 'Fachabschluss oder höher',
    },
  },
  'job-tax-accountant': {
    ar: {
      title: 'أخصائي المحاسبة الضريبية',
      location: 'جنت آباد، طهران',
      department: 'المالية والضرائب',
      experience: 'خبرة لا تقل عن 5 سنوات',
      education: 'بكالوريوس محاسبة / مالية',
    },
    ru: {
      title: 'Ведущий налоговый бухгалтер',
      location: 'Джаннат-Абад, Тегеран',
      department: 'Финансы и налоги',
      experience: 'Опыт от 5 лет',
      education: 'Высшее (Бухучёт / Финансы)',
    },
    de: {
      title: 'Spezialist Steuerbuchhaltung',
      location: 'Zentrale Teheran',
      department: 'Finanzen & Steuern',
      experience: 'Mind. 5 Jahre Erfahrung',
      education: 'Studium Rechnungswesen / Finanzen',
    },
  },
  'job-senior-accountant': {
    ar: {
      title: 'أخصائي المحاسبة والتدقيق الداخلي',
      location: 'جنت آباد، طهران',
      department: 'المالية والرقابة الداخلية',
      experience: 'خبرة لا تقل عن 5 سنوات',
      education: 'بكالوريوس محاسبة / تدقيق',
    },
    ru: {
      title: 'Специалист по бухгалтерии и аудиту',
      location: 'Джаннат-Абад, Тегеран',
      department: 'Финансы и внутренний контроль',
      experience: 'Опыт от 5 лет',
      education: 'Высшее (Бухучёт / Аудит)',
    },
    de: {
      title: 'Spezialist Finanzbuchhaltung & Audit',
      location: 'Zentrale Teheran',
      department: 'Finanzen & Interne Kontrolle',
      experience: 'Mind. 5 Jahre Erfahrung',
      education: 'Studium Rechnungswesen / Audit',
    },
  },
};

export function localizeJobOpening(job: JobOpening, lang: Lang) {
  if (lang === 'fa') {
    return {
      title: job.titleFa,
      location: job.locationFa,
      department: job.departmentFa,
      experience: job.experienceFa,
      education: job.educationFa,
      requirements: job.requirementsFa,
    };
  }
  if (lang === 'en') {
    return {
      title: job.titleEn,
      location: job.locationEn,
      department: job.departmentEn,
      experience: job.experienceEn,
      education: job.educationEn,
      requirements: job.requirementsEn,
    };
  }
  const ex = EXTRA_JOBS_MAP[job.id]?.[lang];
  return {
    title: ex?.title ?? job.titleEn,
    location: ex?.location ?? job.locationEn,
    department: ex?.department ?? job.departmentEn,
    experience: ex?.experience ?? job.experienceEn,
    education: ex?.education ?? job.educationEn,
    requirements: job.requirementsEn,
  };
}

const EXTRA_RECIPES_MAP: Record<string, Record<ExtraLang, { title: string; desc: string; prep: string; servings: string }>> = {
  'ash-reshteh': {
    ar: {
      title: 'آش رشته الإيراني الأصيل مع كشك سمية المخملي',
      desc: 'مزيج الأعشاب الطازجة والبقوليات وشعيرية الآش مزيناً بالكشك المبستر والنعناع.',
      prep: '90 دقيقة',
      servings: '6 أشخاص',
    },
    ru: {
      title: 'Классический персидский суп Аш Реште с кашком',
      desc: 'Наваристый суп с зеленью, бобовыми, лапшой Реште и нежным кашком Somayeh.',
      prep: '90 мин',
      servings: '6 порций',
    },
    de: {
      title: 'Klassische persische Ash-Reshteh-Suppe mit Kashk',
      desc: 'Kräuter, Hülsenfrüchte und Reshte-Nudeln verfeinert mit samtigem Somayeh-Kashk.',
      prep: '90 Min.',
      servings: '6 Portionen',
    },
  },
  'kashk-bademjan': {
    ar: {
      title: 'متبل كشك الباذنجان الكريمي بالجوز والنعناع',
      desc: 'باذنجان مشوي ومهروس ممزوج مباشرة مع كشك سمية بالنعناع والثوم.',
      prep: '35 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Закуска Кашк-е Бадемжан с орехами и мятой',
      desc: 'Печёные баклажаны с пастеризованным мятно-чесночным кашком Somayeh.',
      prep: '35 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Cremiges Kashk-e Bademjan mit Walnüssen',
      desc: 'Geröstete Auberginen direkt verfeinert mit Minz-Knoblauch-Kashk.',
      prep: '35 Min.',
      servings: '4 Portionen',
    },
  },
  fesenjan: {
    ar: {
      title: 'يخنة الفسنجان الياقوتية بدبس رمان سمية',
      desc: 'جوز محمص مطهو ببطء في صلصة دبس الرمان 350 جم بتوازن مذهل.',
      prep: '120 دقيقة',
      servings: '5 أشخاص',
    },
    ru: {
      title: 'Рубиновое рагу Фесенджан с гранатовой пастой',
      desc: 'Томлёные грецкие орехи в густой рубиновой гранатовой пасте Somayeh 350 г.',
      prep: '120 мин',
      servings: '5 порций',
    },
    de: {
      title: 'Rubinrotes Walnuss-Fesenjan mit Granatapfelmark',
      desc: 'Langsam geschmorte Walnüsse in glänzendem Somayeh-Granatapfelmark.',
      prep: '120 Min.',
      servings: '5 Portionen',
    },
  },
  'khorsht-sheshandaz': {
    ar: {
      title: 'مرق شش انداز النباتي بصلصة الرمان',
      desc: 'وصفة شمال إيران التقليدية بالباذنجان والجوز وبصل الكراميل وصلصة الرمان.',
      prep: '45 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Традиционное овощное рагу Шешандаз с гранатом',
      desc: 'Ароматное блюдо севера Ирана с баклажанами, орехами и гранатовым соусом.',
      prep: '45 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Vegetarisches Shesh-Andaz mit Granatapfelsauce',
      desc: 'Aromatisches nordiranisches Auberginen-Walnuss-Gericht.',
      prep: '45 Min.',
      servings: '4 Portionen',
    },
  },
  'krem-golab-limo': {
    ar: {
      title: 'بودينغ ماء الورد وعصير الليمون المخملي',
      desc: 'حلوى باردة فاخرة تجمع عطر ماء الورد الدمشقي وانتعاش عصير الليمون الطبيعي.',
      prep: '25 دقيقة',
      servings: '6 أشخاص',
    },
    ru: {
      title: 'Нежный крем-пудинг с розовой водой и лаймом',
      desc: 'Освежающий десерт с ароматом дамасской розы и соком лайма Somayeh.',
      prep: '25 мин',
      servings: '6 порций',
    },
    de: {
      title: 'Feine Rosenwasser-Limetten-Creme',
      desc: 'Chilled Dessert mit reinem Rosenwasser und frischem Limettensaft.',
      prep: '25 Min.',
      servings: '6 Portionen',
    },
  },
  'meatball-serke': {
    ar: {
      title: 'كرات اللحم الملمعة بخل التفاح الطبيعي',
      desc: 'كرات لحم طرية مطهوة بصلصة لامعة من خل التفاح الطبيعي لسمية.',
      prep: '40 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Митболы в кисло-сладкой глазури с яблочным уксусом',
      desc: 'Сочные мясные шарики под пикантным соусом на яблочном уксусе Somayeh.',
      prep: '40 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Glasierte Hackbällchen mit Apfelessig',
      desc: 'Saftige Fleischbällchen in würziger Apfelessig-Reduktion.',
      prep: '40 Min.',
      servings: '4 Portionen',
    },
  },
  'snack-goosht': {
    ar: {
      title: 'توست اللحم والجبن السريع بصلصة سمية',
      desc: 'وجبة عشاء أو عصرية مقرمشة تُحضر في 30 دقيقة بصلصة المكرونة المعلبة.',
      prep: '30 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Горячие тосты с мясным соусом и сыром за 30 минут',
      desc: 'Быстрая хрустящая закуска с домашним соусом для пасты Somayeh и чипсами Кашкам.',
      prep: '30 мин',
      servings: '4 порции',
    },
    de: {
      title: '30-Minuten-Fleisch-Käse-Toast',
      desc: 'Schnelle knusprige Sandwiches mit Somayeh Pastasauce und Kashkam.',
      prep: '30 Min.',
      servings: '4 Portionen',
    },
  },
  'pich-anar': {
    ar: {
      title: 'لفائف المعجنات المقرمشة باللحم ودبس الرمان',
      desc: 'مقبلات ذهبية مقرمشة محشوة باللحم المتبل بدبس الرمان 350 جم.',
      prep: '50 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Хрустящие рулетики с мясом и гранатовой пастой',
      desc: 'Слоёная золотистая выпечка с сочной начинкой в гранатовой глазури.',
      prep: '50 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Knusprige Fleisch-Granatapfel-Röllchen',
      desc: 'Goldbrauner Blätterteig gefüllt mit würzigem Fleisch und Granatapfelmark.',
      prep: '50 Min.',
      servings: '4 Portionen',
    },
  },
  'bademjan-kashk': {
    ar: {
      title: 'باذنجان محشي مخبوز مع كشك سمية',
      desc: 'طبق خفيف وشهي يجمع الباذنجان المشوي مع الكشك الكريمي والنعناع.',
      prep: '40 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Фаршированные баклажаны под соусом кашк',
      desc: 'Лёгкое домашнее блюдо, запечённое под густым пастеризованным кашком.',
      prep: '40 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Gefüllte Auberginen mit Somayeh-Kashk überbacken',
      desc: 'Leichtes Ofengericht mit gerösteten Walnüssen und samtigem Kashk.',
      prep: '40 Min.',
      servings: '4 Portionen',
    },
  },
  'koofteh-kashk': {
    ar: {
      title: 'كفتة الدجاج بصلصة كشك النعناع والثوم',
      desc: 'كرات دجاج طرية مطهوة بلطف في كشك سمية المنكه بالثوم والنعناع.',
      prep: '45 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Нежные куриные кюфта в сливочном кашке',
      desc: 'Куриные тефтельки в ароматном кашке с мятой и чесноком Somayeh.',
      prep: '45 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Hähnchen-Kofteh in Minz-Knoblauch-Kashk',
      desc: 'Saftige Hähnchenbällchen in würzigem Somayeh-Kashk geschmort.',
      prep: '45 Min.',
      servings: '4 Portionen',
    },
  },
  'dolmeh-serke': {
    ar: {
      title: 'محشي الملفوف بتتبيلة خل التفاح الطبيعي',
      desc: 'ورق ملفوف طري محشو بالأرز والأعشاب في صلصة خل التفاح الحلوة والحامضة.',
      prep: '65 دقيقة',
      servings: '5 أشخاص',
    },
    ru: {
      title: 'Голубцы Долма в кисло-сладком соусе на яблочном уксусе',
      desc: 'Традиционные рулетики из капусты с зеленью в глазури из уксуса Somayeh.',
      prep: '65 мин',
      servings: '5 порций',
    },
    de: {
      title: 'Kohlrouladen (Dolmeh) mit Apfelessig-Glasur',
      desc: 'Zarte geschmorte Kohlblätter in süß-saurer Apfelessigsauce.',
      prep: '65 Min.',
      servings: '5 Portionen',
    },
  },
  'morgh-torsh': {
    ar: {
      title: 'دجاج مرق ترش الجيلاني بعصير الحصرم والليمون',
      desc: 'طبق الشمال الإيراني الشهير بالأعشاب الخضراء والجوز وحصرم وليمون سمية.',
      prep: '75 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Гилянская курица Морг-Торш с зеленью и вержусом',
      desc: 'Знаменитое блюдо Каспия с пряными травами, орехами и вержусом Somayeh.',
      prep: '75 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Gilanisches Kräuterhähnchen (Morgh-e Torsh)',
      desc: 'Nordiranischer Klassiker mit Walnüssen, Kräutern, Verjus und Limettensaft.',
      prep: '75 Min.',
      servings: '4 Portionen',
    },
  },
  'casserole-kashk': {
    ar: {
      title: 'طاجن العدس الدافئ مع كشك سمية 460 جم',
      desc: 'وجبة دافئة غنية بالبروتين والألياف من العدس المخبوز مع الكشك الكريمي.',
      prep: '40 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Тёплая запеканка с чечевицей и кашком',
      desc: 'Сытное белковое блюдо из зелёной чечевицы под густым кашком 460 г.',
      prep: '40 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Warmer Linsen-Kashk-Auflauf',
      desc: 'Eiweißreicher Auflauf aus grünen Linsen überzogen mit cremigem Kashk.',
      prep: '40 Min.',
      servings: '4 Portionen',
    },
  },
  'polo-anar': {
    ar: {
      title: 'أرز الزعفران المقلوب بالدجاج ودبس الرمان',
      desc: 'أرز ذهبي مقرمش محشو بالدجاج المتبل بالزعفران ودبس رمان سمية 350 جم.',
      prep: '65 دقيقة',
      servings: '5 أشخاص',
    },
    ru: {
      title: 'Хрустящий плов с курицей и гранатовой пастой',
      desc: 'Праздничный шафрановый рис с золотистой корочкой и курицей в гранате.',
      prep: '65 мин',
      servings: '5 порций',
    },
    de: {
      title: 'Knuspriger Safran-Reiskuchen mit Hähnchen & Granatapfel',
      desc: 'Festlicher Tahdig-Reis geschichtet mit Granatapfel-Hähnchen.',
      prep: '65 Min.',
      servings: '5 Portionen',
    },
  },
  'salad-zeytoon': {
    ar: {
      title: 'سلطة الزيتون والذرة الفورية بعصير الليمون',
      desc: 'سلطة ضيافة منعشة وسريعة مع ذرة سمية الحلوة وتتبيلة الليمون الطبيعي.',
      prep: '15 دقيقة',
      servings: '4 أشخاص',
    },
    ru: {
      title: 'Средиземноморский салат с оливками, кукурузой и лаймом',
      desc: 'Освежающий яркий салат за 15 минут с кукурузой и соком лайма Somayeh.',
      prep: '15 мин',
      servings: '4 порции',
    },
    de: {
      title: 'Schneller Oliven-Mais-Salat mit Limette',
      desc: 'Frischer Partysalat in 15 Minuten mit Somayeh-Mais und Limettendressing.',
      prep: '15 Min.',
      servings: '4 Portionen',
    },
  },
};

export function localizeRecipe(r: BentoRecipe, lang: Lang) {
  if (lang === 'fa') {
    return {
      tag: r.tagFa,
      title: r.titleFa,
      desc: r.descFa,
      prep: r.prepTimeFa,
      servings: r.servingsFa,
      ingredients: r.ingredientsFa,
      steps: r.stepsFa,
    };
  }
  if (lang === 'en') {
    return {
      tag: r.tagEn,
      title: r.titleEn,
      desc: r.descEn,
      prep: r.prepTimeEn,
      servings: r.servingsEn,
      ingredients: r.ingredientsEn,
      steps: r.stepsEn,
    };
  }
  const ex = EXTRA_RECIPES_MAP[r.id]?.[lang];
  return {
    tag: r.tagEn,
    title: ex?.title ?? r.titleEn,
    desc: ex?.desc ?? r.descEn,
    prep: ex?.prep ?? r.prepTimeEn,
    servings: ex?.servings ?? r.servingsEn,
    ingredients: r.ingredientsEn,
    steps: r.stepsEn,
  };
}

const EXTRA_MILESTONES_MAP: Record<string, Record<ExtraLang, { year: string; title: string; desc: string }>> = {
  '1980': {
    ar: { year: '1980', title: 'الانطلاقة بعصير الليمون الطبيعي', desc: 'تأسيس شركة سمية وتقديم عصير الليمون الطبيعي النقي للمائدة.' },
    ru: { year: '1980', title: 'Старт с натурального сока лайма', desc: 'Основание Somayeh Food Products Co. и запуск линии цитрусового сока.' },
    de: { year: '1980', title: 'Gründung mit reinem Limettensaft', desc: 'Aufbau der Produktion naturreiner Zitrussäfte mit vollem Aromaschutz.' },
  },
  'Industrial Pioneer': {
    ar: { year: 'ريادة صناعية', title: 'أول كشك سائل مبستر في إيران', desc: 'تطوير الإنتاج الصناعي الصحي للكشك بدون مواد حافظة.' },
    ru: { year: 'Новаторство', title: 'Первый пастеризованный кашк в Иране', desc: 'Индустриализация традиционного кашка без добавления консервантов.' },
    de: { year: 'Branchenpionier', title: 'Irans erster pasteurisierter Kashk', desc: 'Hygienische Pasteurisierung ohne Konservierungsstoffe.' },
  },
  'Safadasht Plant': {
    ar: { year: 'مصنع صفادشت', title: 'مجمع إنتاج حديث بمساحة 10,000 م²', desc: 'توسيع خطوط دبس الرمان والمعلبات واعتمادات DAS البريطانية.' },
    ru: { year: 'Сафадашт', title: 'Современный комплекс 10 000 м²', desc: 'Запуск новых линий и сертификация ISO 9001, ISO 22000 и HACCP.' },
    de: { year: 'Werk Safadasht', title: '10.000 m² Produktionsstätte', desc: 'Ausbau auf Konserven, Destillate & Zertifizierung nach ISO / HACCP.' },
  },
  'Global & Kashkam': {
    ar: { year: 'ابتكار وعالمية', title: 'إطلاق كشكام والتصدير إلى 7 دول', desc: 'ابتكار شرائح الكشك المقرمشة وتوسيع التصدير إلى أوروبا والخليج وأمريكا.' },
    ru: { year: 'Мир и Кашкам', title: 'Инновация Кашкам и 7 стран экспорта', desc: 'Выпуск хрустящих белковых пластинок Кашкам и мировые поставки.' },
    de: { year: 'Global & Kashkam', title: 'Kashkam-Innovation & 7 Exportmärkte', desc: 'Markteinführung knuspriger Kashkam-Chips und weltweiter Export.' },
  },
};

export function localizeMilestone(m: TimelineMilestone, lang: Lang) {
  if (lang === 'fa') return { year: m.yearFa, title: m.titleFa, desc: m.descFa };
  if (lang === 'en') return { year: m.yearEn, title: m.titleEn, desc: m.descEn };
  const ex = EXTRA_MILESTONES_MAP[m.yearEn]?.[lang];
  return ex ?? { year: m.yearEn, title: m.titleEn, desc: m.descEn };
}

export function localizeAward(a: AwardItem, lang: Lang) {
  if (lang === 'fa') return { title: a.titleFa, issuer: a.issuerFa, year: a.yearFa };
  return { title: a.titleEn, issuer: a.issuerEn, year: a.yearEn };
}

const EXTRA_VALUES_MAP: Record<string, Record<ExtraLang, string>> = {
  v1: { ar: 'الاحترام والأمانة', ru: 'Уважение и честность', de: 'Respekt & Integrität' },
  v2: { ar: 'التعاون والعمل الجماعي', ru: 'Командная работа', de: 'Teamarbeit & Kooperation' },
  v3: { ar: 'المسؤولية والالتزام', ru: 'Ответственность', de: 'Verantwortungsbewusstsein' },
  v4: { ar: 'التركيز على العميل', ru: 'Клиентоориентированность', de: 'Kundenorientierung' },
  v5: { ar: 'التحسين المستمر', ru: 'Непрерывное улучшение', de: 'Kontinuierliche Verbesserung' },
  v6: { ar: 'معايير النظافة والسلامة', ru: 'Гигиена и безопасность', de: 'Strenge Lebensmittelsicherheit' },
  v7: { ar: 'الانضباط التشغيلي', ru: 'Дисциплина процессов', de: 'Operative Disziplin' },
  v8: { ar: 'الإبداع والابتكار', ru: 'Креативность и инновации', de: 'Kreativität & Innovation' },
};

export function localizeCoreValue(id: string, fa: string, en: string, lang: Lang): string {
  if (lang === 'fa') return fa;
  if (lang === 'en') return en;
  return EXTRA_VALUES_MAP[id]?.[lang] ?? en;
}
