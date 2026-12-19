import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  Send,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { COPY, formatCount, isRtl, Lang } from '../data/i18n';
import { localizeJobOpening, PAGES_I18N } from '../data/locales';
import { JOB_OPENINGS, JobLocationFilter, JobOpening } from '../data/careersData';

const CAREERS_PILLARS: Record<Lang, Array<{ title: string; desc: string }>> = {
  fa: [
    {
      title: 'نظام شایستگی و آموزش مستمر',
      desc: 'جذب، توانمندسازی و نگهداشت همکاران متخصص بر پایه تعامل، کار تیمی و ارتقای مداوم.',
    },
    {
      title: 'ایمنی، بهداشت و انضباط حرفه‌ای',
      desc: 'محیط کاری استاندارد منطبق بر سیستم‌های ISO 9001، ISO 22000 و طرح‌های محیط‌زیستی کارخانه.',
    },
    {
      title: 'دو مرکز فعال در تهران و صفادشت',
      desc: 'فرصت همکاری در ستاد مرکزی جنت‌آباد تهران و کارخانه ۱۰٬۰۰۰ مترمربعی صفادشت.',
    },
  ],
  en: [
    {
      title: 'Meritocracy & Continuous Learning',
      desc: 'Structured career development fostering teamwork, ownership, and technical growth.',
    },
    {
      title: 'Safety & ISO Work Standards',
      desc: 'Clean, structured workspaces adhering strictly to ISO quality & sustainability systems.',
    },
    {
      title: 'Tehran HQ & Safadasht Plant',
      desc: 'Opportunities spanning our Central Jannat Abad HQ and 10,000 m² production plant.',
    },
  ],
  ar: [
    {
      title: 'نظام الكفاءة والتطوير المستمر',
      desc: 'تمكين الكفاءات المتخصصة ضمن بيئة قائمة على العمل الجماعي والارتقاء المهني.',
    },
    {
      title: 'معايير السلامة والجودة ISO',
      desc: 'بيئة عمل حديثة متوافقة مع أنظمة ISO 9001 وISO 22000 والاستدامة البيئية.',
    },
    {
      title: 'فرص في طهران ومصنع صفادشت',
      desc: 'مسارات وظيفية متنوعة في المقر الرئيسي والمجمع الصناعي بمساحة 10,000 م².',
    },
  ],
  ru: [
    {
      title: 'Профессиональный рост и обучение',
      desc: 'Поддержка квалифицированных специалистов, командная работа и развитие компетенций.',
    },
    {
      title: 'Безопасность и стандарты ISO',
      desc: 'Современное производство с соблюдением ISO 9001, ISO 22000 и экостандартов.',
    },
    {
      title: 'Офис в Тегеране и завод Сафадашт',
      desc: 'Вакансии в центральном офисе и на производственной площадке 10 000 м².',
    },
  ],
  de: [
    {
      title: 'Leistungskultur & Weiterbildung',
      desc: 'Gezielte Förderung von Fachkräften durch Teamarbeit und kontinuierliche Qualifizierung.',
    },
    {
      title: 'Arbeitssicherheit & ISO-Standards',
      desc: 'Strukturierte Arbeitsprozesse nach ISO 9001, ISO 22000 und Umweltstandards.',
    },
    {
      title: 'Zentrale Teheran & Werk Safadasht',
      desc: 'Aufgaben in der Hauptverwaltung und am 10.000 m² großen Produktionsstandort.',
    },
  ],
};

interface CareersPageProps {
  lang: Lang;
  onBackHome: () => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ lang, onBackHome }) => {
  const t = COPY[lang];
  const ui = PAGES_I18N[lang];
  const [locationFilter, setLocationFilter] = useState<JobLocationFilter>('all');
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [education, setEducation] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const counts = useMemo(
    () => ({
      all: JOB_OPENINGS.length,
      safadasht: JOB_OPENINGS.filter((j) => j.locationGroup === 'safadasht').length,
      tehran: JOB_OPENINGS.filter((j) => j.locationGroup === 'tehran').length,
    }),
    []
  );

  const visibleJobs = useMemo(() => {
    if (locationFilter === 'all') return JOB_OPENINGS;
    return JOB_OPENINGS.filter((j) => j.locationGroup === locationFilter);
  }, [locationFilter]);

  const openResumeForm = (job: JobOpening | null) => {
    setSelectedJob(job);
    setSubmitted(false);
    setFormError('');
    setApplyModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim()) {
      setFormError(ui.careersFormErr);
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const BackIcon = isRtl(lang) ? ArrowRight : ArrowLeft;
  const pillars = CAREERS_PILLARS[lang];
  const selectedJobLoc = selectedJob ? localizeJobOpening(selectedJob, lang) : null;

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
            <span>{ui.careersTopBadge}</span>
          </span>
        </div>

        {/* Hero Heading */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1E1914] sm:text-5xl lg:leading-[1.16]">
              {ui.careersTitlePre}{' '}
              <span className="somayeh-text-gradient">{ui.careersTitleGrad}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C5042] sm:text-lg">
              {ui.careersDesc}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openResumeForm(null)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E02020] px-6 py-3.5 text-xs font-semibold text-white shadow-[0_14px_28px_-12px_rgba(224,32,32,0.55)] transition hover:bg-[#B81818] sm:text-sm cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>{ui.careersSubmitGeneralBtn}</span>
          </button>
        </div>

        {/* 3 Workplace Value Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="apple-card p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF2F2] text-[#E02020]">
              <Users className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-base font-extrabold text-[#1E1914]">
              {pillars[0].title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
              {pillars[0].desc}
            </p>
          </div>

          <div className="apple-card p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE7] text-[#B49559]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-base font-extrabold text-[#1E1914]">
              {pillars[1].title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C5042] sm:text-sm">
              {pillars[1].desc}
            </p>
          </div>

          <div className="rounded-[32px] border border-[#B49559]/40 bg-[#1E1914] p-6 text-white shadow-lg">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E02020] text-white">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-base font-extrabold text-white">
              {pillars[2].title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E9E1D3]/85 sm:text-sm">
              {pillars[2].desc}
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLocationFilter('all')}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                locationFilter === 'all'
                  ? 'bg-[#E02020] text-white shadow-sm'
                  : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
              }`}
            >
              {`${ui.careersFilterAll} (${formatCount(counts.all, lang)})`}
            </button>
            <button
              type="button"
              onClick={() => setLocationFilter('safadasht')}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                locationFilter === 'safadasht'
                  ? 'bg-[#1E1914] text-white shadow-sm'
                  : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
              }`}
            >
              {`${ui.careersFilterSafadasht} (${formatCount(counts.safadasht, lang)})`}
            </button>
            <button
              type="button"
              onClick={() => setLocationFilter('tehran')}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                locationFilter === 'tehran'
                  ? 'bg-[#1E1914] text-white shadow-sm'
                  : 'border border-[#887050]/20 bg-white text-[#1E1914] hover:bg-[#F4EFE7]'
              }`}
            >
              {`${ui.careersFilterTehran} (${formatCount(counts.tehran, lang)})`}
            </button>
          </div>

          <a
            href="https://www.somayehco.com/fa/job/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6D3B] hover:text-[#E02020]"
          >
            <span>{ui.careersOfficialPortal}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Job Cards Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {visibleJobs.map((job) => {
            const jLoc = localizeJobOpening(job, lang);
            return (
              <article
                key={job.id}
                className="apple-card flex flex-col justify-between p-6 transition hover:border-[#B49559]/55 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#E02020]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {jLoc.department}
                    </span>
                    <span className="rounded-full border border-[#B49559]/35 bg-[#FAF7F2] px-3 py-1 font-mono text-[11px] font-bold text-[#5F4D35]">
                      {`ID: ${job.code}`}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#1E1914] sm:text-2xl">
                    {jLoc.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-[#5C5042]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3 py-1">
                      <MapPin className="h-3.5 w-3.5 text-[#B49559]" />
                      {jLoc.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3 py-1">
                      <Clock className="h-3.5 w-3.5 text-[#E02020]" />
                      {jLoc.experience}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE7] px-3 py-1">
                      <GraduationCap className="h-3.5 w-3.5 text-[#5F4D35]" />
                      {jLoc.education}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#887050]/12 pt-4">
                    {jLoc.requirements.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5C5042] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B49559]" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#887050]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => openResumeForm(job)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B81818] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{ui.careersApplyBtn}</span>
                  </button>

                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#887050]/24 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1E1914] transition hover:border-[#B49559] hover:bg-white"
                  >
                    <span>{ui.careersPortalBtn}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom General Resume CTA Card */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[32px] border border-[#B49559]/40 bg-[#F4EFE7] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="text-xs font-bold text-[#E02020]">{ui.careersPoolEyebrow}</div>
            <h3 className="mt-1 text-xl font-extrabold text-[#1E1914]">{ui.careersPoolTitle}</h3>
            <p className="mt-1 text-sm text-[#5C5042]">{ui.careersPoolDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => openResumeForm(null)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E1914] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#E02020] cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{ui.careersPoolBtn}</span>
          </button>
        </div>
      </div>

      {/* Interactive Electronic Resume Form Modal */}
      {applyModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1914]/60 p-4 backdrop-blur-md"
          onClick={() => setApplyModalOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[36px] border border-[#B49559]/35 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3 py-1 text-[11px] font-bold text-[#E02020]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {ui.careersFormBadge}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#1E1914]">
                  {selectedJobLoc
                    ? `${ui.careersFormApplyTitle} ${selectedJobLoc.title}`
                    : ui.careersFormGeneralTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setApplyModalOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#887050]/20 bg-[#FAF7F2] text-[#1E1914] transition hover:bg-[#E02020] hover:text-white cursor-pointer"
                aria-label={t.modal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="rounded-[26px] border border-[#B49559]/35 bg-[#FAF7F2] p-6 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E02020] text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="mt-4 text-lg font-extrabold text-[#1E1914]">
                  {ui.careersFormSuccessTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5042]">
                  {ui.careersFormSuccessDesc}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={selectedJob?.applyUrl ?? 'https://www.somayehco.com/fa/job/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B81818]"
                  >
                    <span>{ui.careersFormContinueBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="rounded-full border border-[#887050]/24 bg-white px-5 py-2.5 text-xs font-semibold text-[#1E1914] cursor-pointer"
                  >
                    {t.modal.close}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormFullName}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormMobile}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="09120000000"
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormEmail}
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormPosition}
                    </label>
                    <select
                      value={selectedJob?.id ?? 'general'}
                      onChange={(e) => {
                        const found = JOB_OPENINGS.find((j) => j.id === e.target.value) ?? null;
                        setSelectedJob(found);
                      }}
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    >
                      <option value="general">{ui.careersFormGeneralOption}</option>
                      {JOB_OPENINGS.map((j) => {
                        const optLoc = localizeJobOpening(j, lang);
                        return (
                          <option key={j.id} value={j.id}>
                            {`${optLoc.title} (${optLoc.location})`}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormEducation}
                    </label>
                    <input
                      type="text"
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                      {ui.careersFormExperience}
                    </label>
                    <input
                      type="text"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#1E1914]">
                    {ui.careersFormSummary}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-2xl border border-[#887050]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1E1914] focus:border-[#E02020] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-[#E02020]">{formError}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#887050]/14 pt-4">
                  <a
                    href={selectedJob?.applyUrl ?? 'https://www.somayehco.com/fa/job/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6D3B] hover:text-[#E02020]"
                  >
                    <span>{ui.careersPortalBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E02020] px-7 py-3 text-xs font-semibold text-white transition hover:bg-[#B81818] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{ui.careersFormSubmitBtn}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
