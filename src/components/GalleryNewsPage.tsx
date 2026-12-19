import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ExternalLink,
  MapPin,
  Newspaper,
  Play,
  X,
} from 'lucide-react';
import { formatCount, isRtl, Lang } from '../data/i18n';
import { localizeNewsItem, PAGES_I18N } from '../data/locales';
import { GALLERY_NEWS_ITEMS, GalleryCategory, GalleryNewsItem } from '../data/galleryNews';

interface GalleryNewsPageProps {
  lang: Lang;
  onBackHome: () => void;
}

export const GalleryNewsPage: React.FC<GalleryNewsPageProps> = ({ lang, onBackHome }) => {
  const ui = PAGES_I18N[lang];
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryNewsItem | null>(null);

  const filters: GalleryCategory[] = ['all', 'news', 'campaigns', 'interviews'];

  const counts = useMemo(() => {
    return {
      all: GALLERY_NEWS_ITEMS.length,
      news: GALLERY_NEWS_ITEMS.filter((i) => i.category === 'news').length,
      campaigns: GALLERY_NEWS_ITEMS.filter((i) => i.category === 'campaigns').length,
      interviews: GALLERY_NEWS_ITEMS.filter((i) => i.category === 'interviews').length,
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_NEWS_ITEMS;
    return GALLERY_NEWS_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const featuredItem =
    activeFilter === 'all'
      ? filteredItems.find((i) => i.featured) ?? filteredItems[0]
      : null;

  const gridItems = featuredItem
    ? filteredItems.filter((i) => i.id !== featuredItem.id)
    : filteredItems;

  const selectedIndex = selectedItem
    ? GALLERY_NEWS_ITEMS.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl(lang) ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const featuredLoc = featuredItem ? localizeNewsItem(featuredItem, lang) : null;
  const selectedLoc = selectedItem ? localizeNewsItem(selectedItem, lang) : null;

  const handleStepArticle = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + dir + GALLERY_NEWS_ITEMS.length) % GALLERY_NEWS_ITEMS.length;
    setSelectedItem(GALLERY_NEWS_ITEMS[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Back Breadcrumb & Newsroom Header */}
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
            <span>{ui.newsTopBadge}</span>
          </span>
        </div>

        <div className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
            {ui.newsTitlePre}{' '}
            <span className="somayeh-text-gradient">{ui.newsTitleGrad}</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {ui.newsDesc}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {filters.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'bg-[#E02020] text-white shadow-[0_12px_28px_-12px_rgba(224,32,32,0.55)]'
                    : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:border-[#887050] hover:bg-[#F4EFE7]'
                }`}
              >
                <span>{ui.newsFilters[cat]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F4EFE7] text-[#5F4D35]'
                  }`}
                >
                  {formatCount(counts[cat], lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Headline Bento Card */}
        {featuredItem && featuredLoc && (
          <article
            onClick={() => setSelectedItem(featuredItem)}
            className="apple-card group mt-10 grid overflow-hidden lg:grid-cols-12 transition duration-300 hover:border-[#E02020]/35 hover:shadow-xl cursor-pointer"
          >
            <div className="relative min-h-[280px] overflow-hidden bg-[#1E1914] lg:col-span-6 lg:min-h-[380px]">
              <img
                src={featuredItem.image}
                alt={featuredLoc.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#E02020] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
                  {ui.newsFeaturedBadge}
                </span>
                {featuredItem.videoUrl && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                    <Play className="h-3 w-3 fill-[#E02020] text-[#E02020]" />
                    <span>{ui.newsVideoBadge}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#887050]">
                  <span className="rounded-full bg-[#F4EFE7] px-3 py-1 text-[#5F4D35]">
                    {ui.newsFilters[featuredItem.category]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#E02020]" />
                    {featuredLoc.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#B49559]" />
                    {featuredLoc.venue}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020] sm:text-3xl">
                  {featuredLoc.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5042] sm:text-base">
                  {featuredLoc.subtitle}
                </p>
                <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#5C5042]/90 sm:text-sm">
                  {featuredLoc.body[0]}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#887050]/12 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-5 py-2.5 text-xs font-semibold text-white transition group-hover:bg-[#B81818]">
                  {featuredItem.videoUrl ? (
                    <Play className="h-3.5 w-3.5 fill-white" />
                  ) : (
                    <Newspaper className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {featuredItem.videoUrl ? ui.newsWatchRead : ui.newsReadMore}
                  </span>
                </span>
              </div>
            </div>
          </article>
        )}

        {/* 3-Column Apple Curved Stories Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridItems.map((item) => {
            const loc = localizeNewsItem(item, lang);
            return (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="apple-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#E02020]/35 hover:shadow-xl cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EFE7]">
                  <img
                    src={item.image}
                    alt={loc.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#1E1914] backdrop-blur-md">
                      {ui.newsFilters[item.category]}
                    </span>

                    {item.videoUrl && (
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E02020] text-white shadow-md transition-transform group-hover:scale-110">
                        <Play className="h-3.5 w-3.5 fill-white" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#887050]">
                      <span>{loc.date}</span>
                      <span>•</span>
                      <span className="truncate">{loc.venue}</span>
                    </div>

                    <h3 className="mt-2.5 line-clamp-2 text-lg font-extrabold leading-snug text-[#1E1914] transition-colors group-hover:text-[#E02020]">
                      {loc.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
                      {loc.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#887050]/12 pt-4 text-xs font-bold">
                    <span className="text-[#E02020]">
                      {item.videoUrl ? ui.newsWatchShort : ui.newsReadInterview}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F2] text-[#5F4D35] transition group-hover:bg-[#E02020] group-hover:text-white">
                      <NextIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Article & Video Reader Modal */}
      {selectedItem && selectedLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/60 p-4 backdrop-blur-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[36px] border border-[#887050]/25 bg-white p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                {ui.newsFilters[selectedItem.category]}
              </span>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Player or Cover Image */}
            <div className="overflow-hidden rounded-[26px] border border-[#887050]/16 bg-[#1E1914]">
              {selectedItem.videoUrl ? (
                <video
                  key={selectedItem.id}
                  controls
                  playsInline
                  preload="metadata"
                  poster={selectedItem.image}
                  className="max-h-[420px] w-full bg-[#1E1914] object-contain"
                >
                  <source src={selectedItem.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={selectedItem.image}
                  alt={selectedLoc.title}
                  className="max-h-[380px] w-full object-cover"
                />
              )}
            </div>

            {/* Metadata Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#5F4D35]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3.5 py-1">
                <Calendar className="h-3.5 w-3.5 text-[#E02020]" />
                {selectedLoc.date}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/35 bg-[#F4EFE7] px-3.5 py-1">
                <MapPin className="h-3.5 w-3.5 text-[#B49559]" />
                {selectedLoc.venue}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#1E1914] sm:text-3xl">
              {selectedLoc.title}
            </h2>

            <p className="mt-2.5 text-sm font-semibold text-[#E02020] sm:text-base">
              {selectedLoc.subtitle}
            </p>

            {/* Authentic Paragraphs */}
            <div className="mt-5 space-y-3.5 rounded-[26px] border border-[#887050]/15 bg-[#FAF7F2] p-5 sm:p-6">
              {selectedLoc.body.map((para) => (
                <p key={para} className="text-sm leading-relaxed text-[#1E1914]/90 sm:text-[15px]">
                  {para}
                </p>
              ))}
            </div>

            {/* Bottom Controls: Prev/Next + Official Source Link */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#887050]/14 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepArticle(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <PrevIcon className="h-3.5 w-3.5" />
                  <span>{ui.newsPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepArticle(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <span>{ui.newsNext}</span>
                  <NextIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <a
                href={selectedItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1914] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#E02020]"
              >
                <span>{ui.newsOfficialBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
