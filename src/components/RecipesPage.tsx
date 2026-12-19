import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Search,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { getProductText, localizeRecipe, PAGES_I18N } from '../data/locales';
import { ALL_SOMAYEH_RECIPES, FullRecipeItem, RecipeFilterId } from '../data/recipesData';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';

interface RecipesPageProps {
  lang: Lang;
  onBackHome: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export const RecipesPage: React.FC<RecipesPageProps> = ({
  lang,
  onBackHome,
  onInspectProduct,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [activeFilter, setActiveFilter] = useState<RecipeFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<FullRecipeItem | null>(null);

  const filterOrder: RecipeFilterId[] = [
    'all',
    'kashk',
    'pomegranate',
    'lime-herbal',
    'vinegar-canned',
  ];

  const filterCounts = useMemo(() => {
    const map: Record<RecipeFilterId, number> = {
      all: ALL_SOMAYEH_RECIPES.length,
      kashk: ALL_SOMAYEH_RECIPES.filter((r) => r.category === 'kashk').length,
      pomegranate: ALL_SOMAYEH_RECIPES.filter((r) => r.category === 'pomegranate').length,
      'lime-herbal': ALL_SOMAYEH_RECIPES.filter((r) => r.category === 'lime-herbal').length,
      'vinegar-canned': ALL_SOMAYEH_RECIPES.filter((r) => r.category === 'vinegar-canned').length,
    };
    return map;
  }, []);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SOMAYEH_RECIPES.filter((recipe) => {
      if (activeFilter !== 'all' && recipe.category !== activeFilter) return false;
      if (!q) return true;
      const loc = localizeRecipe(recipe, lang);
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.desc.toLowerCase().includes(q) ||
        loc.tag.toLowerCase().includes(q) ||
        recipe.titleFa.toLowerCase().includes(q) ||
        recipe.titleEn.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, lang, searchQuery]);

  const featuredRecipe =
    activeFilter === 'all' && !searchQuery.trim()
      ? filteredRecipes.find((r) => r.featured) ?? filteredRecipes[0]
      : null;

  const gridRecipes = featuredRecipe
    ? filteredRecipes.filter((r) => r.id !== featuredRecipe.id)
    : filteredRecipes;

  const selectedIndex = selectedRecipe
    ? ALL_SOMAYEH_RECIPES.findIndex((r) => r.id === selectedRecipe.id)
    : -1;

  const stepRecipe = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + dir + ALL_SOMAYEH_RECIPES.length) % ALL_SOMAYEH_RECIPES.length;
    setSelectedRecipe(ALL_SOMAYEH_RECIPES[nextIdx]);
  };

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const PrevIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl(lang) ? ArrowLeft : ArrowRight;
  const featuredLoc = featuredRecipe ? localizeRecipe(featuredRecipe, lang) : null;
  const selectedLoc = selectedRecipe ? localizeRecipe(selectedRecipe, lang) : null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] shadow-sm transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
          >
            <BackIcon className="h-3.5 w-3.5" />
            <span>{ui.backHome}</span>
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-2 w-2 rounded-full bg-[#B49559]" />
            <span>{ui.recipesTopBadge}</span>
          </span>
        </div>

        {/* Title & Search Bar Row */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
              {ui.recipesTitlePre}{' '}
              <span className="somayeh-text-gradient">{ui.recipesTitleGrad}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C5042] sm:text-lg">
              {ui.recipesDesc}
            </p>
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-4 w-4 text-[#887050] start-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.recipesSearchPlaceholder}
              className="w-full rounded-full border border-[#887050]/24 bg-white py-3 ps-11 pe-10 text-sm text-[#1E1914] shadow-sm placeholder:text-[#887050]/70 focus:border-[#E02020] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 -translate-y-1/2 end-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F4EFE7] text-[#5F4D35] hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label={ui.clearSearch}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {filterOrder.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'bg-[#E02020] text-white shadow-[0_10px_24px_-10px_rgba(224,32,32,0.55)]'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:border-[#B49559] hover:bg-[#F4EFE7]'
                }`}
              >
                <span>{ui.recipeFilters[cat]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F4EFE7] text-[#5F4D35]'
                  }`}
                >
                  {formatCount(filterCounts[cat], lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Chef Pick */}
        {featuredRecipe && featuredLoc && (
          <article
            onClick={() => setSelectedRecipe(featuredRecipe)}
            className="apple-card group mt-10 grid overflow-hidden lg:grid-cols-12 transition duration-300 hover:border-[#B49559]/60 hover:shadow-xl cursor-pointer"
          >
            <div className="relative min-h-[280px] overflow-hidden bg-[#1E1914] lg:col-span-6 lg:min-h-[380px]">
              <img
                src={featuredRecipe.image}
                alt={featuredLoc.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#E02020] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
                  {ui.recipesSignatureBadge}
                </span>
                <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                  {featuredLoc.prep}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-[#FAF7F2] px-3.5 py-1 text-[11px] font-bold text-[#8A6D3B]">
                  {featuredLoc.tag}
                </div>

                <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020] sm:text-3xl">
                  {featuredLoc.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                  {featuredLoc.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {featuredRecipe.linkedProductIds.map((pid) => {
                    const p = PRODUCTS.find((item) => item.id === pid);
                    if (!p) return null;
                    const pText = getProductText(p, lang);
                    return (
                      <span
                        key={p.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/18 bg-[#FAF7F2] px-3 py-1 text-[11px] font-semibold text-[#5F4D35]"
                      >
                        <img src={p.image} alt="" className="h-4 w-4 object-contain" />
                        <span>{pText.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#887050]/12 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-5 py-2.5 text-xs font-semibold text-white transition group-hover:bg-[#B81818]">
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  <span>{t.recipes.viewRecipe}</span>
                </span>
                <span className="text-xs font-bold text-[#8A6D3B]">{featuredLoc.servings}</span>
              </div>
            </div>
          </article>
        )}

        {/* Recipe Grid or Empty Search State */}
        {gridRecipes.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridRecipes.map((recipe) => {
              const rLoc = localizeRecipe(recipe, lang);
              return (
                <article
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className="apple-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#B49559]/60 hover:shadow-xl cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EFE7]">
                    <img
                      src={recipe.image}
                      alt={rLoc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="rounded-full border border-[#B49559]/30 bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                        {rLoc.prep}
                      </span>
                      <span className="rounded-full bg-[#1E1914]/78 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                        {ui.recipeFilters[recipe.category]}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="text-[11px] font-bold text-[#E02020]">{rLoc.tag}</div>
                      <h3 className="mt-2 text-lg font-extrabold text-[#1E1914] transition-colors group-hover:text-[#E02020]">
                        {rLoc.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C5042]">
                        {rLoc.desc}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#887050]/12 pt-4 text-xs font-bold text-[#5F4D35]">
                      <span className="text-[#E02020]">{t.recipes.viewRecipe}</span>
                      <span className="rounded-full border border-[#B49559]/30 bg-[#F4EFE7] px-3 py-1 text-[#5F4D35]">
                        {rLoc.servings}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="apple-card mt-10 flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-base font-bold text-[#1E1914]">{ui.catalogEmptyTitle}</p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#E02020] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B81818] cursor-pointer"
            >
              {ui.recipeFilters.all}
            </button>
          </div>
        )}

        {/* Bottom Direct Link Bar to Full Somayeh Chef Archive */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[32px] border border-[#B49559]/35 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="text-xs font-bold text-[#B49559]">{ui.recipesArchiveEyebrow}</div>
            <h3 className="mt-1 text-lg font-extrabold text-[#1E1914] sm:text-xl">
              {ui.recipesArchiveTitle}
            </h3>
          </div>
          <a
            href="https://www.somayehco.com/fa/recipe/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E1914] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#E02020]"
          >
            <span>{ui.recipesArchiveBtn}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Full Recipe Detail Modal */}
      {selectedRecipe && selectedLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/58 p-4 backdrop-blur-md"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[36px] border border-[#B49559]/30 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                {ui.recipeFilters[selectedRecipe.category]}
              </span>
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label={t.modal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={selectedRecipe.image}
              alt={selectedLoc.title}
              className="h-64 w-full rounded-[26px] object-cover sm:h-72"
            />

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5F4D35]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3.5 py-1">
                <Clock className="h-3.5 w-3.5 text-[#E02020]" />
                {selectedLoc.prep}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/30 bg-[#F4EFE7] px-3.5 py-1">
                <UtensilsCrossed className="h-3.5 w-3.5 text-[#B49559]" />
                {selectedLoc.servings}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold text-[#1E1914] sm:text-3xl">
              {selectedLoc.title}
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[#887050]/15 bg-[#FAF7F2] p-4">
                <h3 className="text-sm font-bold text-[#1E1914]">{t.recipes.ingredientsTitle}</h3>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#5C5042]">
                  {selectedLoc.ingredients.map((ing) => (
                    <li key={ing}>• {ing}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#887050]/15 bg-[#FAF7F2] p-4">
                <h3 className="text-sm font-bold text-[#1E1914]">{t.recipes.stepsTitle}</h3>
                <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#5C5042]">
                  {selectedLoc.steps.map((st, idx) => (
                    <li key={st}>
                      <span className="font-bold text-[#E02020]">{idx + 1}. </span>
                      {st}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Linked Somayeh Products */}
            <div className="mt-6">
              <div className="mb-3 text-xs font-bold text-[#8A6D3B]">{t.recipes.productsTitle}</div>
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
                      className="flex items-center gap-3 rounded-[22px] border border-[#B49559]/30 bg-white p-3 text-start transition hover:border-[#E02020] hover:bg-[#FDF2F2] cursor-pointer"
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

            {/* Modal Footer: Prev/Next + Link to somayehco.com */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#887050]/14 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepRecipe(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <PrevIcon className="h-3.5 w-3.5" />
                  <span>{ui.recipesPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepRecipe(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <span>{ui.recipesNext}</span>
                  <NextIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <a
                href={selectedRecipe.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1914] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#E02020]"
              >
                <span>{ui.recipesOfficialBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
