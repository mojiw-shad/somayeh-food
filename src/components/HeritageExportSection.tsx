import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Globe2, ShieldCheck } from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { getMarketLabel } from '../data/locales';
import { EXPORT_MARKETS } from '../data/vessels';
import { InteractiveExportMap } from './InteractiveExportMap';

interface HeritageExportSectionProps {
  lang: Lang;
  onNavigateContact: () => void;
}

export const HeritageExportSection: React.FC<HeritageExportSectionProps> = ({
  lang,
  onNavigateContact,
}) => {
  const t = COPY[lang];
  const [activeMarketId, setActiveMarketId] = useState<string | null>('germany');
  const activeMarket = EXPORT_MARKETS.find((m) => m.id === activeMarketId) ?? EXPORT_MARKETS[0];
  const ArrowCta = isRtl(lang) ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      num: `${formatCount(0, lang)}${formatCount(1, lang)}`,
      title: t.heritage.missionTitle,
      body: t.heritage.missionBody,
    },
    {
      num: `${formatCount(0, lang)}${formatCount(2, lang)}`,
      title: t.heritage.visionTitle,
      body: t.heritage.visionBody,
    },
    {
      num: `${formatCount(0, lang)}${formatCount(3, lang)}`,
      title: t.heritage.valuesTitle,
      body: t.heritage.valuesBody,
    },
  ];
  const activeMarketLabel = activeMarket ? getMarketLabel(activeMarket, lang) : null;

  const certs = ['ISO 9001:2015', 'ISO 22000:2018', 'HACCP — DAS UK'];

  return (
    <section
      id="heritage-export"
      className="surface-heritage-dark relative overflow-hidden py-20 text-[#FAF7F2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/40 bg-[#2C221A] px-4 py-1.5 text-xs font-semibold text-[#EAD5AC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
            {t.heritage.eyebrow}
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#FAF7F2] sm:text-5xl">
            {t.heritage.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D7C9B4] sm:text-lg">
            {t.heritage.subtitle}
          </p>
        </div>

        {/* Mission / Vision / Values Dark Obsidian Trio */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.num} className="apple-card-obsidian p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E02020]/35 bg-[#E02020]/15 text-xs font-extrabold text-[#FF6B6B]">
                  {pillar.num}
                </span>
                <span className="h-1.5 w-10 rounded-full bg-[#B49559]" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#FAF7F2]">{pillar.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D5C7B2]">{pillar.body}</p>
            </div>
          ))}
        </div>

        {/* Export Globe Module + Certifications */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <InteractiveExportMap
              activeMarketId={activeMarketId}
              onSelectMarket={setActiveMarketId}
              lang={lang}
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Export Markets Selector Card */}
            <div className="apple-card-obsidian p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E6CE9E]">
                <Globe2 className="h-4 w-4 text-[#E02020]" />
                <span>{t.heritage.marketsTitle}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {EXPORT_MARKETS.map((market) => {
                  const active = market.id === activeMarketId;
                  const mLabel = getMarketLabel(market, lang);
                  return (
                    <button
                      key={market.id}
                      type="button"
                      onClick={() => setActiveMarketId(market.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#E02020] text-white shadow-[0_10px_22px_-8px_rgba(224,32,32,0.65)]'
                          : 'border border-[#B49559]/30 bg-[#1B1510] text-[#EADCC9] hover:border-[#B49559] hover:bg-[#2A2018]'
                      }`}
                    >
                      {mLabel.name}
                    </button>
                  );
                })}
              </div>

              {activeMarket && activeMarketLabel && (
                <div className="mt-4 rounded-[22px] border border-[#B49559]/25 bg-[#17120E]/85 p-4">
                  <div className="text-xs font-bold text-[#E6CE9E]">{activeMarketLabel.name}</div>
                  <div className="mt-0.5 text-sm font-medium text-[#FAF7F2]">
                    {activeMarketLabel.region}
                  </div>
                </div>
              )}
            </div>

            {/* DAS UK Certifications */}
            <div className="apple-card-obsidian p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E6CE9E]">
                <Award className="h-4 w-4 text-[#E02020]" />
                <span>{t.heritage.certsLabel}</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {certs.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/45 bg-[#17120E] px-4 py-2 text-xs font-bold text-[#F5EAD7]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D6B16A]" />
                    <span dir="ltr">{cert}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* B2B Wholesale & Export Action Card */}
            <div className="rounded-[32px] border border-[#E02020]/40 bg-gradient-to-br from-[#3A1616] via-[#281513] to-[#1C1410] p-6 text-white shadow-xl">
              <div className="mb-3 h-1 w-12 rounded-full bg-[#E02020]" />
              <h3 className="text-lg font-extrabold text-[#FAF7F2]">{t.heritage.b2bBannerTitle}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EADCC9]/90 sm:text-sm">
                {t.heritage.b2bBannerBody}
              </p>
              <button
                type="button"
                onClick={onNavigateContact}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E02020] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#B81818] cursor-pointer"
              >
                <span>{t.gallery.b2bOrder}</span>
                <ArrowCta className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
