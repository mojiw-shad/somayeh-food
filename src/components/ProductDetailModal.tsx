import React, { useEffect, useMemo, useState } from 'react';
import { Layers, ShoppingBag, Utensils, X, ZoomIn } from 'lucide-react';
import { COPY, Lang } from '../data/i18n';
import { getConciseVariantLabel, getProductText } from '../data/locales';
import { PRODUCTS, ProductItem, formatWeight } from '../data/products';
import { getCulinarySceneForProduct } from './CulinaryProductShowcase';

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Lang;
  onSelectProduct: (product: ProductItem) => void;
  onClose: () => void;
  onNavigateContact: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onSelectProduct,
  onClose,
  onNavigateContact,
}) => {
  const t = COPY[lang];
  const [zoomed, setZoomed] = useState(false);

  const siblings = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category);
  }, [product]);

  useEffect(() => {
    setZoomed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;
  const prodText = getProductText(product, lang);
  const culinaryScene = getCulinarySceneForProduct(product);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="somayeh-product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/65 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[36px] border border-[#B49559]/30 bg-white p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 end-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
          aria-label={t.modal.close}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          {/* Instant High-Res Studio Packshot + Real Plated Dish Split Stage (0ms load, zero WebGL) */}
          <div className="flex flex-col gap-3 md:col-span-6">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="group relative flex h-[280px] sm:h-[330px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-[#B49559]/24 bg-gradient-to-b from-white via-[#FDFBF7] to-[#F4EFE7] dark:border-[#B49559]/32 dark:from-[#292119] dark:via-[#211A14] dark:to-[#17120E] p-8 cursor-zoom-in"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed((z) => !z);
                }}
                className="absolute top-3.5 end-3.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#887050]/20 bg-white/90 text-[#1E1914] shadow-2xs transition hover:bg-white cursor-pointer"
                aria-label="Zoom"
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#E02020]" />
              </button>

              <div className="pointer-events-none absolute bottom-6 left-1/2 h-5 w-32 -translate-x-1/2 rounded-full bg-[#1E1914]/20 blur-md" />
              <img
                src={product.image}
                alt={prodText.name}
                decoding="async"
                className={`h-full max-h-[84%] w-auto object-contain drop-shadow-[0_18px_28px_rgba(30,25,20,0.2)] transition-transform duration-300 ${
                  zoomed ? 'scale-125' : 'group-hover:scale-105'
                }`}
              />
            </div>

            {/* Real Food Dish Pairing Card */}
            <div className="flex items-center gap-3 rounded-[22px] border border-[#B49559]/24 bg-[#FAF7F2] p-2.5">
              <img
                src={culinaryScene.image}
                alt={culinaryScene.caption[lang]}
                loading="lazy"
                decoding="async"
                className="h-14 w-20 shrink-0 rounded-[14px] object-cover"
              />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#E02020]">
                  <Utensils className="h-3 w-3" />
                  <span>{t.modal.pairingTitle}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium leading-snug text-[#1E1914]">
                  {culinaryScene.caption[lang]}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3.5 py-1 text-xs font-bold text-[#5F4D35]">
              <Layers className="h-3.5 w-3.5 text-[#E02020]" />
              {formatWeight(product.weight, lang)} • {prodText.packaging}
            </span>

            <h3
              id="somayeh-product-modal-title"
              className="mt-3 text-2xl font-extrabold text-[#1E1914] sm:text-3xl"
            >
              {prodText.name}
            </h3>

            <div className="mt-4">
              <div className="text-xs font-bold text-[#887050]">{t.modal.notesTitle}</div>
              <p className="mt-1 text-sm leading-relaxed text-[#5C5042]">{prodText.notes}</p>
            </div>

            <div className="mt-4 rounded-[22px] border border-[#887050]/16 bg-[#FAF7F2] p-3.5">
              <div className="text-xs font-bold text-[#E02020]">{t.modal.pairingTitle}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
                {prodText.pairing}
              </p>
            </div>

            {/* Distinct Sibling Variant Switcher */}
            {siblings.length > 1 && (
              <div className="mt-5">
                <div className="mb-2.5 text-xs font-bold text-[#887050]">
                  {t.modal.variantsTitle}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {siblings.map((sib) => {
                    const active = sib.id === product.id;
                    const conciseLabel = getConciseVariantLabel(sib, lang);
                    return (
                      <button
                        key={sib.id}
                        type="button"
                        onClick={() => onSelectProduct(sib)}
                        className={`flex items-center gap-2 rounded-[18px] border px-2.5 py-2 text-start transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#E02020] bg-[#FDF2F2] text-[#E02020] ring-1 ring-[#E02020]/25'
                            : 'border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] hover:border-[#B49559]/50 hover:bg-white'
                        }`}
                      >
                        <img
                          src={sib.image}
                          alt={conciseLabel}
                          loading="lazy"
                          decoding="async"
                          className="h-8 w-8 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-bold text-[#1E1914]">
                            {conciseLabel}
                          </div>
                          <div
                            className={`text-[10px] font-semibold ${
                              active ? 'text-[#E02020]' : 'text-[#887050]'
                            }`}
                          >
                            {formatWeight(sib.weight, lang)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://www.digikala.com/brand/somayeh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-6 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#B81818]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{t.nav.shop}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateContact();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#887050]/28 bg-white px-5 py-3 text-xs font-semibold text-[#1E1914] transition hover:bg-[#F4EFE7] cursor-pointer"
              >
                <span>{t.gallery.b2bOrder}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
