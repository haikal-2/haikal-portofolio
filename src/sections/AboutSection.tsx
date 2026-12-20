import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Cpu, LayoutTemplate, Smartphone, Users } from 'lucide-react';
import portraitFull from '../assets/haikal_editorial_color.webp';
import portraitSmall from '../assets/haikal_editorial_color-440.webp';
import stageBg from '../assets/hero_window_bg.webp';
import { FOCUS_AREAS, PROFILE, type FocusArea, type Locale } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AboutSectionProps {
  locale: Locale;
  onOpenRecruiterMode: () => void;
}

const ICONS: Record<FocusArea['id'], typeof Code2> = {
  fullstack: Code2,
  ai: Cpu,
  android: Smartphone,
  ui: LayoutTemplate,
  leadership: Users,
};

export function AboutSection({ locale, onOpenRecruiterMode }: AboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';
  const active = FOCUS_AREAS[activeIndex] ?? FOCUS_AREAS[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % FOCUS_AREAS.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + FOCUS_AREAS.length) % FOCUS_AREAS.length);
    }
  };

  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="relative overflow-hidden border-t border-[rgba(244,241,236,0.08)] bg-[#100F0E] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural room texture faded into the right background (no glowing circles) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={stageBg}
          alt=""
          width={1600}
          height={900}
          loading="lazy"
          className="h-full w-full object-cover object-right opacity-[0.22] select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #100F0E 0%, rgba(16,15,14,0.88) 42%, rgba(16,15,14,0.52) 76%, rgba(16,15,14,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #100F0E 0%, transparent 20%, transparent 72%, #100F0E 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="focus-heading" className="sr-only">
          {id ? 'Profil dan fokus keahlian' : 'Profile and focus areas'}
        </h2>

        {/* 3-Column Interactive Cutout Stage (adapted from reference center stage, zero AI gimmicks) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Active title, grounded bio, calm action */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="tabular-nums text-xs font-medium text-[#C9A96E]">
                  {active.index} / 0{FOCUS_AREAS.length} · {PROFILE.shortName}
                </p>

                <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl">
                  {active.title[locale]}
                </h3>

                <p className="mt-4 max-w-[42ch] text-pretty text-[15px] leading-[1.72] text-[#B0AAA0]">
                  {active.description[locale]}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={onOpenRecruiterMode}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[rgba(244,241,236,0.28)] px-5 text-sm font-medium text-[#F4F1EC] transition-colors hover:border-[#F4F1EC] hover:bg-[#F4F1EC] hover:text-[#100F0E]"
                  >
                    {id ? 'Ringkasan CV' : 'Quick CV'}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center column: Full-color Haikal portrait cutout dissolving smoothly into the dark stage */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
              <img
                src={portraitFull}
                srcSet={`${portraitSmall} 440w, ${portraitFull} 760w`}
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 380px"
                alt="Foto Muhammad Haikal Fadhil Imani"
                width={760}
                height={1013}
                loading="lazy"
                className="block w-full object-contain object-bottom select-none"
                style={{
                  maskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 99%)',
                  WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 99%)',
                }}
              />
            </div>
          </div>

          {/* Right column: Vertical 5-item selector index + factual note */}
          <div className="order-3 flex flex-col justify-between gap-8 lg:col-span-3 lg:items-end">
            <div
              role="tablist"
              aria-label={id ? 'Pilih fokus keahlian' : 'Select focus area'}
              onKeyDown={handleKeyDown}
              className="flex w-full flex-col gap-2 lg:max-w-[230px]"
            >
              {FOCUS_AREAS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex min-h-[44px] w-full items-center gap-3 rounded-md border-l-2 px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-[#C9A96E] bg-[#1A1815] text-[#F4F1EC]'
                        : 'border-transparent bg-[#151311]/70 text-[#9E978D] hover:bg-[#191714] hover:text-[#F4F1EC]'
                    }`}
                  >
                    <span className="tabular-nums text-xs font-medium text-[#C9A96E]">
                      {item.index}
                    </span>
                    <span className="text-sm font-medium">{item.label[locale]}</span>
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:max-w-[230px] lg:text-right">
              <p className="text-pretty text-xs leading-relaxed text-[#9E978D]">
                {active.note[locale]}
              </p>
              <p className="mt-2 text-xs font-medium text-[#B0AAA0]">{active.stackLine}</p>
            </div>
          </div>
        </div>

        {/* Bottom-center 5 circular medallion selectors (mirroring reference layout, restrained craft) */}
        <div className="mt-10 flex items-center justify-center gap-3 sm:gap-4" role="group" aria-label={id ? 'Indikator fokus' : 'Focus indicator'}>
          {FOCUS_AREAS.map((item, idx) => {
            const Icon = ICONS[item.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={item.label[locale]}
                aria-pressed={isActive}
                title={item.label[locale]}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
                  isActive
                    ? 'border-[#F4F1EC] bg-[#1E1B18] text-[#F4F1EC]'
                    : 'border-[rgba(244,241,236,0.16)] bg-[#151311] text-[#9E978D] hover:border-[rgba(244,241,236,0.4)] hover:text-[#F4F1EC]'
                }`}
              >
                <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
