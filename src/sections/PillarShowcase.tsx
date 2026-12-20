import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, Layers, Smartphone, Users } from 'lucide-react';
import heroBgDesktop from '../assets/hero_window_bg.webp';
import portraitFull from '../assets/haikal_editorial_color.webp';
import portraitSmall from '../assets/haikal_editorial_color-440.webp';
import {
  ENGINEERING_PILLARS,
  PROJECTS,
  type Locale,
  type PillarId,
} from '../data/portfolio';
import { useMediaQuery, useReducedMotion } from '../hooks/useReducedMotion';

interface PillarShowcaseProps {
  locale: Locale;
  onOpenRecruiterMode: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function PillarIcon({ id, className }: { id: PillarId; className?: string }) {
  switch (id) {
    case 'full-stack':
      return <Layers className={className} aria-hidden="true" />;
    case 'applied-ai':
      return <Cpu className={className} aria-hidden="true" />;
    case 'android':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'ui-motion':
      return <Code2 className={className} aria-hidden="true" />;
    case 'leadership':
      return <Users className={className} aria-hidden="true" />;
  }
}

export function PillarShowcase({ locale, onOpenRecruiterMode }: PillarShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery('(pointer: coarse)');
  const id = locale === 'id';

  const active = ENGINEERING_PILLARS[activeIndex] ?? ENGINEERING_PILLARS[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % ENGINEERING_PILLARS.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + ENGINEERING_PILLARS.length) % ENGINEERING_PILLARS.length
      );
    }
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isCoarsePointer || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="pillars"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="pillars-heading"
      className="relative overflow-hidden border-t border-[rgba(245,240,230,0.1)] bg-[#110E0B] py-16 text-[#F5F0E6] sm:py-20 lg:py-24"
    >
      {/* Subtle Sunlit Room Backdrop echoing the hero's architectural warmth */}
      <img
        src={heroBgDesktop}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.26] select-none"
      />

      {/* Reel-inspired Infinite Background Project Marquee gliding behind portrait cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] z-[1] overflow-hidden opacity-[0.22]"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)',
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)',
        }}
      >
        <div className="bg-marquee-track gap-5">
          {[...PROJECTS, ...PROJECTS].map((proj, idx) => (
            <div
              key={`${proj.id}-${idx}`}
              className="aspect-[16/10] w-[260px] shrink-0 overflow-hidden border border-[rgba(245,240,230,0.16)] bg-[#181410] sm:w-[320px]"
            >
              {proj.image && (
                <img
                  src={proj.image.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                  style={{ filter: 'grayscale(0.35) brightness(0.75) contrast(1.05)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,9,7,0.92) 0%, rgba(17,14,11,0.48) 48%, rgba(11,9,7,0.96) 100%)',
        }}
      />

      {/* Dynamic Soft Warm Rim-Light Aura per Active Pillar */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 46% 62% at 50% 42%, ${active.auraHex} 0%, rgba(17, 14, 11, 0) 72%)`,
        }}
        transition={{ duration: 0.65, ease: EASE }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top micro-header */}
        <div className="mb-8 flex items-center justify-between border-b border-[rgba(245,240,230,0.1)] pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6E]">
            {id ? 'Pilar Rekayasa' : 'Engineering Pillars'}
          </p>
          <p className="tabular-nums text-[11px] font-medium uppercase tracking-[0.18em] text-[#B6ADA0]">
            {active.index} / 0{ENGINEERING_PILLARS.length}
          </p>
        </div>

        {/* Main 3-Column Stage (Adapts Reference Persona Stage) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Plus Jakarta Sans Bold Title, Narrative, Micro-metrics & Ghost CTA */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`pillar-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`pillar-tab-${active.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: EASE }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF6E]">
                  {active.subtitle[locale]}
                </p>

                <h2
                  id="pillars-heading"
                  className="mt-2.5 text-[clamp(2.2rem,4vw,3.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F5F0E6]"
                >
                  {active.title[locale]}
                </h2>

                <p className="mt-4 max-w-[40ch] text-pretty text-[14.5px] leading-[1.7] text-[#B6ADA0]">
                  {active.summary[locale]}
                </p>

                {/* Micro-metrics strip */}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {active.metrics.map((metric) => (
                    <li
                      key={metric.en}
                      className="border border-[rgba(212,175,110,0.34)] bg-[#181410]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E5C890]"
                    >
                      {metric[locale]}
                    </li>
                  ))}
                </ul>

                {/* Stack list */}
                <p
                  translate="no"
                  className="mt-5 text-[12px] font-medium tracking-[0.04em] text-[#B6ADA0]/90"
                >
                  {active.stackTags.join('  ·  ')}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={onOpenRecruiterMode}
                    className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                  >
                    <span>{id ? 'Buka Detail / CV' : 'Open Detail / CV'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Full-Color Cutout Portrait blended into warm sunlit room */}
          <div className="order-1 flex flex-col items-center justify-end lg:order-2 lg:col-span-5">
            <div className="relative flex w-full max-w-[430px] items-end justify-center pt-4">
              {/* Soft seamless rim-light aura behind shoulders */}
              <motion.div
                aria-hidden="true"
                animate={{
                  background: `radial-gradient(circle, ${active.rimHex} 0%, transparent 68%)`,
                }}
                transition={{ duration: 0.65, ease: EASE }}
                className="pointer-events-none absolute top-[14%] h-80 w-80 rounded-full opacity-55 blur-3xl"
              />

              <motion.div
                animate={{
                  x: parallax.x,
                  y: parallax.y,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 24, mass: 0.4 }}
                className="relative z-10 w-full"
              >
                <img
                  src={portraitFull}
                  srcSet={`${portraitSmall} 440w, ${portraitFull} 760w`}
                  sizes="(max-width: 768px) 300px, 410px"
                  alt="Potret berwarna Muhammad Haikal Fadhil Imani"
                  width={760}
                  height={1013}
                  loading="lazy"
                  className="portrait-vignette-mask mx-auto block h-auto w-[min(78vw,340px)] object-contain object-bottom select-none sm:w-[370px] lg:w-[400px]"
                  style={{
                    filter: 'contrast(1.03) brightness(0.95) saturate(0.98)',
                  }}
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Vertical 5-Pillar Rail + Technical Focus Note */}
          <div className="order-3 flex flex-col justify-between gap-6 lg:col-span-3 lg:self-stretch">
            <div
              role="presentation"
              className="hidden flex-col gap-2.5 lg:flex lg:items-end"
            >
              {ENGINEERING_PILLARS.map((pillar, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full max-w-[248px] items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#D4AF6E]/75 bg-[#181410]/90 text-[#F5F0E6]'
                        : 'border-[rgba(245,240,230,0.12)] bg-[#0B0907]/55 text-[#B6ADA0] hover:border-[rgba(245,240,230,0.3)] hover:text-[#F5F0E6]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center border transition-colors ${
                          isSelected
                            ? 'border-[#D4AF6E] text-[#D4AF6E]'
                            : 'border-[rgba(245,240,230,0.16)] text-[#B6ADA0] group-hover:text-[#F5F0E6]'
                        }`}
                      >
                        <PillarIcon id={pillar.id} className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[12px] font-semibold tracking-[0.02em]">
                        {pillar.title[locale]}
                      </span>
                    </span>
                    <span className="tabular-nums text-[11px] font-medium text-[#857B6E]">
                      {pillar.index}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`note-${active.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="border-l border-[#D4AF6E]/55 pl-4 lg:border-l-0 lg:border-r lg:pl-0 lg:pr-4 lg:text-right"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6E]">
                  {id ? 'Catatan Fokus' : 'Focus Note'}
                </p>
                <p className="mt-1.5 text-pretty text-[13px] leading-[1.6] text-[#B6ADA0]">
                  {active.focusNote[locale]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom-Center 5 Circular Medallion Selectors */}
        <div
          role="tablist"
          aria-label={id ? 'Pilih pilar keahlian' : 'Select engineering pillar'}
          onKeyDown={handleKeyDown}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-4"
        >
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                id={`pillar-tab-${pillar.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`pillar-panel-${pillar.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex h-14 w-14 flex-col items-center justify-center rounded-full border transition-all duration-300 sm:h-16 sm:w-16 ${
                  isSelected
                    ? 'scale-105 border-[#D4AF6E] bg-[#181410] text-[#F5F0E6]'
                    : 'border-[rgba(245,240,230,0.22)] bg-[#0B0907]/75 text-[#B6ADA0] hover:border-[rgba(245,240,230,0.55)] hover:text-[#F5F0E6]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="medallion-ring"
                    transition={{ duration: 0.32, ease: EASE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#D4AF6E]/50"
                  />
                )}
                <PillarIcon
                  id={pillar.id}
                  className={`h-4 w-4 transition-colors sm:h-[18px] sm:w-[18px] ${
                    isSelected ? 'text-[#D4AF6E]' : 'text-[#B6ADA0] group-hover:text-[#F5F0E6]'
                  }`}
                />
                <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.06em]">
                  {pillar.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
