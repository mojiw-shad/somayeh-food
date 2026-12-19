import React, { useMemo, useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { COPY, Lang } from '../data/i18n';
import { getConciseVariantLabel, getProductText, PAGES_I18N } from '../data/locales';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';
import { CulinaryProductShowcase } from './CulinaryProductShowcase';

interface KashkamBentoSectionProps {
  lang: Lang;
  onInspectProduct: (product: ProductItem) => void;
}

export const KashkamBentoSection: React.FC<KashkamBentoSectionProps> = ({
  lang,
  onInspectProduct,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const kashkamList = useMemo(
    () => PRODUCTS.filter((p) => p.category === 'kashkam'),
    []
  );
  const [selectedId, setSelectedId] = useState<string>(kashkamList[0]?.id ?? 'kashkam-classic-25');
  const activeItem = kashkamList.find((p) => p.id === selectedId) ?? kashkamList[0];
  const activeText = getProductText(activeItem, lang);

  return (
    <section
      id="kashkam-bento"
      className="relative border-t border-[#B49559]/16 bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E02020]/22 bg-[#FDF2F2] px-4 py-1.5 text-xs font-semibold text-[#E02020]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
            {t.kashkam.eyebrow}
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#1E1914] sm:text-5xl">
            {t.kashkam.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.kashkam.subtitle}
          </p>
        </div>

        {/* Bento Grid: Real Crispy Whey Slices Bowl + Packshot Showcase */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="apple-card-dark flex flex-col justify-between p-4 sm:p-6 lg:col-span-7">
            <CulinaryProductShowcase
              product={activeItem}
              lang={lang}
              onInspect={onInspectProduct}
              showInspectButton={false}
              dark
              roundedClass="rounded-[28px]"
              heightClass="h-[350px] sm:h-[420px]"
              badge={`${getConciseVariantLabel(activeItem, lang)} • ${formatWeight(activeItem.weight, lang)}`}
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 px-2 text-white">
              <div>
                <div className="text-xs font-semibold text-[#D6B575]">{activeText.packaging}</div>
                <h3 className="mt-0.5 text-xl font-bold sm:text-2xl">{activeText.name}</h3>
                <p className="mt-1 max-w-lg text-sm leading-relaxed text-[#E9E1D3]/85">
                  {activeText.notes}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onInspectProduct(activeItem)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#B81818] cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>{ui.kashkamDetailsBtn}</span>
              </button>
            </div>
          </div>

          {/* Right Bento Stack: 3 Nutrition Metric Cards + 6 Flavor Selector */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="grid grid-cols-3 gap-3.5">
              {t.kashkam.metrics.map((metric) => {
                const style =
                  metric.tone === 'red'
                    ? 'bg-[#E02020] text-white border-[#E02020]'
                    : metric.tone === 'dark'
                      ? 'bg-[#1E1914] text-white border-[#B49559]/40'
                      : 'bg-[#F4EFE7] text-[#1E1914] border-[#B49559]/45';

                return (
                  <div
                    key={metric.value}
                    className={`flex flex-col justify-between rounded-[28px] border p-4 sm:p-5 shadow-xs ${style}`}
                  >
                    <div
                      className={`text-2xl font-black sm:text-3xl ${
                        metric.tone === 'warm' ? 'text-[#9A7532]' : ''
                      }`}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-3">
                      <div className="text-xs font-bold leading-snug">{metric.label}</div>
                      <div className="mt-1 text-[10px] leading-relaxed opacity-85">{metric.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* All 6 Real Kashkam Packages Grid */}
            <div className="apple-card flex-1 p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold text-[#5F4D35]">{t.kashkam.flavorsLabel}</span>
                <Sparkles className="h-4 w-4 text-[#E02020]" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {kashkamList.map((pack) => {
                  const selected = pack.id === activeItem.id;
                  const conciseLabel = getConciseVariantLabel(pack, lang);
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedId(pack.id)}
                      className={`group flex flex-col items-center rounded-[24px] border p-3 text-center transition cursor-pointer ${
                        selected
                          ? 'border-[#E02020] bg-[#FDF2F2] shadow-md ring-1 ring-[#E02020]/30'
                          : 'border-[#887050]/16 bg-[#FAF7F2] hover:bg-white hover:shadow-xs'
                      }`}
                    >
                      <img
                        src={pack.image}
                        alt={conciseLabel}
                        loading="lazy"
                        decoding="async"
                        className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="mt-2 text-xs font-bold leading-snug text-[#1E1914]">
                        {conciseLabel}
                      </div>
                      <span
                        className={`mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          selected
                            ? 'bg-[#E02020] text-white'
                            : 'bg-[#E9E1D3] text-[#5F4D35]'
                        }`}
                      >
                        {formatWeight(pack.weight, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
