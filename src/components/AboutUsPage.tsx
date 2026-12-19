import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Expand,
  Factory,
  Globe2,
  History,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import {
  getMarketLabel,
  localizeAward,
  localizeCoreValue,
  localizeMilestone,
  PAGES_I18N,
} from '../data/locales';
import { AWARDS_LIST, AwardItem, CHARTER_DATA, HISTORY_DATA } from '../data/aboutData';
import { EXPORT_MARKETS } from '../data/vessels';

const ABOUT_HISTORY_EXTRA: Partial<Record<Lang, string[]>> = {
  ar: [
    'تأسست شركة سمية للصناعات الغذائية عام 1980 بهدف الارتقاء بجودة المنتجات الغذائية الإيرانية الأصيلة، وكانت أول منتج صناعي للكشك السائل المبستر وعصير الليمون الطبيعي الخالي من المواد الحافظة.',
    'في مصنع صفادشت الحديث البالغة مساحته 10,000 متر مربع، نجمع بين أصالة التقاليد وأحدث خطوط التعبئة والتعقيم المعتمدة وفق شهادات ISO 9001 وISO 22000 وHACCP، لنصدّر اليوم أكثر من 35 منتجاً إلى أوروبا وأمريكا الشمالية والخليج.',
  ],
  ru: [
    'Компания Somayeh Food Products Co. была основана в 1980 году с миссией вывести традиционные иранские продукты на современный уровень качества. Мы стали первыми в стране производителями промышленного пастеризованного жидкого кашка и натурального сока лайма без консервантов.',
    'Сегодня на современном заводе площадью 10 000 м² в Сафадаште под контролем систем ISO 9001, ISO 22000 и HACCP выпускается свыше 35 наименований продукции — от гранатовой пасты и гидролатов до хрустящих белковых чипсов Кашкам для поставок в Европу, Северную Америку и страны Залива.',
  ],
  de: [
    'Somayeh Food Products Co. wurde 1980 mit dem Anspruch gegründet, traditionelle persische Feinkost auf höchstes Hygienestandard-Niveau zu heben — als Irans erster industrieller Hersteller von pasteurisiertem Flüssig-Kashk und reinem Limettensaft ohne Konservierungsstoffe.',
    'Im modernen 10.000 m² großen Werk in Safadasht fertigen wir nach ISO 9001, ISO 22000 und HACCP über 35 authentische Spezialitäten — von Granatapfelmelasse und Rosenwasser bis hin zu proteinreichen Kashkam-Chips für Haushalte in Europa, Nordamerika und am Golf.',
  ],
};

const ABOUT_GOALS_EXTRA: Partial<Record<Lang, string[]>> = {
  ar: [
    'استخدام أجود المواد الخام الطبيعية وفق المعايير الوطنية والدولية لسلامة الغذاء.',
    'تطوير مستمر لأنظمة الجودة وسلامة الغذاء ISO 9001:2015 وISO 22000:2018 وHACCP.',
    'ابتكار منتجات غذائية صحية خالية من المواد الحافظة والزيوت المهدرجة مع كشكام.',
    'تعزيز رضا المستهلكين وشركاء التصدير عبر التعبئة الآمنة والتوصيل المنتظم.',
  ],
  ru: [
    'Использование отборного натурального сырья и строгий лабораторный контроль каждой партии.',
    'Поддержание и совершенствование стандартов ISO 9001:2015, ISO 22000:2018 и HACCP.',
    'Развитие полезных инновационных продуктов без консервантов и трансжиров, включая линейку Кашкам.',
    'Долгосрочное доверие семей и международных торговых партнёров на трёх континентах.',
  ],
  de: [
    'Auswahl naturreiner Rohstoffe und lückenlose Laborprüfungen über die gesamte Lieferkette.',
    'Konsequente Weiterentwicklung der Systeme ISO 9001:2015, ISO 22000:2018 und HACCP.',
    'Entwicklung gesunder, konservierungsmittelfreier Innovationen wie dem Protein-Snack Kashkam.',
    'Verlässliche Frische, Aromaschutzverpackung und nachhaltige Exportpartnerschaften weltweit.',
  ],
};

interface AboutUsPageProps {
  lang: Lang;
  onBackHome: () => void;
}

type AwardFilter = 'all' | 'certifications' | 'honors';

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ lang, onBackHome }) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [awardFilter, setAwardFilter] = useState<AwardFilter>('all');
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const PrevIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl(lang) ? ArrowLeft : ArrowRight;

  const certCount = useMemo(
    () => AWARDS_LIST.filter((a) => a.group === 'certifications').length,
    []
  );
  const honorCount = useMemo(
    () => AWARDS_LIST.filter((a) => a.group === 'honors').length,
    []
  );

  const visibleAwards = useMemo(() => {
    if (awardFilter === 'all') return AWARDS_LIST;
    return AWARDS_LIST.filter((a) => a.group === awardFilter);
  }, [awardFilter]);

  const selectedIndex = selectedAward
    ? AWARDS_LIST.findIndex((a) => a.id === selectedAward.id)
    : -1;

  const stepAward = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + dir + AWARDS_LIST.length) % AWARDS_LIST.length;
    setSelectedAward(AWARDS_LIST[nextIdx]);
  };

  const scrollToSubSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectedAwardLoc = selectedAward ? localizeAward(selectedAward, lang) : null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] shadow-sm transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
          >
            <BackIcon className="h-3.5 w-3.5" />
            <span>{ui.backHome}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSubSection('about-history')}
              className="rounded-full border border-[#887050]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5F4D35] transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
            >
              {ui.aboutHistoryJump}
            </button>
            <button
              type="button"
              onClick={() => scrollToSubSection('about-charter')}
              className="rounded-full border border-[#887050]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5F4D35] transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
            >
              {ui.aboutCharterJump}
            </button>
            <button
              type="button"
              onClick={() => scrollToSubSection('about-awards')}
              className="rounded-full border border-[#887050]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5F4D35] transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
            >
              {ui.aboutAwardsJump}
            </button>
          </div>
        </div>

        {/* Hero Intro */}
        <div className="mt-8 max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-2 w-2 rounded-full bg-[#E02020]" />
            <span>{t.heritage.eyebrow}</span>
          </span>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
            {ui.aboutTitlePre}{' '}
            <span className="somayeh-text-gradient">{ui.aboutTitleGrad}</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.heritage.subtitle}
          </p>
        </div>

        {/* 4 Apple Metric Bento Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="apple-card p-5 sm:p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF2F2] text-[#E02020]">
              <History className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl font-black text-[#E02020] sm:text-3xl">
              {ui.aboutKpiYearNum}
            </div>
            <div className="mt-1 text-xs font-bold text-[#1E1914]">
              {ui.aboutKpiYearLabel}
            </div>
          </div>

          <div className="apple-card p-5 sm:p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE7] text-[#5F4D35]">
              <Factory className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl font-black text-[#1E1914] sm:text-3xl">
              {ui.aboutKpiAreaNum}
            </div>
            <div className="mt-1 text-xs font-bold text-[#1E1914]">
              {ui.aboutKpiAreaLabel}
            </div>
          </div>

          <div className="apple-card p-5 sm:p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF2F2] text-[#E02020]">
              <Globe2 className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl font-black text-[#1E1914] sm:text-3xl">
              {ui.aboutKpiExportNum}
            </div>
            <div className="mt-1 text-xs font-bold text-[#1E1914]">
              {ui.aboutKpiExportLabel}
            </div>
          </div>

          <div className="rounded-[32px] border border-[#B49559]/45 bg-[#1E1914] p-5 text-white shadow-lg sm:p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E02020] text-white">
              <Award className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl font-black text-[#B49559] sm:text-3xl">
              {ui.aboutKpiAwardsNum}
            </div>
            <div className="mt-1 text-xs font-bold text-[#E9E1D3]">
              {ui.aboutKpiAwardsLabel}
            </div>
          </div>
        </div>

        {/* SECTION 1: HISTORY */}
        <section id="about-history" className="mt-16 scroll-mt-24">
          <div className="apple-card p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Official Story Narrative */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                  <History className="h-3.5 w-3.5" />
                  {ui.aboutHistoryPill}
                </span>

                <h2 className="mt-4 text-2xl font-extrabold text-[#1E1914] sm:text-3xl">
                  {ui.aboutHistoryTitle}
                </h2>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                  {(
                    ABOUT_HISTORY_EXTRA[lang] ??
                    (lang === 'fa' ? HISTORY_DATA.paragraphsFa : HISTORY_DATA.paragraphsEn)
                  ).map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {/* Export Destinations Pills */}
                <div className="mt-7 rounded-[26px] border border-[#887050]/16 bg-[#FAF7F2] p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#5F4D35]">
                    <Globe2 className="h-4 w-4 text-[#E02020]" />
                    <span>{ui.aboutExportTitle}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {EXPORT_MARKETS.map((market) => (
                      <span
                        key={market.id}
                        className="rounded-full border border-[#887050]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#1E1914]"
                      >
                        {getMarketLabel(market, lang).name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4-Step Vertical Timeline */}
              <div className="space-y-4 lg:col-span-6">
                {HISTORY_DATA.milestones.map((step, idx) => {
                  const locStep = localizeMilestone(step, lang);
                  return (
                    <div
                      key={step.yearEn}
                      className="rounded-[26px] border border-[#887050]/16 bg-[#FAF7F2] p-5 transition hover:border-[#E02020]/35 hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#E02020] shadow-xs">
                          <span>{locStep.year}</span>
                        </span>
                        <span className="text-xs font-bold text-[#B49559]">
                          {`${formatCount(0, lang)}${formatCount(idx + 1, lang)}`}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-extrabold text-[#1E1914]">
                        {locStep.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
                        {locStep.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ORGANIZATIONAL CHARTER */}
        <section id="about-charter" className="mt-16 scroll-mt-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
              {ui.aboutCharterEyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E1914] sm:text-4xl">
              {ui.aboutCharterTitle}
            </h2>
          </div>

          {/* Mission + Vision Apple Bento Duo */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#E02020]/20 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1.5 text-xs font-bold text-[#E02020]">
                <Target className="h-4 w-4" />
                <span>{ui.aboutMissionLabel}</span>
              </div>
              <p className="mt-5 text-lg font-bold leading-relaxed text-[#1E1914] sm:text-xl">
                «{t.heritage.missionBody}»
              </p>
            </div>

            <div className="apple-card-dark flex flex-col justify-between p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-3.5 py-1.5 text-xs font-bold text-white">
                  <Compass className="h-4 w-4" />
                  <span>{ui.aboutVisionLabel}</span>
                </div>
                <p className="mt-5 text-xl font-extrabold leading-relaxed text-white sm:text-2xl">
                  {t.heritage.visionBody}
                </p>
              </div>
              <div className="mt-6 border-t border-[#B49559]/35 pt-4 text-xs font-semibold text-[#B49559]">
                {ui.aboutIsoAligned}
              </div>
            </div>
          </div>

          {/* 8 Core Values Grid */}
          <div className="mt-8 rounded-[34px] border border-[#887050]/18 bg-[#F4EFE7] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2 text-sm font-extrabold text-[#1E1914]">
              <Sparkles className="h-4 w-4 text-[#E02020]" />
              <span>{ui.aboutValuesLabel}</span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
              {CHARTER_DATA.coreValues.map((val, i) => (
                <div
                  key={val.id}
                  className="flex items-center gap-3 rounded-[22px] border border-[#887050]/16 bg-white p-4 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FDF2F2] text-xs font-extrabold text-[#E02020]">
                    {formatCount(i + 1, lang)}
                  </span>
                  <span className="text-xs font-bold leading-snug text-[#1E1914] sm:text-sm">
                    {localizeCoreValue(val.id, val.fa, val.en, lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Policy Goals + Closing Human Capital Card */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="apple-card p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E1914]">
                <ShieldCheck className="h-4 w-4 text-[#E02020]" />
                <span>{ui.aboutGoalsLabel}</span>
              </div>

              <ul className="mt-5 space-y-3">
                {(
                  ABOUT_GOALS_EXTRA[lang] ??
                  (lang === 'fa' ? CHARTER_DATA.policyGoalsFa : CHARTER_DATA.policyGoalsEn)
                ).map((goal) => (
                  <li key={goal} className="flex items-start gap-3 text-sm leading-relaxed text-[#5C5042]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E02020]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-[32px] border border-[#887050]/22 bg-[#FDF2F2] p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-[#E02020] px-3.5 py-1 text-[11px] font-bold text-white">
                  {ui.aboutCapitalPill}
                </span>
                <p className="mt-4 text-sm leading-relaxed font-medium text-[#1E1914] sm:text-[15px]">
                  {t.heritage.valuesBody}
                </p>
              </div>
              <div className="mt-5 border-t border-[#E02020]/15 pt-4 text-xs font-bold text-[#5F4D35]">
                {ui.aboutCapitalNote}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: AWARDS & HONORS (15 REAL CERTIFICATES) */}
        <section id="about-awards" className="mt-16 scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
                <Award className="h-3.5 w-3.5 text-[#E02020]" />
                <span>{ui.aboutAwardsEyebrow}</span>
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E1914] sm:text-4xl">
                {ui.aboutAwardsTitle}
              </h2>
              <p className="mt-2 text-sm text-[#5C5042] sm:text-base">
                {ui.aboutAwardsDesc}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAwardFilter('all')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  awardFilter === 'all'
                    ? 'bg-[#E02020] text-white shadow-sm'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
                }`}
              >
                {`${ui.aboutAwardsAll} (${formatCount(AWARDS_LIST.length, lang)})`}
              </button>
              <button
                type="button"
                onClick={() => setAwardFilter('certifications')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  awardFilter === 'certifications'
                    ? 'bg-[#1E1914] text-white shadow-sm'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
                }`}
              >
                {`${ui.aboutAwardsCerts} (${formatCount(certCount, lang)})`}
              </button>
              <button
                type="button"
                onClick={() => setAwardFilter('honors')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  awardFilter === 'honors'
                    ? 'bg-[#1E1914] text-white shadow-sm'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
                }`}
              >
                {`${ui.aboutAwardsHonors} (${formatCount(honorCount, lang)})`}
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleAwards.map((item) => {
              const aLoc = localizeAward(item, lang);
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedAward(item)}
                  className="apple-card group flex flex-col justify-between overflow-hidden p-4 transition duration-300 hover:-translate-y-1 hover:border-[#E02020]/35 hover:shadow-lg cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#FAF7F2]">
                    <img
                      src={item.image}
                      alt={aLoc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 end-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1E1914] shadow-sm backdrop-blur-md transition group-hover:bg-[#E02020] group-hover:text-white">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#887050]">
                        <span>{aLoc.issuer}</span>
                        <span className="rounded-full border border-[#B49559]/35 bg-[#F4EFE7] px-2.5 py-0.5 text-[10px] text-[#5F4D35]">
                          {aLoc.year}
                        </span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-xs font-extrabold leading-relaxed text-[#1E1914] group-hover:text-[#E02020] sm:text-sm">
                        {aLoc.title}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Award Certificate Lightbox Modal */}
      {selectedAward && selectedAwardLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/65 p-4 backdrop-blur-md"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[36px] border border-[#887050]/25 bg-white p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                <Award className="h-3.5 w-3.5" />
                {selectedAwardLoc.issuer}
              </span>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label={t.modal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-[26px] border border-[#887050]/16 bg-[#FAF7F2] p-2">
              <img
                src={selectedAward.image}
                alt={selectedAwardLoc.title}
                className="max-h-[58vh] w-full rounded-[20px] object-contain"
              />
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-[#1E1914] sm:text-xl">
              {selectedAwardLoc.title}
            </h3>

            <div className="mt-5 flex items-center justify-between border-t border-[#887050]/14 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepAward(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <PrevIcon className="h-3.5 w-3.5" />
                  <span>{ui.aboutPrevCert}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepAward(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <span>{ui.aboutNextCert}</span>
                  <NextIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <span className="rounded-full bg-[#F4EFE7] px-3.5 py-1.5 text-xs font-bold text-[#5F4D35]">
                {`${formatCount(selectedIndex + 1, lang)} / ${formatCount(AWARDS_LIST.length, lang)}`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
