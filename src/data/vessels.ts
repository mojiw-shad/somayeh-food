export const HERO_FEATURED_IDS: string[] = [
  'kashk-glass-470',
  'lime-glass-500',
  'pomegranate-paste-350',
  'rosewater-glass-490',
];

export interface ExportMarket {
  id: string;
  en: string;
  fa: string;
  lat: number;
  lon: number;
  regionEn: string;
  regionFa: string;
}

export const EXPORT_MARKETS: ExportMarket[] = [
  { id: 'germany', en: 'Germany', fa: 'آلمان', lat: 51.16, lon: 10.45, regionEn: 'European Union Hub', regionFa: 'هاب اتحادیه اروپا' },
  { id: 'sweden', en: 'Sweden', fa: 'سوئد', lat: 60.12, lon: 18.64, regionEn: 'Nordic Retail', regionFa: 'بازار اسکاندیناوی' },
  { id: 'usa', en: 'USA', fa: 'آمریکا', lat: 38.9, lon: -95.0, regionEn: 'North America', regionFa: 'آمریکای شمالی' },
  { id: 'canada', en: 'Canada', fa: 'کانادا', lat: 45.42, lon: -75.69, regionEn: 'Toronto & Montreal', regionFa: 'تورنتو و مونترال' },
  { id: 'uae', en: 'UAE', fa: 'امارات', lat: 25.2, lon: 55.27, regionEn: 'GCC Distribution', regionFa: 'حوزه خلیج فارس' },
  { id: 'kuwait', en: 'Kuwait', fa: 'کویت', lat: 29.37, lon: 47.97, regionEn: 'Gulf Partner', regionFa: 'شریک تجاری خلیج فارس' },
  { id: 'iraq', en: 'Iraq', fa: 'عراق', lat: 33.31, lon: 44.36, regionEn: 'Regional Corridor', regionFa: 'کریدور منطقه‌ای' },
];
