import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, Compass, GraduationCap, Users, Wrench } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  ORGANIZATIONS,
  PROCESS_STEPS,
  SKILL_CATEGORIES,
  type Locale,
} from '../data/portfolio';
import { RollingOdometer } from '../components/motion/RollingOdometer';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CredentialsCarouselProps {
  locale: Locale;
}

type CarouselTab = 'journey' | 'skills' | 'process';

interface SlideCard {
  id: string;
  tag: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  body: string;
  kind: 'education' | 'cert' | 'org' | 'skill' | 'process';
  accentPattern: 'grid' | 'arch' | 'lines' | 'rings';
}

const DOME_BUBBLES = [
  { label: 'Next.js', tone: 'gold' },
  { label: 'React', tone: 'dark' },
  { label: 'TypeScript', tone: 'bone' },
  { label: 'FastAPI', tone: 'dark' },
  { label: 'Python', tone: 'gold' },
  { label: 'Hybrid RAG', tone: 'bone' },
  { label: 'LangChain', tone: 'dark' },
  { label: 'ChromaDB', tone: 'gold' },
  { label: 'FAISS', tone: 'dark' },
  { label: 'Pandas', tone: 'bone' },
  { label: 'PostgreSQL', tone: 'dark' },
  { label: 'Supabase', tone: 'gold' },
  { label: 'Laravel 13', tone: 'bone' },
  { label: 'Kotlin', tone: 'dark' },
  { label: 'Compose', tone: 'gold' },
  { label: 'Tailwind', tone: 'bone' },
  { label: 'Figma', tone: 'dark' },
  { label: 'Docker', tone: 'dark' },
] as const;

function SlideBackdrop({ pattern }: { pattern: SlideCard['accentPattern'] }) {
  switch (pattern) {
    case 'arch':
      return (
        <svg viewBox="0 0 280 340" className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <path d="M40 340 V120 C40 60 240 60 240 120 V340" fill="none" stroke="#D4AF6E" strokeOpacity="0.24" />
          <path d="M70 340 V135 C70 90 210 90 210 135 V340" fill="none" stroke="#F5F0E6" strokeOpacity="0.1" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 280 340" className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <circle cx="220" cy="70" r="88" fill="none" stroke="#D4AF6E" strokeOpacity="0.22" />
          <circle cx="220" cy="70" r="54" fill="none" stroke="#F5F0E6" strokeOpacity="0.1" />
        </svg>
      );
    case 'lines':
      return (
        <svg viewBox="0 0 280 340" className="absolute inset-0 h-full w-full opacity-35" aria-hidden="true">
          {[56, 112, 168, 224].map((y) => (
            <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#F5F0E6" strokeOpacity="0.08" />
          ))}
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 280 340" className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
          {[70, 140, 210].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="340" stroke="#D4AF6E" strokeOpacity="0.1" />
          ))}
          {[85, 170, 255].map((y) => (
            <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#F5F0E6" strokeOpacity="0.06" />
          ))}
        </svg>
      );
  }
}

function SlideIcon({ kind }: { kind: SlideCard['kind'] }) {
  const cls = 'h-4 w-4 text-[#D4AF6E]';
  switch (kind) {
    case 'education':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'cert':
      return <Award className={cls} aria-hidden="true" />;
    case 'org':
      return <Users className={cls} aria-hidden="true" />;
    case 'skill':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'process':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function CredentialsCarousel({ locale }: CredentialsCarouselProps) {
  const [activeTab, setActiveTab] = useState<CarouselTab>('journey');
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  const tabs: { id: CarouselTab; label: string }[] = [
    { id: 'journey', label: id ? 'Pengalaman' : 'Experience' },
    { id: 'skills', label: id ? 'Matriks Skill' : 'Skill Matrix' },
    { id: 'process', label: id ? 'Cara Kerja 01–05' : 'Process 01–05' },
  ];

  const totalCertItems = CERTIFICATIONS.reduce((acc, c) => acc + c.items.length, 0);

  const cards = useMemo<SlideCard[]>(() => {
    if (activeTab === 'journey') {
      const edu: SlideCard[] = EDUCATION_HISTORY.map((item, i) => ({
        id: `edu-${i}`,
        tag: id ? 'Pendidikan' : 'Education',
        indexLabel: String(i + 1).padStart(2, '0'),
        title: item.institution,
        subtitle: `${item.program[locale]} · ${item.period[locale]}`,
        body: item.focus ? item.focus[locale] : item.program[locale],
        kind: 'education',
        accentPattern: i === 0 ? 'arch' : 'lines',
      }));
      const orgs: SlideCard[] = ORGANIZATIONS.map((item, i) => ({
        id: `org-${i}`,
        tag: id ? 'Pengalaman' : 'Experience',
        indexLabel: String(edu.length + i + 1).padStart(2, '0'),
        title: item.organization,
        subtitle: `${item.role[locale]} · ${item.period}`,
        body: item.summary[locale],
        kind: 'org',
        accentPattern: i % 2 === 0 ? 'grid' : 'rings',
      }));
      return [...edu, ...orgs];
    }

    if (activeTab === 'skills') {
      return SKILL_CATEGORIES.map((group, i) => ({
        id: `skill-${i}`,
        tag: id ? 'Kompetensi' : 'Capability',
        indexLabel: String(i + 1).padStart(2, '0'),
        title: group.title[locale],
        subtitle: `${group.skills.length} ${id ? 'Teknologi' : 'Technologies'}`,
        body: group.skills.join('  ·  '),
        kind: 'skill',
        accentPattern: i % 2 === 0 ? 'grid' : 'lines',
      }));
    }

    return PROCESS_STEPS.map((step, i) => ({
      id: `proc-${step.number}`,
      tag: id ? 'Tahap Kerja' : 'Workflow',
      indexLabel: step.number,
      title: step.title[locale],
      subtitle: `${id ? 'Langkah' : 'Step'} ${step.number} / 05`,
      body: step.description[locale],
      kind: 'process',
      accentPattern: i % 2 === 0 ? 'arch' : 'rings',
    }));
  }, [activeTab, locale, id]);

  const handleTabChange = (next: CarouselTab) => {
    setActiveTab(next);
    setActiveSlide(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const nextIdx = Math.max(0, Math.min(cards.length - 1, activeSlide + direction));
    setActiveSlide(nextIdx);
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    el.scrollTo({ left: nextIdx * cardWidth, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    const approx = Math.round(el.scrollLeft / Math.max(cardWidth, 1));
    setActiveSlide(Math.max(0, Math.min(cards.length - 1, approx)));
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative overflow-hidden border-t border-[rgba(245,240,230,0.1)] bg-[#110E0B] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Part 1: Asymmetric Experience / Process Carousel */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6E]">
              {id ? 'Disinkronkan dengan LinkedIn' : 'Synced with LinkedIn'}
            </p>

            <h2
              id="credentials-heading"
              className="mt-2 text-[clamp(2.1rem,3.8vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F0E6]"
            >
              {id ? 'Kredensial & Proses' : 'Credentials & Process'}
            </h2>

            <p className="mt-4 max-w-[38ch] text-pretty text-[14px] leading-[1.68] text-[#B6ADA0]">
              {id
                ? 'Pengalaman organisasi dan pengembangan web (Sulbiee Hijab, PMII Sainskaba, ISPPA, WA Tarbiatul Adab), sertifikasi LinkedIn, serta alur kerja rekayasa.'
                : 'Experience across organizations and web builds (Sulbiee Hijab, PMII Sainskaba, ISPPA, WA Tarbiatul Adab), LinkedIn certifications, and engineering workflow.'}
            </p>

            <div
              role="tablist"
              aria-label={id ? 'Kategori kredensial' : 'Credential categories'}
              className="mt-6 flex flex-wrap gap-2"
            >
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative min-h-[42px] px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'text-[#0B0907]'
                        : 'border border-[rgba(245,240,230,0.16)] text-[#B6ADA0] hover:border-[rgba(245,240,230,0.4)] hover:text-[#F5F0E6]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="credentials-tab-pill"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#D4AF6E]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={activeSlide <= 0}
                aria-label={id ? 'Kartu sebelumnya' : 'Previous card'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,240,230,0.22)] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#D4AF6E] disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={activeSlide >= cards.length - 1}
                aria-label={id ? 'Kartu berikutnya' : 'Next card'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,240,230,0.22)] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#D4AF6E] disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="tabular-nums ml-2 text-[11px] font-semibold tracking-[0.18em] text-[#B6ADA0]">
                {String(activeSlide + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              role="region"
              aria-label={id ? 'Daftar kartu kredensial' : 'Credential cards slider'}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            >
              {cards.map((card) => (
                <article
                  key={card.id}
                  className="poster-sheen relative flex min-h-[340px] w-[270px] shrink-0 snap-start flex-col justify-between overflow-hidden border border-[rgba(245,240,230,0.14)] bg-[#181410] p-6 transition-colors duration-200 hover:border-[#D4AF6E]/55 sm:w-[292px]"
                >
                  <SlideBackdrop pattern={card.accentPattern} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#110E0B]/35 to-transparent"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF6E]">
                      <SlideIcon kind={card.kind} />
                      <span>{card.tag}</span>
                    </span>
                    <span className="tabular-nums text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#F5F0E6]/22">
                      {card.indexLabel}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto pt-14">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#E5C890]">
                      {card.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-[1.3rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#F5F0E6]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-pretty text-[12.5px] leading-[1.6] text-[#B6ADA0]">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Reel-Inspired Rolling Odometer + Numbered LinkedIn Certification List */}
        <div className="mt-16 grid grid-cols-1 items-start gap-10 border-t border-[rgba(245,240,230,0.12)] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6E]">
              {id ? 'Angka & Sertifikasi' : 'The Numbers & The Paper'}
            </p>
            <p className="mt-3 text-[clamp(3.2rem,7vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#F5F0E6]">
              <RollingOdometer value={String(totalCertItems)} />
              <span className="text-[#D4AF6E]">+</span>
            </p>
            <p className="mt-3 max-w-[34ch] text-pretty text-[14px] leading-[1.65] text-[#B6ADA0]">
              {id
                ? 'Sertifikasi dan program pelatihan terverifikasi di LinkedIn dan CV — mencakup AI, Python, database SQL, jaringan, dan web engineering.'
                : 'Verified certifications and training programs across LinkedIn and CV covering AI, Python, SQL databases, networking, and web engineering.'}
            </p>
          </div>

          <div className="divide-y divide-[rgba(245,240,230,0.12)] border-y border-[rgba(245,240,230,0.12)] lg:col-span-7">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.issuer}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="tabular-nums text-xs font-bold tracking-[0.14em] text-[#D4AF6E]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[#F5F0E6]">
                    {cert.issuer}
                  </h3>
                </div>
                <p className="text-pretty text-[13px] leading-[1.6] text-[#B6ADA0] sm:max-w-[38ch] sm:text-right">
                  {cert.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Reel-Inspired Gravity-Clustered Skill Bubble Dome */}
        <div className="relative mt-16 overflow-hidden border border-[rgba(245,240,230,0.12)] bg-[#0B0907] px-5 pt-10 pb-8 sm:px-8">
          {/* Curved warm-gold horizon dome arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-[100%] border-t border-[rgba(212,175,110,0.35)]"
            style={{
              background:
                'radial-gradient(ellipse 60% 70% at 50% 0%, rgba(212,175,110,0.14) 0%, transparent 72%)',
            }}
          />

          <div className="relative z-10 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6E]">
              {id ? 'Ekosistem Teknologi' : 'Core Stack'}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#F5F0E6] sm:text-3xl">
              {id ? 'Stack yang siap digunakan.' : 'The stack, ready to ship.'}
            </h3>
          </div>

          <div className="relative z-10 mx-auto mt-8 flex max-w-[920px] flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {DOME_BUBBLES.map((bubble, i) => {
              const cls =
                bubble.tone === 'gold'
                  ? 'border-[#D4AF6E] bg-[#D4AF6E] text-[#0B0907]'
                  : bubble.tone === 'bone'
                    ? 'border-[#F5F0E6] bg-[#F5F0E6] text-[#0B0907]'
                    : 'border-[rgba(245,240,230,0.22)] bg-[#181410] text-[#F5F0E6]';
              return (
                <motion.span
                  key={bubble.label}
                  translate="no"
                  initial={reducedMotion ? false : { opacity: 0, y: -38, scale: 0.88 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 18,
                    delay: i * 0.032,
                  }}
                  whileHover={reducedMotion ? undefined : { y: -4, scale: 1.06 }}
                  className={`cursor-default rounded-full border px-4 py-2 text-xs font-bold tracking-[-0.01em] select-none sm:px-5 sm:py-2.5 sm:text-[13px] ${cls}`}
                >
                  {bubble.label}
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
