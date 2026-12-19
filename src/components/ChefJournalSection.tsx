import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChefHat, Clock, UtensilsCrossed, X } from 'lucide-react';
import { BENTO_RECIPES, BentoRecipe, COPY, isRtl, Lang } from '../data/i18n';
import { getProductText, localizeRecipe, PAGES_I18N } from '../data/locales';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';

interface ChefJournalSectionProps {
  lang: Lang;
  onInspectProduct: (product: ProductItem) => void;
  onOpenRecipesPage: () => void;
}

export const ChefJournalSection: React.FC<ChefJournalSectionProps> = ({
  lang,
  onInspectProduct,
  onOpenRecipesPage,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [selectedRecipe, setSelectedRecipe] = useState<BentoRecipe | null>(null);
  const ArrowCta = isRtl(lang) ? ArrowLeft : ArrowRight;
  const activeLocRecipe = selectedRecipe ? localizeRecipe(selectedRecipe, lang) : null;

  useEffect(() => {
    if (!selectedRecipe) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRecipe(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedRecipe]);

  return (
    <section
      id="recipes-journal"
      className="relative border-t border-[#B49559]/20 bg-[#F4EFE7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/30 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35] shadow-2xs">
            <ChefHat className="h-3.5 w-3.5 text-[#E02020]" />
            <span>{t.recipes.eyebrow}</span>
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#1E1914] sm:text-5xl">
            {t.recipes.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.recipes.subtitle}
          </p>
        </div>

        {/* Appetizing Editorial Food Magazine Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {BENTO_RECIPES.map((recipe) => {
            const loc = localizeRecipe(recipe, lang);
            return (
              <article
                key={recipe.id}
                onClick={() => setSelectedRecipe(recipe)}
                className="apple-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#B49559]/55 hover:shadow-2xl cursor-pointer"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={loc.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  {/* Warm Appetizing Editorial Vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A130E]/80 via-[#1A130E]/15 to-transparent" />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] shadow-xs backdrop-blur-md">
                      <Clock className="h-3 w-3 text-[#E02020]" />
                      {loc.prep}
                    </span>
                    <span className="rounded-full bg-[#1E1914]/75 px-3 py-1 text-[11px] font-semibold text-[#FAF7F2] backdrop-blur-md">
                      {loc.servings}
                    </span>
                  </div>

                  {/* Linked Product Thumbnails Floating on Food Photo */}
                  <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-bold text-[#F5E6C8] backdrop-blur-md">
                      {loc.tag}
                    </span>
                    <div className="flex -space-x-2 rtl:space-x-reverse">
                      {recipe.linkedProductIds.slice(0, 2).map((pid) => {
                        const prod = PRODUCTS.find((p) => p.id === pid);
                        if (!prod) return null;
                        return (
                          <span
                            key={pid}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B49559]/40 bg-white/95 p-1 shadow-md"
                          >
                            <img
                              src={prod.image}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020] sm:text-xl">
                      {loc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5042]">{loc.desc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#887050]/14 pt-4 text-xs font-bold text-[#E02020]">
                    <span>{t.recipes.viewRecipe}</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF2F2] text-[#E02020] transition-transform group-hover:scale-110">
                      <ArrowCta className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Recipes Page CTA Button */}
        <div className="mt-11 flex flex-col items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={onOpenRecipesPage}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#E02020] px-8 py-4 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(224,32,32,0.55)] transition hover:-translate-y-0.5 hover:bg-[#B81818] cursor-pointer"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#FAF7F2]" />
            <span>{ui.recipesBtnText}</span>
            <ArrowCta className="h-4 w-4" />
          </button>
          <span className="text-xs font-semibold text-[#7A6034]">{ui.recipesBtnSub}</span>
        </div>
      </div>

      {/* Accessible Recipe + Linked Somayeh 3D Products Modal */}
      {selectedRecipe && activeLocRecipe && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLocRecipe.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/65 p-4 backdrop-blur-md"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[36px] border border-[#B49559]/30 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRecipe(null)}
              className="sticky top-0 float-end z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src={selectedRecipe.image}
              alt={activeLocRecipe.title}
              className="h-64 w-full rounded-[26px] object-cover"
            />

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5F4D35]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3.5 py-1">
                <Clock className="h-3.5 w-3.5 text-[#E02020]" />
                {activeLocRecipe.prep}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3.5 py-1">
                <UtensilsCrossed className="h-3.5 w-3.5 text-[#E02020]" />
                {activeLocRecipe.servings}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold text-[#1E1914]">{activeLocRecipe.title}</h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[#887050]/15 bg-[#FAF7F2] p-4">
                <h4 className="text-sm font-bold text-[#1E1914]">{t.recipes.ingredientsTitle}</h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#5C5042]">
                  {activeLocRecipe.ingredients.map((ing) => (
                    <li key={ing}>• {ing}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#887050]/15 bg-[#FAF7F2] p-4">
                <h4 className="text-sm font-bold text-[#1E1914]">{t.recipes.stepsTitle}</h4>
                <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#5C5042]">
                  {activeLocRecipe.steps.map((st, idx) => (
                    <li key={st}>
                      <span className="font-bold text-[#E02020]">{idx + 1}. </span>
                      {st}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 text-xs font-bold text-[#887050]">{t.recipes.productsTitle}</div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {selectedRecipe.linkedProductIds.map((pid) => {
                  const prod = PRODUCTS.find((p) => p.id === pid);
                  if (!prod) return null;
                  const pText = getProductText(prod, lang);
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        setSelectedRecipe(null);
                        onInspectProduct(prod);
                      }}
                      className="flex items-center gap-3 rounded-[22px] border border-[#887050]/18 bg-white p-3 text-start transition hover:border-[#E02020] hover:bg-[#FDF2F2] cursor-pointer"
                    >
                      <img
                        src={prod.image}
                        alt={pText.name}
                        className="h-12 w-12 shrink-0 object-contain"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#1E1914]">{pText.name}</div>
                        <div className="text-[11px] font-semibold text-[#E02020]">
                          {formatWeight(prod.weight, lang)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
