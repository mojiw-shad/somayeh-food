import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import {
  CHAPTER_SHORT_LABELS_5L,
  getChapterText,
  getConciseVariantLabel,
  PAGES_I18N,
} from '../data/locales';
import {
  CATEGORIES,
  PRODUCTS,
  ProductItem,
  SHOWCASE_CHAPTERS,
  formatWeight,
} from '../data/products';
import { CulinaryProductShowcase } from './CulinaryProductShowcase';

interface ProductGallerySectionProps {
  lang: Lang;
  onInspectProduct: (product: ProductItem) => void;
  onOpenCatalog: () => void;
}

export const ProductGallerySection: React.FC<ProductGallerySectionProps> = ({
  lang,
  onInspectProduct,
  onOpenCatalog,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];

  const [activeLineId, setActiveLineId] = useState<string>(SHOWCASE_CHAPTERS[0]?.id ?? 'section-kashk');
  const activeChapter =
    SHOWCASE_CHAPTERS.find((c) => c.id === activeLineId) ?? SHOWCASE_CHAPTERS[0];

  const chapterProducts = useMemo(
    () =>
      activeChapter.variantIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is ProductItem => Boolean(p)),
    [activeChapter]
  );

  const [stageProductId, setStageProductId] = useState<string>(
    chapterProducts[0]?.id ?? 'kashk-glass-470'
  );

  const activeStageProduct =
    chapterProducts.find((p) => p.id === stageProductId) ?? chapterProducts[0] ?? PRODUCTS[0];
  const activeChapterText = getChapterText(activeChapter, lang);

  const handleSelectLine = (lineId: string) => {
    setActiveLineId(lineId);
    const ch = SHOWCASE_CHAPTERS.find((c) => c.id === lineId);
    if (ch && ch.variantIds[0]) {
      setStageProductId(ch.variantIds[0]);
    }
  };

  const ArrowCta = isRtl(lang) ? ArrowLeft : ArrowRight;

  return (
    <section
      id="products-gallery"
      className="relative bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Title */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
            {t.gallery.eyebrow}
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#1E1914] sm:text-5xl">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Apple Visual Category Shelf — Product Thumbnail + Concise Label Underneath */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {SHOWCASE_CHAPTERS.map((chapter) => {
            const active = chapter.id === activeChapter.id;
            const leadProduct =
              PRODUCTS.find((p) => p.id === chapter.variantIds[0]) ?? PRODUCTS[0];
            const label =
              CHAPTER_SHORT_LABELS_5L[chapter.id]?.[lang] ?? getChapterText(chapter, lang).title;

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleSelectLine(chapter.id)}
                className={`group flex flex-col items-center rounded-[28px] border p-3.5 text-center transition-all duration-200 sm:p-4 cursor-pointer ${
                  active
                    ? 'border-[#E02020] bg-white shadow-[0_18px_36px_-18px_rgba(224,32,32,0.28)] ring-1 ring-[#E02020]/30'
                    : 'border-[#887050]/16 bg-white/85 hover:-translate-y-0.5 hover:border-[#B49559]/60 hover:bg-white'
                }`}
              >
                <div
                  className={`flex h-20 w-full items-center justify-center rounded-[20px] p-2 transition-colors sm:h-24 ${
                    active ? 'bg-[#FDF2F2]' : 'bg-[#FAF7F2] group-hover:bg-[#F4EFE7]'
                  }`}
                >
                  <img
                    src={leadProduct.image}
                    alt={label}
                    className="h-full max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-20"
                  />
                </div>

                <div
                  className={`mt-3 line-clamp-1 text-xs font-bold sm:text-[13px] ${
                    active ? 'text-[#E02020]' : 'text-[#1E1914]'
                  }`}
                >
                  {label}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#887050]">
                  {ui.itemCountUnit(formatCount(chapter.variantIds.length, lang))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Card */}
        <div className="mt-6 apple-card p-5 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <CulinaryProductShowcase
                product={activeStageProduct}
                lang={lang}
                onInspect={onInspectProduct}
                roundedClass="rounded-[30px]"
                heightClass="h-[360px] sm:h-[430px]"
                badge={`${getConciseVariantLabel(activeStageProduct, lang)} • ${formatWeight(activeStageProduct.weight, lang)}`}
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-semibold text-[#E02020]">
                {activeChapterText.eyebrow}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-[#1E1914] sm:text-3xl">
                {activeChapterText.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                {activeChapterText.story}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeChapterText.highlights.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#887050]/20 bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-medium text-[#5F4D35]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <div className="mb-2.5 text-xs font-bold text-[#887050]">
                  {ui.availablePacksLabel}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {chapterProducts.map((pack) => {
                    const isFocused = pack.id === activeStageProduct.id;
                    const conciseLabel = getConciseVariantLabel(pack, lang);
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setStageProductId(pack.id)}
                        className={`flex items-center gap-2.5 rounded-[20px] border p-2.5 text-start transition cursor-pointer ${
                          isFocused
                            ? 'border-[#E02020] bg-[#FDF2F2] shadow-xs ring-1 ring-[#E02020]/20'
                            : 'border-[#887050]/16 bg-[#FAF7F2] hover:border-[#B49559]/50 hover:bg-white'
                        }`}
                      >
                        <img
                          src={pack.image}
                          alt={conciseLabel}
                          className="h-10 w-10 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold leading-snug text-[#1E1914]">
                            {conciseLabel}
                          </div>
                          <div
                            className={`text-[10px] font-semibold ${
                              isFocused ? 'text-[#E02020]' : 'text-[#887050]'
                            }`}
                          >
                            {formatWeight(pack.weight, lang)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 rounded-[24px] border border-[#887050]/15 bg-[#FAF7F2] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E02020]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{activeChapterText.ritualTitle}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
                  {activeChapterText.ritual}
                </p>
              </div>
            </div>
          </div>

          {/* Integrated Footer Bar inside the Feature Card to Open Full Catalog */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-[#B49559]/25 pt-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/30 bg-[#FAF7F2] px-3.5 py-1 text-xs font-bold text-[#5F4D35]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B49559]" />
                {ui.catalogSubBadge(
                  formatCount(PRODUCTS.length, lang),
                  formatCount(CATEGORIES.length, lang)
                )}
              </div>
              <h3 className="mt-2.5 text-lg font-extrabold text-[#1E1914] sm:text-xl">
                {t.gallery.catalogHeading}
              </h3>
              <p className="mt-1 text-xs text-[#5C5042] sm:text-sm">{ui.catalogBannerSub}</p>
            </div>

            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#E02020] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-12px_rgba(224,32,32,0.55)] transition hover:bg-[#B81818] cursor-pointer"
            >
              <span>{ui.browseCatalogBtn}</span>
              <ArrowCta className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
