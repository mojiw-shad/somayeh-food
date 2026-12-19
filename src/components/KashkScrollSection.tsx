import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { COPY, Lang } from '../data/i18n';
import { getConciseVariantLabel, getProductText, PAGES_I18N } from '../data/locales';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';
import { CulinaryProductShowcase } from './CulinaryProductShowcase';

interface KashkScrollSectionProps {
  lang: Lang;
  onInspectProduct: (product: ProductItem) => void;
}

export const KashkScrollSection: React.FC<KashkScrollSectionProps> = ({
  lang,
  onInspectProduct,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const kashkItems = useMemo(
    () => PRODUCTS.filter((p) => p.category === 'kashk'),
    []
  );
  const [activeId, setActiveId] = useState<string>(kashkItems[0]?.id ?? 'kashk-glass-470');
  const activeProduct = kashkItems.find((p) => p.id === activeId) ?? kashkItems[0];
  const activeText = getProductText(activeProduct, lang);

  return (
    <section
      id="kashk-story"
      className="relative border-t border-[#B49559]/18 bg-[#F4EFE7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#5F4D35] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
            {t.kashk.eyebrow}
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#1E1914] sm:text-5xl">
            {t.kashk.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.kashk.subtitle}
          </p>
        </div>

        {/* Sticky Culinary Storytelling Split Layout (Real Plated Dish + Crisp Packshot) */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="rounded-[40px] border border-[#B49559]/28 bg-white p-3.5 sm:p-4 shadow-[0_28px_64px_-28px_rgba(30,25,20,0.18)]">
              <CulinaryProductShowcase
                product={activeProduct}
                lang={lang}
                onInspect={onInspectProduct}
                showInspectButton={false}
                roundedClass="rounded-[32px]"
                heightClass="h-[360px] sm:h-[440px]"
                badge={`${getConciseVariantLabel(activeProduct, lang)} • ${formatWeight(activeProduct.weight, lang)}`}
              />
              <div className="mt-4 flex flex-col justify-between gap-3.5 px-2 pb-1 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#887050]">
                    {activeText.packaging}
                  </div>
                  <h3 className="mt-0.5 text-base font-extrabold text-[#1E1914] sm:text-lg">
                    {activeText.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#5C5042]">
                    {activeText.notes}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectProduct(activeProduct)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#E02020] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#B81818] cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>{ui.detailsBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Curved Scroll Cards + Concise Kashk Packaging Picker */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {t.kashk.cards.map((card, index) => (
              <div
                key={card.step}
                onClick={() => {
                  const target = kashkItems[index] ?? kashkItems[0];
                  if (target) setActiveId(target.id);
                }}
                className="apple-card group p-6 sm:p-7 transition duration-300 hover:-translate-y-0.5 hover:border-[#E02020]/35 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE7] text-sm font-extrabold text-[#E02020]">
                    {card.step}
                  </span>
                  <span className="rounded-full border border-[#B49559]/35 bg-[#FAF7F2] px-3 py-1 text-[11px] font-semibold text-[#8A6D3B]">
                    {ui.kashkCardTags[index] ?? ui.kashkCardTags[2]}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#1E1914] transition-colors group-hover:text-[#E02020]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                  {card.body}
                </p>
              </div>
            ))}

            {/* 6 Real Kashk Packaging Picker */}
            <div className="rounded-[32px] border border-[#B49559]/28 bg-white p-5 sm:p-6 shadow-xs">
              <div className="mb-4 text-xs font-bold uppercase tracking-wide text-[#887050]">
                {t.kashk.variantsTitle}
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {kashkItems.map((item) => {
                  const active = item.id === activeProduct.id;
                  const conciseLabel = getConciseVariantLabel(item, lang);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`flex items-center gap-2.5 rounded-[22px] border p-2.5 text-start transition cursor-pointer ${
                        active
                          ? 'border-[#E02020] bg-[#FDF2F2] shadow-xs ring-1 ring-[#E02020]/20'
                          : 'border-[#887050]/18 bg-[#FAF7F2] hover:border-[#B49559]/55 hover:bg-white'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={conciseLabel}
                        loading="lazy"
                        decoding="async"
                        className="h-11 w-11 shrink-0 object-contain"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-snug text-[#1E1914]">
                          {conciseLabel}
                        </div>
                        <div
                          className={`mt-0.5 text-[11px] font-semibold ${
                            active ? 'text-[#E02020]' : 'text-[#887050]'
                          }`}
                        >
                          {formatWeight(item.weight, lang)}
                        </div>
                      </div>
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
