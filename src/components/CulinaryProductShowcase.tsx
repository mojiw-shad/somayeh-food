import React, { useState } from 'react';
import { Expand, Utensils, ZoomIn } from 'lucide-react';
import { isRtl, Lang } from '../data/i18n';
import { getConciseVariantLabel, getProductText, PAGES_I18N } from '../data/locales';
import { CategoryId, ProductItem, formatWeight } from '../data/products';

export interface CulinarySceneMeta {
  image: string;
  caption: Record<Lang, string>;
}

const CATEGORY_CULINARY_SCENES: Record<CategoryId, CulinarySceneMeta> = {
  kashk: {
    image: './assets/culinary/ash_reshteh.webp',
    caption: {
      fa: 'سرو با آش رشته مجلسی، نعناداغ و کشک بادمجان',
      en: 'Served over Persian Ash Reshteh & roasted eggplant',
      ar: 'يُقدم مع حساء الآش التقليدي والباذنجان المشوي',
      ru: 'Подача с традиционным супом Аш-Реште и мятой',
      de: 'Serviert auf persischem Kräutersuppen-Eintopf (Ash)',
    },
  },
  kashkam: {
    image: './assets/culinary/kashkam_crisps.webp',
    caption: {
      fa: 'ورقه‌های ترد کشک خشک طبیعی بدون یک قطره روغن',
      en: 'Crispy baked dried-whey slices with zero frying oil',
      ar: 'رقائق كشك مجففة ومقرمشة بدون نقطة زيت قلي',
      ru: 'Хрустящие белковые ломтики сушёного кашка без масла',
      de: 'Knusprig gebackene Kashk-Chips ohne Frittieröl',
    },
  },
  'lime-juice': {
    image: './assets/culinary/lime_saffron_kebab.webp',
    caption: {
      fa: 'طراوت لیموی تازه کنار جوجه‌کباب زعفرانی و سالاد شیرازی',
      en: 'Fresh-squeezed lime brightness for saffron kebab & Shirazi salad',
      ar: 'انتعاش الليمون الطبيعي مع كباب الزعفران وسلطة الشيرازي',
      ru: 'Свежесть лайма к шафрановому кебабу и салату Ширази',
      de: 'Frische Limette zu Safran-Kebab und Shirazi-Salat',
    },
  },
  'sour-grape': {
    image: './assets/recipes/morgh_torsh.webp',
    caption: {
      fa: 'چاشنی اصیل مرغ ترش گیلانی، خورش قیمه و سالاد فصل',
      en: 'Tangy verjuice finish for Northern herb stews & salads',
      ar: 'لمسة الحصرم الأصيلة لليخنات التقليدية والسلطات',
      ru: 'Натуральный вержус для пряных рагу и свежих салатов',
      de: 'Aromatischer Verjus für Kräutergerichte und Salate',
    },
  },
  pomegranate: {
    image: './assets/culinary/fesenjan_pomegranate.webp',
    caption: {
      fa: 'رنگ و طعم یاقوتی در خورش فسنجان گردویی و زیتون پرورده',
      en: 'Velvety ruby reduction for walnut Fesenjan & marinades',
      ar: 'قوام ياقوتي غني ليخنة الفسنجان بالجوز والمقبلات',
      ru: 'Рубиновый соус для орехового рагу Фесенджан',
      de: 'Rubinrotes Granatapfelmark für Walnuss-Fesenjan',
    },
  },
  'herbal-extracts': {
    image: './assets/recipes/krem_golab_limo.webp',
    caption: {
      fa: 'عطر تقطیر سنتی در دسرهای زعفرانی، شربت و چای ایرانی',
      en: 'Steam-distilled botanical aroma for desserts & sharbats',
      ar: 'عبق المقطرات الطبيعية للحلويات الشرقية والمشروبات',
      ru: 'Тонкий аромат дистиллятов для десертов и напитков',
      de: 'Feines Destillat-Aroma für Desserts und Erfrischungen',
    },
  },
  syrup: {
    image: './assets/recipes/krem_golab_limo.webp',
    caption: {
      fa: 'شربت خنک سکنجبین سنتی همراه با کاهوی ترد و نعنا',
      en: 'Chilled traditional mint-vinegar Sekanjabin refreshment',
      ar: 'شراب السكنجبين المنعش بالنعناع الطازج',
      ru: 'Освежающий традиционный сироп Секанджабин с мятой',
      de: 'Erfrischender Sekanjabin-Minzsirup auf Eis',
    },
  },
  vinegar: {
    image: './assets/recipes/dolmeh_serke.webp',
    caption: {
      fa: 'تخمیر طبیعی برای دلمه، سس سالاد و ترشی‌های خانگی',
      en: 'Naturally fermented acidity for dolmeh, pickles & dressings',
      ar: 'خل طبيعي التخمير للمحاشي والمخللات والسلطات',
      ru: 'Натуральный уксус для долмы, маринадов и заправок',
      de: 'Natürlich vergorener Essig für Dolmeh und Dressings',
    },
  },
  'canned-food': {
    image: './assets/recipes/snack_goosht.webp',
    caption: {
      fa: 'خوراک‌های آماده و خوش‌طعم خانگی در چند دقیقه',
      en: 'Hearty slow-cooked pantry dishes ready to serve in minutes',
      ar: 'أطباق منزلية شهية جاهزة للتقديم في دقائق',
      ru: 'Сытные готовые блюда по-домашнему за пару минут',
      de: 'Herzhafte, tafelfertige Gerichte in wenigen Minuten',
    },
  },
  reshte: {
    image: './assets/culinary/ash_reshteh.webp',
    caption: {
      fa: 'قوام و لعاب بی‌نقص در آش رشته مجلسی ایرانی',
      en: 'Artisanal wheat noodles holding firm texture in herb Ash',
      ar: 'شعيرية قمح متماسكة مثالية لحساء الآش الإيراني',
      ru: 'Пшеничная лапша идеальной плотности для супа Аш',
      de: 'Kochfeste Weizennudeln für traditionelle Ash-Suppe',
    },
  },
  'animal-oil': {
    image: './assets/culinary/persian_sofreh.webp',
    caption: {
      fa: 'عطر اصیل روغن حیوانی روی برنج زعفرانی و ته‌دیگ طلایی',
      en: 'Pure pasture ghee aroma over saffron rice & golden tahdig',
      ar: 'عبق السمن الحيواني النقي مع الأرز بالزعفران',
      ru: 'Ароматное топлёное масло для шафранового плова',
      de: 'Reines Butterschmalz für duftenden Safranreis',
    },
  },
};

const PRODUCT_SPECIFIC_SCENES: Record<string, CulinarySceneMeta> = {
  'kashk-glass-230': {
    image: './assets/culinary/kashk_bademjan.webp',
    caption: {
      fa: 'کشک بادمجان گردویی با کشک خالص و بدون نگهدارنده سمیه',
      en: 'Smoky Kashk-e Bademjan garnished with walnuts & fried mint',
      ar: 'كشك الباذنجان بالجوز والنعناع مع كشك سمية المبستر',
      ru: 'Баклажаны с грецким орехом под бархатистым кашком',
      de: 'Geröstete Auberginen mit Walnüssen und Somayeh-Kashk',
    },
  },
  'kashk-flavored-230': {
    image: './assets/recipes/koofteh_kashk.webp',
    caption: {
      fa: 'آماده مصرف با عطر نعنا و سیر طبیعی بدون نیاز به تفت دادن',
      en: 'Infused with aromatic dried mint & sautéed garlic, ready to drizzle',
      ar: 'جاهز للتقديم بنكهة النعناع والثوم الطبيعي',
      ru: 'Готовый к подаче кашк с ароматной мятой и чесноком',
      de: 'Servierfertig verfeinert mit Minze und Knoblauch',
    },
  },
  'pomegranate-paste-285': {
    image: './assets/recipes/salad_zeytoon.webp',
    caption: {
      fa: 'چاشنی بی‌نظیر زیتون پرورده شمال، اکبرجوجه و سالاد انار',
      en: 'Rich ruby tang for Caspian marinated olives & poultry glazes',
      ar: 'مثالي لتتبيل الزيتون المتبل والدجاج المشوي بالرمان',
      ru: 'Густая гранатовая паста для маринованных оливок и птицы',
      de: 'Aromatisch zu eingelegten Oliven und Geflügel',
    },
  },
};

export function getCulinarySceneForProduct(product: ProductItem): CulinarySceneMeta {
  return PRODUCT_SPECIFIC_SCENES[product.id] ?? CATEGORY_CULINARY_SCENES[product.category];
}

interface CulinaryProductShowcaseProps {
  product: ProductItem;
  lang: Lang;
  onInspect?: (product: ProductItem) => void;
  showInspectButton?: boolean;
  dark?: boolean;
  heightClass?: string;
  roundedClass?: string;
  badge?: string;
}

/**
 * Editorial Food-First Product Showcase (zero WebGL):
 * Pairs genuine mouth-watering Persian dish photography with the high-res product packshot
 * for instant rendering on mobile networks and maximum culinary appetite appeal.
 */
export const CulinaryProductShowcase: React.FC<CulinaryProductShowcaseProps> = ({
  product,
  lang,
  onInspect,
  showInspectButton = true,
  dark = false,
  heightClass = 'h-[370px] sm:h-[440px]',
  roundedClass = 'rounded-[32px]',
  badge,
}) => {
  const ui = PAGES_I18N[lang];
  const prodText = getProductText(product, lang);
  const scene = getCulinarySceneForProduct(product);
  const rtl = isRtl(lang);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div
      onClick={() => onInspect ? onInspect(product) : setZoomed((z) => !z)}
      className={`group relative w-full overflow-hidden select-none cursor-pointer ${roundedClass} ${heightClass} ${
        dark
          ? 'border border-[#B49559]/35 bg-[#1B1510]'
          : 'border border-[#B49559]/24 bg-[#FAF6EE]'
      }`}
    >
      {/* Background Real Food Photography Layer (Split / Atmospheric Framing) */}
      <div className="absolute inset-0">
        <img
          src={scene.image}
          alt={scene.caption[lang]}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        {/* Directional Editorial Split Scrim: cradles packshot on start edge while leaving plated food vivid & clear */}
        <div
          className="absolute inset-0"
          style={{
            background: dark
              ? `linear-gradient(${rtl ? 'to left' : 'to right'}, rgba(20,15,11,0.86) 0%, rgba(24,18,14,0.52) 36%, rgba(18,14,10,0.08) 72%)`
              : `linear-gradient(${rtl ? 'to left' : 'to right'}, rgba(252,249,243,0.92) 0%, rgba(250,245,236,0.58) 36%, rgba(26,19,14,0.06) 72%)`,
          }}
        />
        {/* Bottom Culinary Caption Vignette */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#19130E]/82 via-[#19130E]/32 to-transparent" />
      </div>

      {/* Top Bar: Concise Variant Pill + Zoom Trigger */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-4 pt-4">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold backdrop-blur-md ${
            dark
              ? 'border-[#B49559]/40 bg-[#1B1510]/85 text-[#F2E3C6]'
              : 'border-[#B49559]/30 bg-white/92 text-[#5F4D35] shadow-2xs'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
          <span className="line-clamp-1">
            {badge ?? `${getConciseVariantLabel(product, lang)} • ${formatWeight(product.weight, lang)}`}
          </span>
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((v) => !v);
          }}
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition cursor-pointer ${
            dark
              ? 'border-white/20 bg-black/45 text-white hover:bg-black/65'
              : 'border-[#887050]/25 bg-white/90 text-[#1E1914] hover:bg-white'
          }`}
          aria-label={prodText.name}
        >
          <ZoomIn className="h-3.5 w-3.5 text-[#E02020]" />
        </button>
      </div>

      {/* Foreground Tactile Packshot Resting on Studio Pedestal */}
      <div className="relative z-10 flex h-[calc(100%-6.2rem)] items-center justify-start px-6 sm:px-10">
        <div className="relative flex h-full max-h-[250px] sm:max-h-[295px] items-center justify-center">
          {/* Grounded Contact Shadow Under Real Packshot */}
          <div className="pointer-events-none absolute -bottom-2 left-1/2 h-5 w-32 -translate-x-1/2 rounded-full bg-[#1A130D]/35 blur-md" />
          <img
            src={product.image}
            alt={prodText.name}
            loading="lazy"
            decoding="async"
            className={`relative h-full w-auto object-contain drop-shadow-[0_22px_34px_rgba(20,14,9,0.34)] transition-transform duration-500 ${
              zoomed ? 'scale-112' : 'group-hover:-translate-y-1 group-hover:scale-105'
            }`}
          />
        </div>
      </div>

      {/* Bottom Bar: Real Food Pairing Note + Optional Inspect CTA */}
      <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between gap-3">
        <div className="inline-flex min-w-0 items-center gap-2 rounded-full border border-white/18 bg-[#1A140F]/75 px-3.5 py-1.5 text-[11px] font-medium text-[#FAF5EC] backdrop-blur-md">
          <Utensils className="h-3.5 w-3.5 shrink-0 text-[#E6C480]" />
          <span className="truncate">{scene.caption[lang]}</span>
        </div>

        {onInspect && showInspectButton && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E02020] px-4 py-1.5 text-[11px] font-semibold text-white shadow-md transition hover:bg-[#B81818] cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>{ui.detailsBtn}</span>
          </button>
        )}
      </div>
    </div>
  );
};
