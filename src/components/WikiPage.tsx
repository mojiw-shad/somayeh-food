import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { getProductText, localizeWikiArticle, PAGES_I18N } from '../data/locales';
import { WIKI_ARTICLES, WikiArticle, WikiCategory } from '../data/wikiData';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';

interface WikiPageProps {
  lang: Lang;
  onBackHome: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export const WikiPage: React.FC<WikiPageProps> = ({
  lang,
  onBackHome,
  onInspectProduct,
}) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [activeCategory, setActiveCategory] = useState<WikiCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<WikiArticle | null>(null);

  const categories: WikiCategory[] = ['all', 'kashk-kashkam', 'health', 'condiments'];

  const counts = useMemo(() => {
    return {
      all: WIKI_ARTICLES.length,
      'kashk-kashkam': WIKI_ARTICLES.filter((a) => a.category === 'kashk-kashkam').length,
      health: WIKI_ARTICLES.filter((a) => a.category === 'health').length,
      condiments: WIKI_ARTICLES.filter((a) => a.category === 'condiments').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WIKI_ARTICLES.filter((art) => {
      if (activeCategory !== 'all' && art.category !== activeCategory) return false;
      if (!q) return true;
      const loc = localizeWikiArticle(art, lang);
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q) ||
        art.titleFa.toLowerCase().includes(q) ||
        art.titleEn.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, lang, searchQuery]);

  const featuredArticle =
    activeCategory === 'all' && !searchQuery.trim()
      ? filtered.find((a) => a.featured) ?? filtered[0]
      : null;

  const gridArticles = featuredArticle
    ? filtered.filter((a) => a.id !== featuredArticle.id)
    : filtered;

  const selectedIndex = selectedArticle
    ? WIKI_ARTICLES.findIndex((a) => a.id === selectedArticle.id)
    : -1;

  const stepArticle = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + dir + WIKI_ARTICLES.length) % WIKI_ARTICLES.length;
    setSelectedArticle(WIKI_ARTICLES[nextIdx]);
  };

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const PrevIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl(lang) ? ArrowLeft : ArrowRight;
  const featuredLoc = featuredArticle ? localizeWikiArticle(featuredArticle, lang) : null;
  const selectedLoc = selectedArticle ? localizeWikiArticle(selectedArticle, lang) : null;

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

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/35 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-2 w-2 rounded-full bg-[#B49559]" />
            <span>{ui.wikiTopBadge}</span>
          </span>
        </div>

        {/* Title & Search Bar */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
              {ui.wikiTitlePre}{' '}
              <span className="somayeh-text-gradient">{ui.wikiTitleGrad}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C5042] sm:text-lg">
              {ui.wikiDesc}
            </p>
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-4 w-4 text-[#887050] start-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.wikiSearchPlaceholder}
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

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'bg-[#E02020] text-white shadow-[0_10px_24px_-10px_rgba(224,32,32,0.55)]'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:border-[#B49559] hover:bg-[#F4EFE7]'
                }`}
              >
                <span>{ui.wikiFilters[cat]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F4EFE7] text-[#5F4D35]'
                  }`}
                >
                  {formatCount(counts[cat], lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Knowledge Article */}
        {featuredArticle && featuredLoc && (
          <article
            onClick={() => setSelectedArticle(featuredArticle)}
            className="apple-card group mt-10 grid overflow-hidden lg:grid-cols-12 transition duration-300 hover:border-[#B49559]/60 hover:shadow-xl cursor-pointer"
          >
            <div className="relative min-h-[280px] overflow-hidden bg-[#1E1914] lg:col-span-6 lg:min-h-[370px]">
              <img
                src={featuredArticle.image}
                alt={featuredLoc.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#E02020] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
                  {ui.wikiFeaturedBadge}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                  <Clock className="h-3 w-3 text-[#B49559]" />
                  {featuredLoc.readTime}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/35 bg-[#FAF7F2] px-3.5 py-1 text-[11px] font-bold text-[#8A6D3B]">
                  {ui.wikiFilters[featuredArticle.category]}
                </span>

                <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020] sm:text-3xl">
                  {featuredLoc.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                  {featuredLoc.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {featuredLoc.takeaways.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-xs font-semibold text-[#1E1914] sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B49559]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#887050]/12 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-5 py-2.5 text-xs font-semibold text-white transition group-hover:bg-[#B81818]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{ui.wikiReadFull}</span>
                </span>
              </div>
            </div>
          </article>
        )}

        {/* 3-Column Wiki Grid or Empty Search State */}
        {gridArticles.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((art) => {
              const aLoc = localizeWikiArticle(art, lang);
              return (
                <article
                  key={art.id}
                  onClick={() => setSelectedArticle(art)}
                  className="apple-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#B49559]/60 hover:shadow-xl cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EFE7]">
                    <img
                      src={art.image}
                      alt={aLoc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                        {ui.wikiFilters[art.category]}
                      </span>
                      <span className="rounded-full bg-[#1E1914]/78 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                        {aLoc.readTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="line-clamp-2 text-lg font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020]">
                        {aLoc.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
                        {aLoc.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#887050]/12 pt-4 text-xs font-bold">
                      <span className="text-[#E02020]">{ui.wikiReadMore}</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F2] text-[#5F4D35] transition group-hover:bg-[#E02020] group-hover:text-white">
                        <NextIcon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="apple-card mt-10 flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-base font-bold text-[#1E1914]">{ui.wikiEmpty}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#E02020] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B81818] cursor-pointer"
            >
              {ui.wikiShowAll}
            </button>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && selectedLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/60 p-4 backdrop-blur-md"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[36px] border border-[#B49559]/30 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                  {ui.wikiFilters[selectedArticle.category]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE7] px-3 py-1 text-xs font-semibold text-[#5F4D35]">
                  <Clock className="h-3 w-3 text-[#B49559]" />
                  {selectedLoc.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label={t.modal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={selectedArticle.image}
              alt={selectedLoc.title}
              className="max-h-[340px] w-full rounded-[26px] object-cover"
            />

            <h2 className="mt-5 text-2xl font-extrabold leading-snug text-[#1E1914] sm:text-3xl">
              {selectedLoc.title}
            </h2>

            {/* Key Takeaways Highlight Box */}
            <div className="mt-5 rounded-[24px] border border-[#B49559]/35 bg-[#FDF2F2] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E02020]">
                <Sparkles className="h-4 w-4 text-[#B49559]" />
                <span>{ui.wikiKeyTakeaways}</span>
              </div>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {selectedLoc.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-xs font-semibold text-[#1E1914]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E02020]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Body Paragraphs */}
            <div className="mt-5 space-y-3.5 rounded-[26px] border border-[#887050]/15 bg-[#FAF7F2] p-5 sm:p-6">
              {selectedLoc.body.map((para) => (
                <p
                  key={para}
                  className="whitespace-pre-line text-sm leading-relaxed text-[#1E1914]/90 sm:text-[15px]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Linked Somayeh 3D Products */}
            <div className="mt-6">
              <div className="mb-3 text-xs font-bold text-[#8A6D3B]">{ui.wikiRelatedProducts}</div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {selectedArticle.linkedProductIds.map((pid) => {
                  const prod = PRODUCTS.find((p) => p.id === pid);
                  if (!prod) return null;
                  const pText = getProductText(prod, lang);
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        setSelectedArticle(null);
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

            {/* Modal Footer: Prev/Next & Link to official somayehco.com */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#887050]/14 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepArticle(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <PrevIcon className="h-3.5 w-3.5" />
                  <span>{ui.wikiPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepArticle(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <span>{ui.wikiNext}</span>
                  <NextIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <a
                href={selectedArticle.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1914] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#E02020]"
              >
                <span>{ui.wikiOfficialBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
