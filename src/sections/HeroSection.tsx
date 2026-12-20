import { motion } from 'framer-motion';
import heroBgDesktop from '../assets/hero_window_bg.webp';
import heroBgMobile from '../assets/hero_window_bg_mobile.webp';
import { PORTFOLIO_LINKS, PROFILE, type Locale } from '../data/portfolio';
import { scrollToSection } from '../components/layout/SmoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  return (
    <section
      id="hero"
      className="relative flex min-h-[min(100svh,820px)] w-full flex-col justify-between overflow-hidden bg-[#100F0E] text-[#F4F1EC]"
    >
      {/* Sunlit window backdrop adapted cleanly without distracting particles */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={heroBgMobile} />
        <img
          src={heroBgDesktop}
          alt=""
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-right select-none"
        />
      </picture>

      {/* Directional readability scrim: stronger on small screens where text crosses the window frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(16,15,14,0.94)_0%,rgba(16,15,14,0.84)_60%,rgba(16,15,14,0.58)_100%)] md:bg-[linear-gradient(95deg,rgba(16,15,14,0.92)_0%,rgba(16,15,14,0.72)_48%,rgba(16,15,14,0.28)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,15,14,0.55) 0%, transparent 28%, transparent 72%, rgba(16,15,14,0.95) 100%)',
        }}
      />

      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* Left-aligned, plain-spoken editorial hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-[#C9A96E] sm:text-base">
            {PROFILE.role[locale]}
          </p>

          <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F4F1EC]">
            {PROFILE.fullName}
          </h1>

          <p className="mt-5 max-w-[54ch] text-pretty text-base leading-[1.68] text-[#B0AAA0] sm:text-lg">
            {PROFILE.heroSummary[locale]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PORTFOLIO_LINKS.cvPdf}
              download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
              className="inline-flex min-h-[46px] items-center rounded-md bg-[#F4F1EC] px-6 text-sm font-semibold text-[#100F0E] transition-colors hover:bg-[#C9A96E]"
            >
              {id ? 'Unduh CV' : 'Download CV'}
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex min-h-[46px] items-center rounded-md px-2 text-sm font-medium text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-8 transition-colors hover:text-[#C9A96E] hover:decoration-[#C9A96E]"
            >
              {id ? 'Lihat proyek' : 'View projects'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quiet bottom metadata strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[rgba(244,241,236,0.12)] pt-5 text-sm text-[#B0AAA0]">
          <p>{PROFILE.location}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PORTFOLIO_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PORTFOLIO_LINKS.email}`}
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
