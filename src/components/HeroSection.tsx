import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Expand, ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { getProductText, PAGES_I18N } from '../data/locales';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';
import { getCulinarySceneForProduct } from './CulinaryProductShowcase';

// Lazy-load Three.js 3D stage ONLY in the Hero after initial paint so first paint is instant
const LazyInlineProduct3DStage = lazy(() =>
  import('./InlineProduct3DStage').then((m) => ({ default: m.InlineProduct3DStage }))
);

interface HeroSectionProps {
  lang: Lang;
  isDark?: boolean;
  onInspectProduct: (product: ProductItem) => void;
  onNavigate: (id: string) => void;
}

const HERO_LABELS: Record<string, Record<Lang, string>> = {
  'kashkam-classic-25': { fa: 'کشکام', en: 'Kashkam', ar: 'كشكام', ru: 'Кашкам', de: 'Kashkam' },
  'kashk-glass-470': { fa: 'کشک مایع', en: 'Kashk', ar: 'كشك', ru: 'Кашк', de: 'Kashk' },
  'lime-glass-500': { fa: 'آبلیمو', en: 'Lime', ar: 'ليمون', ru: 'Лайм', de: 'Limette' },
  'pomegranate-paste-350': { fa: 'رب انار', en: 'Pomegranate', ar: 'رمان', ru: 'Гранат', de: 'Granatapfel' },
  'rosewater-glass-490': { fa: 'گلاب', en: 'Rosewater', ar: 'ماء ورد', ru: 'Роза', de: 'Rosenwasser' },
};

const SOFREH_BANNER: Record<
  Lang,
  { tag: string; title: string; pills: [string, string, string] }
> = {
  fa: {
    tag: 'اصالت مواد اولیه و طعم خانگی',
    title: 'از باغ‌های لیمو و انار تا کشک مخملی؛ طعم واقعی سفره ایرانی',
    pills: ['کشک پاستوریزه بدون نگهدارنده', 'عصاره‌گیری از میوه تازه ایران', 'تولید تحت استاندارد HACCP و سیب سلامت'],
  },
  en: {
    tag: 'FARM-TO-TABLE PERSIAN PANTRY',
    title: 'From Iranian Citrus & Pomegranate Orchards to Today’s Family Table',
    pills: ['Preservative-Free Pasteurized Kashk', 'Fresh-Pressed Domestic Harvests', 'HACCP & ISO 22000 Certified'],
  },
  ar: {
    tag: 'مكونات طبيعية وأصالة المذاق',
    title: 'من بساتين الليمون والرمان إلى الكشك المخملي على مائدة العائلة',
    pills: ['كشك مبستر بدون مواد حافظة', 'عصائر طبيعية من المحاصيل الطازجة', 'معتمد بشهادات HACCP وISO 22000'],
  },
  ru: {
    tag: 'НАТУРАЛЬНЫЕ ИНГРЕДИЕНТЫ И ТРАДИЦИИ',
    title: 'От гранатовых и цитрусовых садов до бархатистого кашка на вашем столе',
    pills: ['Кашк без консервантов', 'Прямой отжим свежих плодов', 'Сертификация HACCP и ISO 22000'],
  },
  de: {
    tag: 'NATURREINE ZUTATEN & HANDWERK',
    title: 'Von persischen Zitrus- und Granatapfelgärten direkt auf den Familientisch',
    pills: ['Kashk ohne Konservierungsstoffe', 'Direktsaft aus frischer Ernte', 'Zertifiziert nach HACCP & ISO 22000'],
  },
};

const HERO_IDS = Object.keys(HERO_LABELS);

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  isDark = false,
  onInspectProduct,
  onNavigate,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const sofreh = SOFREH_BANNER[lang];

  const featuredList = useMemo(
    () =>
      HERO_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is ProductItem => Boolean(p)
      ),
    []
  );

  // Default to flagship Pasteurized Kashk / Kashkam lineup
  const [selectedId, setSelectedId] = useState<string>(featuredList[0]?.id ?? 'kashkam-classic-25');
  // Defer Three.js download until after initial HTML/CSS/image paint completes
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setEnable3D(true);
    }, 280);
    return () => window.clearTimeout(timer);
  }, []);

  const activeProduct = featuredList.find((p) => p.id === selectedId) ?? featuredList[0];
  const activeProdText = getProductText(activeProduct, lang);
  const activeCulinary = getCulinarySceneForProduct(activeProduct);
  const badgeText =
    lang === 'fa'
      ? activeProdText.name
      : `${activeProdText.name} • ${formatWeight(activeProduct.weight, lang)}`;

  const ArrowIcon = isRtl(lang) ? ArrowLeft : ArrowRight;

  // Instant 0ms static packshot placeholder with identical geometry (zero layout shift)
  const instantHeroFallback = (
    <div className="relative h-[300px] sm:h-[380px] w-full overflow-hidden rounded-[30px] border border-[#B49559]/22 bg-gradient-to-b from-[#FFFFFF] via-[#FDFBF7] to-[#F5EFE6] dark:border-[#B49559]/30 dark:from-[#292119] dark:via-[#211A14] dark:to-[#17120E]">
      <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/22 bg-white/92 px-3.5 py-1 text-[11px] font-semibold text-[#5F4D35]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
          <span className="line-clamp-1">{badgeText}</span>
        </span>
      </div>
      <div className="flex h-full items-center justify-center p-10">
        <img
          src={activeProduct.image}
          alt={activeProdText.name}
          fetchPriority="high"
          decoding="async"
          className="h-full max-h-[78%] w-auto object-contain drop-shadow-[0_20px_32px_rgba(30,25,20,0.18)]"
        />
      </div>
      <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-end">
        <button
          type="button"
          onClick={() => onInspectProduct(activeProduct)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#E02020] px-4 py-1.5 text-[11px] font-semibold text-white shadow-md cursor-pointer"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>{ui.detailsBtn}</span>
        </button>
      </div>
    </div>
  );

  const renderStatCards = (extraClass = '') => (
    <div className={`grid grid-cols-3 gap-3 sm:max-w-lg ${extraClass}`}>
      <div className="rounded-[24px] border border-[#B49559]/24 bg-white/95 p-3.5 sm:p-4 shadow-xs">
        <div className="text-lg font-extrabold text-[#E02020] sm:text-xl">
          {lang === 'fa' ? '۱۳۵۹' : formatCount(1980, lang)}
        </div>
        <div className="mt-0.5 text-[11px] font-medium text-[#5C5042] sm:text-xs">
          {t.hero.statYears}
        </div>
      </div>

      <div className="rounded-[24px] border border-[#B49559]/24 bg-white/95 p-3.5 sm:p-4 shadow-xs">
        <div className="text-lg font-extrabold text-[#1E1914] sm:text-xl">
          {`${formatCount(PRODUCTS.length, lang)}+`}
        </div>
        <div className="mt-0.5 text-[11px] font-medium text-[#5C5042] sm:text-xs">
          {t.hero.statProducts}
        </div>
      </div>

      <div className="rounded-[24px] border border-[#B49559]/38 bg-white/95 p-3.5 sm:p-4 shadow-xs">
        <div className="inline-flex items-center gap-1 text-lg font-extrabold text-[#8F6F36] sm:text-xl">
          <ShieldCheck className="h-4 w-4 text-[#E02020]" />
          <span>ISO</span>
        </div>
        <div className="mt-0.5 text-[11px] font-medium text-[#5C5042] sm:text-xs">
          {t.hero.statCert}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="hero-stage"
      className="relative overflow-hidden bg-[#FAF7F2] pt-24 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Warm Sunlit Culinary Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[560px] w-[980px] -translate-x-1/2 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(224,32,32,0.08) 0%, rgba(180,149,89,0.16) 44%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Food Heritage Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#5F4D35] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#E02020]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="editorial-heading mt-5 text-3xl font-extrabold text-[#1E1914] sm:mt-6 sm:text-5xl lg:text-[52px]">
              <span className="block">{t.hero.headline1}</span>
              <span className="somayeh-text-gradient mt-1.5 block pb-1">{t.hero.headline2}</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C5042] sm:mt-5 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('products-gallery')}
                className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(224,32,32,0.55)] transition hover:-translate-y-0.5 hover:bg-[#B81818] sm:px-7 sm:py-3.5 cursor-pointer"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('recipes-journal')}
                className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/38 bg-white px-5 py-3 text-sm font-semibold text-[#1E1914] transition hover:border-[#887050] hover:bg-[#F4EFE7] sm:px-6 sm:py-3.5 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#E02020]" />
                <span>{ui.recipesBtnText}</span>
              </button>
            </div>

            {renderStatCards('mt-9 hidden lg:grid')}
          </div>

          {/* Lazy-Loaded Hero 3D Stage + Live Real Food Pairing Card + 5-Item Switcher */}
          <div className="lg:col-span-6">
            <div className="rounded-[38px] border border-[#B49559]/28 bg-white p-3 sm:p-4 shadow-[0_32px_72px_-28px_rgba(30,25,20,0.18)]">
              {enable3D ? (
                <Suspense fallback={instantHeroFallback}>
                  <LazyInlineProduct3DStage
                    product={activeProduct}
                    lang={lang}
                    onInspect={onInspectProduct}
                    theme={isDark ? 'dark' : 'porcelain'}
                    scrollReactive
                    roundedClass="rounded-[30px]"
                    heightClass="h-[300px] sm:h-[380px]"
                    badge={badgeText}
                  />
                </Suspense>
              ) : (
                instantHeroFallback
              )}

              {/* Appetizing Real Food Pairing Strip Matched to Active Hero Product */}
              <div
                onClick={() => onNavigate('recipes-journal')}
                className="mt-2.5 flex items-center gap-3.5 rounded-[22px] border border-[#B49559]/22 bg-[#FAF6EE] p-2.5 transition hover:border-[#B49559]/55 cursor-pointer"
              >
                <img
                  src={activeCulinary.image}
                  alt={activeCulinary.caption[lang]}
                  decoding="async"
                  className="h-14 w-20 shrink-0 rounded-[14px] object-cover shadow-xs sm:h-15 sm:w-24"
                />
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#E02020]">
                    <Utensils className="h-3 w-3" />
                    <span>{t.modal.pairingTitle}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-[#1E1914]">
                    {activeCulinary.caption[lang]}
                  </p>
                </div>
              </div>

              {/* 5-Signature Pantry Switcher Dock */}
              <div className="mt-2.5 rounded-[24px] bg-[#F4EFE7] p-2">
                <div className="mb-1.5 flex items-center justify-between px-2.5 text-[11px] font-semibold text-[#5C5042]">
                  <span>{t.hero.dockHint}</span>
                  <span className="text-[#887050]">{activeProdText.packaging}</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {featuredList.map((item) => {
                    const isSelected = item.id === activeProduct.id;
                    const itemText = getProductText(item, lang);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`group flex flex-col items-center gap-1 rounded-[18px] p-1.5 transition cursor-pointer ${
                          isSelected
                            ? 'bg-white shadow-xs ring-1 ring-[#E02020]/40'
                            : 'hover:bg-white/70'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={itemText.name}
                          decoding="async"
                          className="h-9 w-9 object-contain transition-transform group-hover:scale-105 sm:h-11 sm:w-11"
                        />
                        <span
                          className={`line-clamp-1 text-center text-[10px] font-bold sm:text-[11px] ${
                            isSelected ? 'text-[#E02020]' : 'text-[#1E1914]/82'
                          }`}
                        >
                          {HERO_LABELS[item.id]?.[lang] ?? itemText.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {renderStatCards('mt-6 lg:hidden')}
          </div>
        </div>

        {/* Full-Width Appetizing Persian Sofreh Culinary Banner right on the Homepage */}
        <div className="mt-12 overflow-hidden rounded-[34px] border border-[#B49559]/28 bg-[#1E1813] shadow-[0_26px_60px_-28px_rgba(30,25,20,0.35)]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative h-56 overflow-hidden sm:h-68 lg:col-span-5 lg:h-full lg:min-h-[235px]">
              <img
                src="./assets/culinary/persian_sofreh.webp"
                alt={sofreh.title}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1813] via-transparent to-transparent lg:hidden" />
            </div>

            <div className="p-6 text-[#FAF7F2] sm:p-8 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/40 bg-[#2C231B] px-3.5 py-1 text-[11px] font-bold text-[#EAD4A8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
                {sofreh.tag}
              </span>
              <h2 className="editorial-heading mt-3 text-xl font-extrabold text-[#FAF7F2] sm:text-2xl">
                {sofreh.title}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {sofreh.pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/30 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-[#EFE4D2]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E02020]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
