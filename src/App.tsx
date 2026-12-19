import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { COPY, isRtl, Lang } from './data/i18n';
import { ProductItem } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KashkScrollSection } from './components/KashkScrollSection';
import { KashkamBentoSection } from './components/KashkamBentoSection';
import { LimeJuiceSection } from './components/LimeJuiceSection';
import { ProductGallerySection } from './components/ProductGallerySection';
import { ChefJournalSection } from './components/ChefJournalSection';
import { HeritageExportSection } from './components/HeritageExportSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';

// Lazy-load secondary pages so initial homepage bundle stays ultra-light on mobile networks
const GalleryNewsPage = lazy(() =>
  import('./components/GalleryNewsPage').then((m) => ({ default: m.GalleryNewsPage }))
);
const ProductsCatalogPage = lazy(() =>
  import('./components/ProductsCatalogPage').then((m) => ({ default: m.ProductsCatalogPage }))
);
const AboutUsPage = lazy(() =>
  import('./components/AboutUsPage').then((m) => ({ default: m.AboutUsPage }))
);
const RecipesPage = lazy(() =>
  import('./components/RecipesPage').then((m) => ({ default: m.RecipesPage }))
);
const WikiPage = lazy(() =>
  import('./components/WikiPage').then((m) => ({ default: m.WikiPage }))
);
const CareersPage = lazy(() =>
  import('./components/CareersPage').then((m) => ({ default: m.CareersPage }))
);

type ActivePage = 'home' | 'gallery' | 'catalog' | 'about' | 'recipes' | 'wiki' | 'careers';
type ThemeMode = 'light' | 'dark';

function pageFromHash(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#gallery-news') return 'gallery';
  if (window.location.hash === '#catalog') return 'catalog';
  if (window.location.hash === '#about') return 'about';
  if (window.location.hash === '#recipes') return 'recipes';
  if (window.location.hash === '#wiki') return 'wiki';
  if (window.location.hash === '#careers') return 'careers';
  return 'home';
}

export function App() {
  const [lang, setLang] = useState<Lang>('fa');
  const [page, setPage] = useState<ActivePage>(pageFromHash);
  const [theme, setTheme] = useState<ThemeMode>(() =>
    typeof window !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );
  const [selectedProductModal, setSelectedProductModal] = useState<ProductItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    html.style.colorScheme = theme;
    try {
      localStorage.setItem('somayeh-theme', theme);
    } catch {
      // ignore storage quota/privacy errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#120E0B' : '#FAF7F2');
    }
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isRtl(lang) ? 'rtl' : 'ltr';
    const t = COPY[lang];
    const pageTitleMap: Record<ActivePage, string> = {
      home: t.nav.home,
      gallery: t.nav.gallery,
      catalog: t.nav.products,
      about: t.nav.about,
      recipes: t.nav.recipes,
      wiki: t.nav.wiki,
      careers: t.nav.careers,
    };
    document.title = `${pageTitleMap[page]} | ${t.brandFull}`;
  }, [lang, page]);

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash();
      setPage(next);
      if (next !== 'home') {
        requestAnimationFrame(() => {
          lenisRef.current?.scrollTo(0, { immediate: true });
          window.scrollTo({ top: 0, behavior: 'auto' });
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  const navigateHomeSection = (sectionId: string) => {
    if (page !== 'home') {
      setPage('home');
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (sectionId === 'hero-stage') {
            lenisRef.current?.scrollTo(0, { immediate: true });
            window.scrollTo({ top: 0, behavior: 'auto' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
      return;
    }

    if (sectionId === 'hero-stage') {
      lenisRef.current?.scrollTo(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openSubPage = (nextPage: Exclude<ActivePage, 'home'>, hash: string) => {
    setPage(nextPage);
    window.history.replaceState(null, '', hash);
    requestAnimationFrame(() => {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const pageFallback = (
    <div className="flex min-h-[60vh] items-center justify-center pt-28">
      <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#B49559]/30 border-t-[#E02020]" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1914]">
      <Navbar
        lang={lang}
        activePage={page}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onSelectLang={setLang}
        onNavigate={navigateHomeSection}
        onOpenGallery={() => openSubPage('gallery', '#gallery-news')}
        onOpenCatalog={() => openSubPage('catalog', '#catalog')}
        onOpenAbout={() => openSubPage('about', '#about')}
        onOpenRecipes={() => openSubPage('recipes', '#recipes')}
        onOpenWiki={() => openSubPage('wiki', '#wiki')}
        onOpenCareers={() => openSubPage('careers', '#careers')}
      />

      {page !== 'home' ? (
        <main>
          <Suspense fallback={pageFallback}>
            {page === 'gallery' && (
              <GalleryNewsPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
              />
            )}
            {page === 'catalog' && (
              <ProductsCatalogPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
                onInspectProduct={setSelectedProductModal}
              />
            )}
            {page === 'about' && (
              <AboutUsPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
              />
            )}
            {page === 'recipes' && (
              <RecipesPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
                onInspectProduct={setSelectedProductModal}
              />
            )}
            {page === 'wiki' && (
              <WikiPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
                onInspectProduct={setSelectedProductModal}
              />
            )}
            {page === 'careers' && (
              <CareersPage
                lang={lang}
                onBackHome={() => navigateHomeSection('hero-stage')}
              />
            )}
          </Suspense>
        </main>
      ) : (
        <main>
          <HeroSection
            lang={lang}
            isDark={theme === 'dark'}
            onInspectProduct={setSelectedProductModal}
            onNavigate={navigateHomeSection}
          />

          <KashkScrollSection
            lang={lang}
            onInspectProduct={setSelectedProductModal}
          />

          <KashkamBentoSection
            lang={lang}
            onInspectProduct={setSelectedProductModal}
          />

          <LimeJuiceSection
            lang={lang}
            onInspectProduct={setSelectedProductModal}
          />

          <ProductGallerySection
            lang={lang}
            onInspectProduct={setSelectedProductModal}
            onOpenCatalog={() => openSubPage('catalog', '#catalog')}
          />

          <ChefJournalSection
            lang={lang}
            onInspectProduct={setSelectedProductModal}
            onOpenRecipesPage={() => openSubPage('recipes', '#recipes')}
          />

          <HeritageExportSection
            lang={lang}
            onNavigateContact={() => navigateHomeSection('contact-portal')}
          />

          <ContactSection lang={lang} />
        </main>
      )}

      <ProductDetailModal
        product={selectedProductModal}
        lang={lang}
        onSelectProduct={setSelectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onNavigateContact={() => navigateHomeSection('contact-portal')}
      />

      <Footer
        lang={lang}
        onNavigate={navigateHomeSection}
        onOpenGallery={() => openSubPage('gallery', '#gallery-news')}
        onOpenCatalog={() => openSubPage('catalog', '#catalog')}
        onOpenAbout={() => openSubPage('about', '#about')}
        onOpenRecipes={() => openSubPage('recipes', '#recipes')}
        onOpenWiki={() => openSubPage('wiki', '#wiki')}
        onOpenCareers={() => openSubPage('careers', '#careers')}
      />
    </div>
  );
}

export default App;
