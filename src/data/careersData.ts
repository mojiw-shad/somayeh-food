export type JobLocationFilter = 'all' | 'safadasht' | 'tehran';

export interface JobOpening {
  id: string;
  code: string;
  locationGroup: Exclude<JobLocationFilter, 'all'>;
  titleFa: string;
  titleEn: string;
  locationFa: string;
  locationEn: string;
  departmentFa: string;
  departmentEn: string;
  experienceFa: string;
  experienceEn: string;
  educationFa: string;
  educationEn: string;
  requirementsFa: string[];
  requirementsEn: string[];
  applyUrl: string;
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-facilities-supervisor',
    code: 'FA3E728',
    locationGroup: 'safadasht',
    titleFa: 'سرپرست تاسیسات صنعتی',
    titleEn: 'Industrial Facilities Supervisor',
    locationFa: 'صفادشت (کارخانه سمیه)',
    locationEn: 'Safadasht Manufacturing Plant',
    departmentFa: 'فنی و مهندسی کارخانه',
    departmentEn: 'Plant Engineering & Utilities',
    experienceFa: 'حداقل ۱۰ سال سابقه کار مرتبط',
    experienceEn: 'Min. 10 Years Relevant Experience',
    educationFa: 'دیپلم و بالاتر',
    educationEn: 'High School Diploma or Higher',
    requirementsFa: [
      'تسلط کامل به اصول تاسیسات صنعتی، دیگ بخار و چیلر',
      'تسلط کامل به پایپینگ صنعتی و امور تصفیه‌خانه فاضلاب',
      'توانایی عیب‌یابی دقیق و تحلیل خرابی تجهیزات خطوط تولید',
      'توانایی مطالعه نقشه‌ها و مدارک فنی تاسیسات',
      'حداقل ۱۰ سال سابقه کار مرتبط با مدرک دیپلم و بالاتر',
    ],
    requirementsEn: [
      'Full mastery of industrial utility systems, steam boilers, and chillers',
      'Strong expertise in industrial piping and wastewater treatment plant operations',
      'Proven root-cause failure analysis and preventative equipment maintenance skills',
      'Proficiency reading technical utility blueprints and engineering manuals',
      'Minimum 10 years of industrial maintenance leadership (Diploma or higher)',
    ],
    applyUrl: 'https://www.somayehco.com/fa/job/section/FA3E728/',
  },
  {
    id: 'job-warehouse-logistics',
    code: '4E93CD9',
    locationGroup: 'safadasht',
    titleFa: 'کارمند انبار و لجستیک',
    titleEn: 'Warehouse & Logistics Specialist',
    locationFa: 'صفادشت (کارخانه سمیه)',
    locationEn: 'Safadasht Manufacturing Plant',
    departmentFa: 'زنجیره تأمین و انبارش',
    departmentEn: 'Supply Chain & Logistics',
    experienceFa: 'حداقل ۳ سال سابقه کار',
    experienceEn: 'Min. 3 Years Experience',
    educationFa: 'دیپلم و بالاتر (دارای کارت پایان خدمت)',
    educationEn: 'Diploma or Higher',
    requirementsFa: [
      'آشنایی کامل با اصول انبارداری، نگهداشت و ایمنی کالا',
      'تسلط بر اصول انبارگردانی، دریافت و تحویل دقیق کالا',
      'آشنایی با فرایند توزیع و مسیریابی ناوگان حمل',
      'آشنایی با نرم‌افزار راهکاران (ماژول انبار)',
      'حداقل ۳ سال سابقه کار مرتبط و دارای کارت پایان خدمت',
    ],
    requirementsEn: [
      'Solid command of modern food warehousing, cold/dry storage & FIFO rotation',
      'Hands-on experience with cycle counting, receiving, and dispatch verification',
      'Familiarity with fleet routing and regional distribution workflows',
      'Working knowledge of Rahkaran ERP (Warehouse module)',
      'Minimum 3 years relevant warehouse experience (with military service completion)',
    ],
    applyUrl: 'https://www.somayehco.com/fa/job/section/4E93CD9/',
  },
  {
    id: 'job-tax-accountant',
    code: 'C862541',
    locationGroup: 'tehran',
    titleFa: 'کارشناس حسابداری مالیاتی',
    titleEn: 'Tax Accounting Specialist',
    locationFa: 'جنت‌آباد، تهران (دفتر مرکزی)',
    locationEn: 'Jannat Abad HQ, Tehran',
    departmentFa: 'امور مالی و حسابداری',
    departmentEn: 'Finance & Tax Compliance',
    experienceFa: 'حداقل ۵ سال سابقه کار مرتبط',
    experienceEn: 'Min. 5 Years Tax Accounting Experience',
    educationFa: 'کارشناسی حسابداری / مالی',
    educationEn: 'Bachelor’s in Accounting / Finance',
    requirementsFa: [
      'تسلط کامل به استانداردهای حسابداری و قوانین مالیاتی کشور',
      'آشنایی کامل با تهیه و تنظیم اظهارنامه‌های ارزش افزوده و فصلی',
      'تسلط پیشرفته به نرم‌افزار Microsoft Excel',
      'حداقل ۵ سال سابقه کار مرتبط در واحد مالی شرکت‌های تولیدی یا بازرگانی',
    ],
    requirementsEn: [
      'Comprehensive command of national accounting standards & corporate tax regulations',
      'Hands-on mastery preparing VAT and quarterly statutory tax filings',
      'Advanced Microsoft Excel financial modeling skills',
      'Minimum 5 years progressive tax accounting experience',
    ],
    applyUrl: 'https://www.somayehco.com/fa/job/section/C862541/',
  },
  {
    id: 'job-senior-accountant',
    code: 'AD0ED72',
    locationGroup: 'tehran',
    titleFa: 'کارشناس حسابداری و حسابرسی',
    titleEn: 'Accounting & Internal Audit Specialist',
    locationFa: 'جنت‌آباد، تهران (دفتر مرکزی)',
    locationEn: 'Jannat Abad HQ, Tehran',
    departmentFa: 'امور مالی و کنترل داخلی',
    departmentEn: 'Finance & Internal Control',
    experienceFa: 'حداقل ۵ سال سابقه کار حسابرسی',
    experienceEn: 'Min. 5 Years Audit Experience',
    educationFa: 'کارشناسی حسابداری / حسابرسی',
    educationEn: 'Bachelor’s in Accounting / Auditing',
    requirementsFa: [
      'تسلط کامل به استانداردهای حسابداری و اصول حسابرسی',
      'آشنایی با چارچوب کنترل‌های داخلی سازمانی',
      'مهارت در مستندسازی حرفه‌ای فرایندهای حسابرسی',
      'مسلط به نرم‌افزارهای Microsoft Word، Excel و سیستم راهکاران',
      'حداقل ۵ سال سابقه کار مرتبط در حوزه حسابرسی',
    ],
    requirementsEn: [
      'Deep knowledge of financial accounting standards and auditing methodologies',
      'Familiarity with corporate internal control frameworks & compliance',
      'Strong skill documenting audit trails and financial process workflows',
      'Proficiency in Microsoft Office (Word & Excel) and Rahkaran ERP',
      'Minimum 5 years hands-on auditing experience',
    ],
    applyUrl: 'https://www.somayehco.com/fa/job/section/AD0ED72/',
  },
];
