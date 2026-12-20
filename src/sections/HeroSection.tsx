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
      className="relative flex min-h-[min(100svh,840px)] w-full flex-col justify-between overflow-hidden bg-[#100F0E] text-[#F4F1EC]"
    >
      {/* Sunlit window backdrop adapted cleanly without distracting particles or grain */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={heroBgMobile} />
        <img
          src={heroBgDesktop}
          alt=""
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center md:object-right select-none"
        />
      </picture>

      {/* Balanced radial + vertical vignette keeping the window light visible at the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(16,15,14,0.68) 0%, rgba(16,15,14,0.52) 52%, rgba(16,15,14,0.86) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,15,14,0.65) 0%, transparent 24%, transparent 72%, rgba(16,15,14,0.98) 100%)',
        }}
      />

      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* Centered monumental poster centerpiece (no dust particles, no neon border) */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#B8B1A6] sm:text-sm">
            {PROFILE.fullName}
          </p>

          <h1 className="mt-3 text-[clamp(3.6rem,13vw,9.25rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#F4F1EC]">
            HAIKAL
          </h1>

          <p className="mt-5 text-sm font-medium text-[#C9A96E] sm:text-base">
            {PROFILE.role[locale]}
          </p>

          <p className="mt-2.5 max-w-[46ch] text-pretty text-sm leading-relaxed text-[#B0AAA0] sm:text-[15px]">
            {id
              ? 'Mahasiswa Teknik Informatika UIN Sunan Gunung Djati Bandung. Membangun aplikasi web dan asisten AI berbasis RAG.'
              : 'Informatics Engineering student at UIN Sunan Gunung Djati Bandung. Building web apps and RAG-based AI assistants.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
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
              className="inline-flex min-h-[46px] items-center px-1 text-sm font-medium text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.35)] underline-offset-8 transition-colors hover:text-[#C9A96E] hover:decoration-[#C9A96E]"
            >
              {id ? 'Lihat proyek' : 'View projects'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quiet bottom metadata strip matching the 3-slot reference base */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[rgba(244,241,236,0.12)] pt-5 text-xs text-[#B0AAA0] sm:flex-row sm:text-sm">
          <p>{PROFILE.institution}</p>
          <p className="hidden text-center text-[#9E978D] lg:block">
            Next.js · React · FastAPI · Kotlin · Supabase
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </section>
  );
}
