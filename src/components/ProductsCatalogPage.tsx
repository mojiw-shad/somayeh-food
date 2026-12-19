import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Search, X } from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { getCategoryLabel, getProductText, PAGES_I18N } from '../data/locales';
import {
  CATEGORIES,
  CategoryId,
  PRODUCTS,
  ProductItem,
  formatWeight,
} from '../data/products';

interface ProductsCatalogPageProps {
  lang: Lang;
  onBackHome: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export const ProductsCatalogPage: React.FC<ProductsCatalogPageProps> = ({
  lang,
  onBackHome,
  onInspectProduct,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [filterCat, setFilterCat] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: PRODUCTS.length };
    for (const cat of CATEGORIES) {
      map[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
    }
    return map;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const catMatch = filterCat === 'all' || item.category === filterCat;
      if (!catMatch) return false;
      if (!q) return true;
      const loc = getProductText(item, lang);
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.packaging.toLowerCase().includes(q) ||
        item.nameFa.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.weight.toLowerCase().includes(q)
      );
    });
  }, [filterCat, lang, searchQuery]);

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Back Breadcrumb & Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] shadow-sm transition hover:border-[#E02020] hover:text-[#E02020] cursor-pointer"
          >
            <BackIcon className="h-3.5 w-3.5" />
            <span>{ui.backHome}</span>
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-2 w-2 rounded-full bg-[#E02020]" />
            <span>
              {ui.catalogSubBadge(
                formatCount(PRODUCTS.length, lang),
                formatCount(CATEGORIES.length, lang)
              )}
            </span>
          </span>
        </div>

        {/* Title & Search Bar Row */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
              {ui.catalogTitlePre}{' '}
              <span className="somayeh-text-gradient">{ui.catalogTitleGrad}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C5042] sm:text-lg">
              {ui.catalogDesc}
            </p>
          </div>

          {/* Search Input Pill with Clear Action */}
          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-4 w-4 text-[#887050] start-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.gallery.searchPlaceholder}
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

        {/* All 11 Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterCat('all')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              filterCat === 'all'
                ? 'bg-[#E02020] text-white shadow-[0_10px_24px_-10px_rgba(224,32,32,0.55)]'
                : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:border-[#887050] hover:bg-[#F4EFE7]'
            }`}
          >
            <span>{t.gallery.allFilter}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                filterCat === 'all' ? 'bg-white/20 text-white' : 'bg-[#F4EFE7] text-[#5F4D35]'
              }`}
            >
              {formatCount(categoryCounts.all, lang)}
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const active = filterCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilterCat(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#1E1914] text-white shadow-sm'
                    : 'border border-[#887050]/20 bg-white text-[#5C5042] hover:border-[#887050] hover:bg-[#F4EFE7] hover:text-[#1E1914]'
                }`}
              >
                <span>{getCategoryLabel(cat, lang)}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/15 text-white' : 'bg-[#F4EFE7] text-[#887050]'
                  }`}
                >
                  {formatCount(categoryCounts[cat.id] ?? 0, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* 5-Column Product Grid or Clean Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-5">
            {filteredProducts.map((item) => {
              const pText = getProductText(item, lang);
              return (
                <div
                  key={item.id}
                  onClick={() => onInspectProduct(item)}
                  className="group flex flex-col justify-between rounded-[28px] border border-[#887050]/16 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E02020]/35 hover:shadow-lg cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F4EFE7] px-2.5 py-0.5 text-[10px] font-bold text-[#5F4D35]">
                      {formatWeight(item.weight, lang)}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F2] text-[#887050] transition group-hover:bg-[#E02020] group-hover:text-white">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="my-4 flex h-36 items-center justify-center rounded-[22px] bg-[#FAF7F2] p-3">
                    <img
                      src={item.image}
                      alt={pText.name}
                      loading="lazy"
                      className="h-full max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <h2 className="line-clamp-2 text-xs font-bold leading-snug text-[#1E1914] sm:text-sm">
                      {pText.name}
                    </h2>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#887050]">
                      <span className="truncate">{pText.packaging}</span>
                      <span className="shrink-0 font-semibold text-[#E02020]">{t.gallery.view3D}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="apple-card mt-10 flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-base font-bold text-[#1E1914]">{ui.catalogEmptyTitle}</p>
            <p className="mt-1.5 text-sm text-[#5C5042]">{ui.catalogEmptySub}</p>
            <button
              type="button"
              onClick={() => {
                setFilterCat('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-[#E02020] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B81818] cursor-pointer"
            >
              {ui.catalogShowAll}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
