import React from 'react';
import {
  Apple,
  Award,
  CheckCircle2,
  FileSpreadsheet,
  Mail,
  Phone,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { COPY, isRtl, Lang } from '../data/i18n';

interface FooterProps {
  lang: Lang;
  onNavigate: (id: string) => void;
  onOpenGallery: () => void;
  onOpenCatalog: () => void;
  onOpenAbout: () => void;
  onOpenRecipes: () => void;
  onOpenWiki: () => void;
  onOpenCareers: () => void;
}

const FOOTER_LABELS: Record<
  Lang,
  {
    trustTitle: string;
    badges: Array<{ title: string; sub: string }>;
    exploreCol: string;
    corpCol: string;
    b2bCol: string;
    b2bDesc: string;
    b2bBtn: string;
  }
> = {
  fa: {
    trustTitle: 'تضمین کیفیت و ایمنی غذایی در تمامی خطوط تولید',
    badges: [
      { title: 'پروانه و سیب سلامت', sub: 'سازمان غذا و دارو ایران' },
      { title: 'نشان استاندارد ملی', sub: 'سازمان ملی استاندارد ایران' },
      { title: 'استاندارد جهانی HACCP', sub: 'کنترل نقاط بحرانی ایمنی غذا' },
      { title: 'ISO 22000 & ISO 9001', sub: 'تحت گواهی DAS انگلستان' },
    ],
    exploreCol: 'محصولات و آشپزی',
    corpCol: 'درباره و ارتباط با سمیه',
    b2bCol: 'فروش اینترنتی و صادرات B2B',
    b2bDesc: 'تأمین عمده فروشگاه‌ها، رستوران‌ها و ارسال پالت‌های صادراتی به ۷ کشور جهان.',
    b2bBtn: 'درخواست کاتالوگ و سفارش عمده',
  },
  en: {
    trustTitle: 'Verified Food Safety & Quality Assurance Across Every Production Line',
    badges: [
      { title: 'FDA Health License', sub: 'Food & Drug Administration' },
      { title: 'ISIRI National Mark', sub: 'Official Iranian Standard' },
      { title: 'HACCP Food Safety', sub: 'Hazard Analysis Certified' },
      { title: 'ISO 22000 & ISO 9001', sub: 'Certified by DAS UK' },
    ],
    exploreCol: 'Pantry & Culinary',
    corpCol: 'Company & Media',
    b2bCol: 'Retail & B2B Export Desk',
    b2bDesc: 'Direct retail shopping plus container & pallet export supply across 7 global markets.',
    b2bBtn: 'Wholesale & Export Inquiry',
  },
  ar: {
    trustTitle: 'ضمان الجودة وسلامة الغذاء في جميع خطوط الإنتاج',
    badges: [
      { title: 'ترخيص الصحة والغذاء', sub: 'هيئة الغذاء والدواء' },
      { title: 'علامة المواصفات الوطنية', sub: 'المعيار القياسي المعتمد' },
      { title: 'شهادة سلامة الغذاء HACCP', sub: 'رقابة الجودة الغذائية' },
      { title: 'ISO 22000 & ISO 9001', sub: 'معتمد من DAS البريطانية' },
    ],
    exploreCol: 'المنتجات والمطبخ',
    corpCol: 'الشركة والتواصل',
    b2bCol: 'التسوق والتصدير التجاري',
    b2bDesc: 'توريد الجملة للمتاجر والمطاعم وشحنات التصدير المعتمدة إلى 7 دول.',
    b2bBtn: 'طلب كتالوج الجملة والتصدير',
  },
  ru: {
    trustTitle: 'Подтверждённая пищевая безопасность и контроль качества',
    badges: [
      { title: 'Лицензия Минздрава', sub: 'Контроль чистоты состава' },
      { title: 'Национальный стандарт', sub: 'Сертифицированный продукт' },
      { title: 'Система безопасности HACCP', sub: 'Пищевой стандарт качества' },
      { title: 'ISO 22000 & ISO 9001', sub: 'Сертификация DAS UK' },
    ],
    exploreCol: 'Продукция и рецепты',
    corpCol: 'О компании',
    b2bCol: 'Розница и экспорт B2B',
    b2bDesc: 'Оптовые поставки для торговых сетей, HoReCa и международный экспорт.',
    b2bBtn: 'Запрос оптового каталога',
  },
  de: {
    trustTitle: 'Zertifizierte Lebensmittelsicherheit & Qualitätskontrolle',
    badges: [
      { title: 'Lebensmittel-Zulassung', sub: 'Geprüfte Reinheit & Frische' },
      { title: 'Nationales Gütesiegel', sub: 'Kontrollierte Herstellung' },
      { title: 'HACCP Lebensmittelsicherheit', sub: 'Lückenlose Hygienekontrolle' },
      { title: 'ISO 22000 & ISO 9001', sub: 'Zertifiziert durch DAS UK' },
    ],
    exploreCol: 'Sortiment & Küche',
    corpCol: 'Unternehmen',
    b2bCol: 'Handel & B2B-Export',
    b2bDesc: 'Großhandel für Einzelhandel, Gastronomie und Export in 7 Länder.',
    b2bBtn: 'B2B-Katalog & Exportanfrage',
  },
};

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigate,
  onOpenGallery,
  onOpenCatalog,
  onOpenAbout,
  onOpenRecipes,
  onOpenWiki,
  onOpenCareers,
}) => {
  const t = COPY[lang];
  const f = FOOTER_LABELS[lang];
  const badgeIcons = [Apple, CheckCircle2, ShieldCheck, Award];

  return (
    <footer className="border-t border-[#B49559]/35 bg-white text-[#1E1914]">
      {/* Top Food Safety & Trust Badges Strip */}
      <div className="border-b border-[#B49559]/20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
          <div className="mb-4 text-center text-xs font-bold tracking-wide text-[#7A6038]">
            {f.trustTitle}
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {f.badges.map((badge, idx) => {
              const Icon = badgeIcons[idx] ?? ShieldCheck;
              return (
                <div
                  key={badge.title}
                  className="flex items-center gap-3 rounded-[22px] border border-[#B49559]/25 bg-white p-3.5 shadow-2xs"
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                      idx === 0
                        ? 'bg-[#EEF6E8] text-[#477A22]'
                        : idx === 3
                          ? 'bg-[#FDF2F2] text-[#E02020]'
                          : 'bg-[#F4EFE7] text-[#7A6038]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold text-[#1E1914]">
                      {badge.title}
                    </div>
                    <div className="truncate text-[11px] text-[#5C5042]">{badge.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main 4-Column Corporate FMCG Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Emblem & Heritage Story */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={isRtl(lang) ? './assets/somayeh/logo_fa.webp' : './assets/somayeh/logo_en.webp'}
                alt={t.brandFull}
                className="h-10 w-auto object-contain"
              />
              <span className="h-2 w-2 rounded-full bg-[#E02020]" />
              <span className="text-sm font-extrabold text-[#1E1914]">{t.brandFull}</span>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#5C5042]">
              {t.footer.note}
            </p>

            <div className="mt-5 space-y-1.5 text-xs text-[#5C5042]">
              <a
                href="tel:+982144443617"
                className="flex items-center gap-2 font-semibold text-[#1E1914] transition hover:text-[#E02020]"
              >
                <Phone className="h-3.5 w-3.5 text-[#E02020]" />
                <span dir="ltr" className="font-mono [unicode-bidi:isolate]">
                  +98 21 4444 3617
                </span>
              </a>
              <a
                href="mailto:info@somayehco.com"
                className="flex items-center gap-2 font-medium transition hover:text-[#E02020]"
              >
                <Mail className="h-3.5 w-3.5 text-[#887050]" />
                <span dir="ltr" className="[unicode-bidi:isolate]">
                  info@somayehco.com
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Pantry & Culinary Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#887050]">
              {f.exploreCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-[#1E1914]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hero-stage')}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.products}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenRecipes}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.recipes}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWiki}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.wiki}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Links (Consistent Styling + Contact Included) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#887050]">
              {f.corpCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-[#1E1914]">
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGallery}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.gallery}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCareers}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.careers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-portal')}
                  className="transition hover:text-[#E02020] cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: B2B Export Desk & Official Online Store */}
          <div className="lg:col-span-4">
            <div className="rounded-[26px] border border-[#B49559]/28 bg-[#FAF7F2] p-5">
              <h3 className="text-xs font-extrabold text-[#1E1914]">{f.b2bCol}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5042]">{f.b2bDesc}</p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href="https://www.digikala.com/brand/somayeh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E02020] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#B81818]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>{t.nav.shop}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact-portal')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/30 bg-white px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:border-[#887050] hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#887050]" />
                  <span>{f.b2bBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#887050]/14 pt-6 text-center sm:flex-row sm:text-start">
          <p className="text-xs font-medium text-[#5C5042]">{t.footer.copy}</p>
          <span dir="ltr" className="text-[11px] font-semibold tracking-wider text-[#887050]">
            EST. 1980 • SAFADASHT INDUSTRIAL ESTATE • ISO 22000 & HACCP
          </span>
        </div>
      </div>
    </footer>
  );
};
