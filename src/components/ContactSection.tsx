import React from 'react';
import { Building2, Factory, Headset, Mail, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { COPY, Lang } from '../data/i18n';
import { PAGES_I18N } from '../data/locales';

const SALES_SUB_NOTE: Record<Lang, string> = {
  fa: 'ارتباط مستقیم با واحد فروش عمده و نمایندگی‌های استان‌ها',
  en: 'Direct wholesale orders & provincial distributor coordination',
  ar: 'التنسيق المباشر لطلبات الجملة والوكلاء المعتمدين',
  ru: 'Прямые оптовые заказы и работа с региональными дистрибьюторами',
  de: 'Direkte Großhandelsbestellungen und regionale Vertriebskoordination',
};

interface ContactSectionProps {
  lang: Lang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];

  return (
    <section
      id="contact-portal"
      className="relative bg-[#F4EFE7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#887050]/24 bg-white px-4 py-1.5 text-xs font-semibold text-[#5F4D35]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E02020]" />
            {t.contact.eyebrow}
          </span>
          <h2 className="editorial-heading mt-4 text-3xl font-extrabold text-[#1E1914] sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5042] sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Tehran HQ */}
          <div className="apple-card flex flex-col justify-between p-6">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#E02020]">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#1E1914]">{t.contact.hqTitle}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5042]">{t.contact.hqAddr}</p>
            </div>
            <div className="mt-5 space-y-2 border-t border-[#887050]/14 pt-4 text-xs">
              <a
                href="tel:+982144443617"
                className="flex items-center gap-2 font-semibold text-[#1E1914] transition hover:text-[#E02020]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#887050]" />
                <span dir="ltr" className="font-mono tracking-tight [unicode-bidi:isolate]">
                  +98 21 4444 3617
                </span>
              </a>
              <a
                href="mailto:info@somayehco.com"
                className="flex items-center gap-2 font-medium text-[#5C5042] transition hover:text-[#E02020]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#887050]" />
                <span dir="ltr" className="[unicode-bidi:isolate]">
                  info@somayehco.com
                </span>
              </a>
            </div>
          </div>

          {/* Safadasht Factory */}
          <div className="apple-card flex flex-col justify-between p-6">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4EFE7] text-[#5F4D35]">
                <Factory className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#1E1914]">
                {t.contact.factoryTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5042]">{t.contact.factoryAddr}</p>
            </div>
            <div className="mt-5 space-y-2 border-t border-[#887050]/14 pt-4 text-xs">
              <a
                href="tel:+982165432860"
                className="flex items-center gap-2 font-semibold text-[#1E1914] transition hover:text-[#E02020]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#887050]" />
                <span dir="ltr" className="font-mono tracking-tight [unicode-bidi:isolate]">
                  +98 21 6543 2860–2
                </span>
              </a>
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#887050]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B49559]" />
                <span>{ui.contactPostal}</span>
              </div>
            </div>
          </div>

          {/* Sales & Representatives — Strict BiDi Isolation so RTL labels & LTR phones never scramble */}
          <div className="apple-card flex flex-col justify-between p-6">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#E02020]">
                <Phone className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#1E1914]">
                {t.contact.salesTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5042]">
                {SALES_SUB_NOTE[lang]}
              </p>
            </div>
            <div className="mt-5 space-y-2.5 border-t border-[#887050]/14 pt-4 text-xs">
              <a
                href="tel:+982146046844"
                className="flex flex-wrap items-center justify-between gap-1.5 font-semibold text-[#1E1914] transition hover:text-[#E02020]"
              >
                <span className="rounded-md bg-[#F4EFE7] px-2 py-0.5 text-[11px] font-bold text-[#5F4D35]">
                  {ui.contactSalesPrefix}
                </span>
                <span dir="ltr" className="font-mono text-[11.5px] tracking-tight [unicode-bidi:isolate]">
                  +98 21 4604 6844 / 6870
                </span>
              </a>
              <a
                href="tel:+982146047241"
                className="flex flex-wrap items-center justify-between gap-1.5 font-semibold text-[#5C5042] transition hover:text-[#E02020]"
              >
                <span className="rounded-md bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-bold text-[#887050]">
                  {ui.contactRepsPrefix}
                </span>
                <span dir="ltr" className="font-mono text-[11.5px] tracking-tight [unicode-bidi:isolate]">
                  +98 21 4604 7241
                </span>
              </a>
            </div>
          </div>

          {/* Customer Care & Retail */}
          <div className="flex flex-col justify-between rounded-[32px] border border-[#E02020]/22 bg-[#FDF2F2] p-6 shadow-xs">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E02020] text-white">
                <Headset className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#1E1914]">
                {t.contact.supportTitle}
              </h3>
              <div className="mt-2.5 space-y-1.5 text-xs">
                <a
                  href="mailto:customer@somayehco.com"
                  className="flex items-center gap-2 font-semibold text-[#5F4D35] transition hover:text-[#E02020]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#E02020]" />
                  <span dir="ltr" className="[unicode-bidi:isolate]">
                    customer@somayehco.com
                  </span>
                </a>
                <a
                  href="tel:+982144443617"
                  className="flex items-center gap-2 font-bold text-[#1E1914] transition hover:text-[#E02020]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#E02020]" />
                  <span dir="ltr" className="font-mono tracking-tight [unicode-bidi:isolate]">
                    +98 21 4444 3617 (260)
                  </span>
                </a>
              </div>
            </div>

            <a
              href="https://www.digikala.com/brand/somayeh/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#E02020] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#B81818]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{t.nav.shop}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
