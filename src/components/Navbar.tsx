import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Menu,
  Moon,
  Newspaper,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { COPY, isRtl, Lang, LANGUAGES } from '../data/i18n';

const THEME_TOGGLE_LABEL: Record<Lang, { toDark: string; toLight: string }> = {
  fa: { toDark: 'حالت شب', toLight: 'حالت روز' },
  en: { toDark: 'Dark mode', toLight: 'Light mode' },
  ar: { toDark: 'الوضع الليلي', toLight: 'الوضع النهاري' },
  ru: { toDark: 'Тёмная тема', toLight: 'Светлая тема' },
  de: { toDark: 'Dunkelmodus', toLight: 'Hellmodus' },
};

const EXPLORE_LABEL: Record<Lang, string> = {
  fa: 'درباره سمیه',
  en: 'About Somayeh',
  ar: 'عالم سمية',
  ru: 'О компании',
  de: 'Über Somayeh',
};

const LangFlag: React.FC<{ code: Lang; className?: string }> = ({
  code,
  className = 'h-3.5 w-[21px]',
}) => {
  const renderFlag = () => {
    switch (code) {
      case 'fa':
        return (
          <>
            <rect width="24" height="5.4" y="0" fill="#239F40" />
            <rect width="24" height="5.3" y="5.35" fill="#FFFFFF" />
            <rect width="24" height="5.4" y="10.6" fill="#DA0000" />
            <circle cx="12" cy="8" r="1.55" fill="#DA0000" />
          </>
        );
      case 'en':
        return (
          <>
            <rect width="24" height="16" fill="#012169" />
            <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.4" />
            <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="4.8" />
            <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.6" />
          </>
        );
      case 'ar':
        return (
          <>
            <rect width="24" height="5.4" y="0" fill="#00732F" />
            <rect width="24" height="5.3" y="5.35" fill="#FFFFFF" />
            <rect width="24" height="5.4" y="10.6" fill="#000000" />
            <rect width="6.2" height="16" x="0" y="0" fill="#FF0000" />
          </>
        );
      case 'ru':
        return (
          <>
            <rect width="24" height="5.4" y="0" fill="#FFFFFF" />
            <rect width="24" height="5.3" y="5.35" fill="#0039A6" />
            <rect width="24" height="5.4" y="10.6" fill="#D52B1E" />
          </>
        );
      case 'de':
        return (
          <>
            <rect width="24" height="5.4" y="0" fill="#000000" />
            <rect width="24" height="5.3" y="5.35" fill="#DD0000" />
            <rect width="24" height="5.4" y="10.6" fill="#FFCE00" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`shrink-0 overflow-hidden rounded-[4px] ring-1 ring-black/15 ${className}`}
    >
      {renderFlag()}
    </svg>
  );
};

interface NavbarProps {
  lang: Lang;
  activePage: 'home' | 'gallery' | 'catalog' | 'about' | 'recipes' | 'wiki' | 'careers';
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectLang: (lang: Lang) => void;
  onNavigate: (id: string) => void;
  onOpenGallery: () => void;
  onOpenCatalog: () => void;
  onOpenAbout: () => void;
  onOpenRecipes: () => void;
  onOpenWiki: () => void;
  onOpenCareers: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activePage,
  theme,
  onToggleTheme,
  onSelectLang,
  onNavigate,
  onOpenGallery,
  onOpenCatalog,
  onOpenAbout,
  onOpenRecipes,
  onOpenWiki,
  onOpenCareers,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [homeSection, setHomeSection] = useState<string>('hero-stage');

  const langMenuRef = useRef<HTMLDivElement>(null);
  const exploreMenuRef = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  const currentLangMeta = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangOpen(false);
      }
      if (exploreMenuRef.current && !exploreMenuRef.current.contains(target)) {
        setExploreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setExploreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Scroll elevation + accurate Home section scroll-spy
  useEffect(() => {
    const sectionIds = [
      'hero-stage',
      'kashk-story',
      'kashkam-bento',
      'lime-story',
      'products-gallery',
      'recipes-journal',
      'heritage-export',
      'contact-portal',
    ];

    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);

      if (activePage !== 'home') return;

      const probeY = y + window.innerHeight * 0.34;
      let current = 'hero-stage';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (probeY >= top) {
            current = id;
          }
        }
      }
      setHomeSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  const exploreItems = [
    {
      id: 'about',
      label: t.nav.about,
      type: 'about' as const,
      icon: Building2,
    },
    {
      id: 'wiki',
      label: t.nav.wiki,
      type: 'wiki' as const,
      icon: BookOpen,
    },
    {
      id: 'gallery-news',
      label: t.nav.gallery,
      type: 'gallery' as const,
      icon: Newspaper,
    },
    {
      id: 'careers',
      label: t.nav.careers,
      type: 'careers' as const,
      icon: Briefcase,
    },
  ];

  const allDrawerLinks = [
    { id: 'hero-stage', label: t.nav.home, type: 'home' as const },
    { id: 'catalog', label: t.nav.products, type: 'catalog' as const },
    { id: 'recipes', label: t.nav.recipes, type: 'recipes' as const },
    { id: 'about', label: t.nav.about, type: 'about' as const },
    { id: 'wiki', label: t.nav.wiki, type: 'wiki' as const },
    { id: 'gallery-news', label: t.nav.gallery, type: 'gallery' as const },
    { id: 'careers', label: t.nav.careers, type: 'careers' as const },
    { id: 'contact-portal', label: t.nav.contact, type: 'section' as const },
  ];

  const handleAction = (type: string, id: string) => {
    setMobileOpen(false);
    setExploreOpen(false);
    if (type === 'gallery') onOpenGallery();
    else if (type === 'catalog') onOpenCatalog();
    else if (type === 'about') onOpenAbout();
    else if (type === 'recipes') onOpenRecipes();
    else if (type === 'wiki') onOpenWiki();
    else if (type === 'careers') onOpenCareers();
    else onNavigate(id);
  };

  const isHomeActive =
    activePage === 'home' &&
    ['hero-stage', 'kashk-story', 'kashkam-bento', 'lime-story'].includes(homeSection);
  const isProductsActive =
    activePage === 'catalog' || (activePage === 'home' && homeSection === 'products-gallery');
  const isRecipesActive =
    activePage === 'recipes' || (activePage === 'home' && homeSection === 'recipes-journal');
  const isExploreActive =
    ['about', 'wiki', 'gallery', 'careers'].includes(activePage) ||
    (activePage === 'home' && homeSection === 'heritage-export');
  const isContactActive = activePage === 'home' && homeSection === 'contact-portal';

  const navPillClass = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
      active
        ? 'bg-[#E02020] text-white shadow-[0_8px_20px_-8px_rgba(224,32,32,0.55)]'
        : 'text-[#1E1914]/85 hover:bg-[#887050]/12 hover:text-[#1E1914]'
    }`;

  return (
    <>
      {/* Dimmed Backdrop Overlay when Mobile Drawer is Open */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#1E1914]/35 backdrop-blur-[3px] transition-opacity lg:hidden"
        />
      )}

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6 lg:px-10">
        <div
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full px-4 transition-all duration-300 sm:px-6 ${
            isScrolled || mobileOpen ? 'apple-glass-nav-scrolled' : 'apple-glass-nav'
          }`}
        >
          {/* Official Somayeh Logo Emblem */}
          <a
            href="#hero-stage"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('hero-stage');
            }}
            className="flex shrink-0 items-center gap-2.5 cursor-pointer"
          >
            <img
              src={isRtl(lang) ? './assets/somayeh/logo_fa.webp' : './assets/somayeh/logo_en.webp'}
              alt={t.brandFull}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          {/* Breathable 5-Item Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => handleAction('home', 'hero-stage')}
              className={navPillClass(isHomeActive)}
            >
              {t.nav.home}
            </button>

            <button
              type="button"
              onClick={() => handleAction('catalog', 'catalog')}
              className={navPillClass(isProductsActive)}
            >
              {t.nav.products}
            </button>

            <button
              type="button"
              onClick={() => handleAction('recipes', 'recipes')}
              className={navPillClass(isRecipesActive)}
            >
              {t.nav.recipes}
            </button>

            {/* Grouped Corporate & Knowledge Dropdown */}
            <div ref={exploreMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setExploreOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={exploreOpen}
                className={`inline-flex items-center gap-1.5 ${navPillClass(isExploreActive)}`}
              >
                <span>{EXPLORE_LABEL[lang]}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    exploreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {exploreOpen && (
                <div
                  role="menu"
                  className="somayeh-drawer-surface absolute start-0 top-full z-50 mt-2.5 w-60 rounded-[24px] p-2"
                >
                  {exploreItems.map((item) => {
                    const Icon = item.icon;
                    const subActive = activePage === item.type;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleAction(item.type, item.id)}
                        className={`flex w-full items-center gap-3 rounded-[16px] px-3.5 py-2.5 text-start text-xs font-semibold transition cursor-pointer ${
                          subActive
                            ? 'bg-[#FDF2F2] text-[#E02020]'
                            : 'text-[#1E1914] hover:bg-[#F4EFE7]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                            subActive
                              ? 'bg-[#E02020] text-white'
                              : 'bg-[#F4EFE7] text-[#887050]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleAction('section', 'contact-portal')}
              className={navPillClass(isContactActive)}
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? THEME_TOGGLE_LABEL[lang].toLight : THEME_TOGGLE_LABEL[lang].toDark}
              title={theme === 'dark' ? THEME_TOGGLE_LABEL[lang].toLight : THEME_TOGGLE_LABEL[lang].toDark}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B49559]/40 bg-white/90 text-[#5F4D35] transition hover:border-[#B49559] hover:bg-[#EFE7D8] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#E6C275]" />
              ) : (
                <Moon className="h-4 w-4 text-[#5F4D35]" />
              )}
            </button>

            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                className="inline-flex items-center gap-2 rounded-full border border-[#B49559]/40 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#5F4D35] transition hover:border-[#B49559] hover:bg-[#EFE7D8] cursor-pointer"
              >
                <LangFlag code={currentLangMeta.code} />
                <span>{currentLangMeta.short}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#887050] transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label="Language selector"
                  className="somayeh-drawer-surface absolute end-0 top-full z-50 mt-2.5 w-48 rounded-[22px] p-1.5"
                >
                  {LANGUAGES.map((item) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onSelectLang(item.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-[14px] px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-[#FDF2F2] text-[#E02020]'
                            : 'text-[#1E1914] hover:bg-[#F4EFE7]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <LangFlag code={item.code} />
                          <span>{item.native}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#887050]">
                            {item.short}
                          </span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-[#E02020]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="https://www.digikala.com/brand/somayeh/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                mobileOpen ? 'hidden lg:inline-flex' : 'hidden sm:inline-flex'
              } items-center gap-1.5 rounded-full bg-[#E02020] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(224,32,32,0.55)] transition hover:bg-[#B81818]`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">{t.nav.shop}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/25 bg-white text-[#1E1914] shadow-xs transition hover:bg-[#F4EFE7] lg:hidden cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Opaque High-Contrast Mobile Drawer (Zero Bleed-Through) */}
        {mobileOpen && (
          <div className="somayeh-drawer-surface mx-auto mt-2.5 max-w-7xl rounded-[28px] p-4 lg:hidden">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {allDrawerLinks.map((item) => {
                const isActive =
                  (item.type === 'home' && isHomeActive) ||
                  (item.type === 'section' && isContactActive) ||
                  (item.type === 'gallery' && activePage === 'gallery') ||
                  (item.type === 'catalog' && activePage === 'catalog') ||
                  (item.type === 'about' && activePage === 'about') ||
                  (item.type === 'recipes' && activePage === 'recipes') ||
                  (item.type === 'wiki' && activePage === 'wiki') ||
                  (item.type === 'careers' && activePage === 'careers');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAction(item.type, item.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-start text-sm font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#FDF2F2] font-bold text-[#E02020] ring-1 ring-[#E02020]/20'
                        : 'text-[#1E1914] hover:bg-[#F4EFE7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#E02020]" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#B49559]/25 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((item) => {
                  const active = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        onSelectLang(item.code);
                        setMobileOpen(false);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#E02020] text-white'
                          : 'border border-[#B49559]/35 bg-white text-[#5F4D35]'
                      }`}
                    >
                      <LangFlag code={item.code} className="h-3 w-[18px]" />
                      <span>{item.native}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#5F4D35] transition hover:bg-[#EFE7D8] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#E6C275]" />
                    <span>{THEME_TOGGLE_LABEL[lang].toLight}</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#5F4D35]" />
                    <span>{THEME_TOGGLE_LABEL[lang].toDark}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href="https://www.digikala.com/brand/somayeh/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E02020] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#B81818]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{t.nav.shop}</span>
            </a>
          </div>
        )}
      </header>
    </>
  );
};
