import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBgDesktop from '../assets/hero_window_bg.webp';
import heroBgMobile from '../assets/hero_window_bg_mobile.webp';
import { PORTFOLIO_LINKS, PROFILE, type Locale } from '../data/portfolio';
import { AmbientParticles } from '../components/motion/AmbientParticles';
import { scrollToSection } from '../components/layout/SmoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroCinematicProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCinematic({ locale }: HeroCinematicProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  useEffect(() => {
    if (reducedMotion || !heroRef.current || !bgRef.current || !centerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.45,
        },
      });
      gsap.to(centerRef.current, {
        y: -52,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.45,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const heroItems = {
    eyebrow: id ? 'PORTOFOLIO REKAYASA · 2026' : 'ENGINEERING PORTFOLIO · 2026',
    descriptor: PROFILE.tagline,
    cvCta: id ? 'Unduh CV' : 'Download CV',
    worksCta: id ? 'Jelajahi Proyek' : 'Explore Works',
    status: id
      ? 'TERBUKA: MAGANG · JUNIOR · FULL-TIME 2026'
      : 'OPEN: INTERNSHIP · JUNIOR · FULL-TIME 2026',
    stackStrip: 'NEXT.JS · REACT · FASTAPI · KOTLIN · SUPABASE',
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label={id ? 'Profil utama' : 'Hero introduction'}
      className="relative flex h-[100svh] min-h-[540px] w-full flex-col justify-between overflow-hidden bg-[#0B0907] text-[#F5F0E6]"
    >
      {/* Layer 1: Warm Sunlit Architectural Window Background with Scroll Parallax */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <picture className="block h-full w-full">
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
      </div>

      {/* Layer 2: Soft atmospheric dark scrims so typography stays crisp while golden window rays shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,9,7,0.68) 0%, rgba(11,9,7,0.28) 38%, rgba(11,9,7,0.38) 72%, rgba(11,9,7,0.88) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(11,9,7,0.48) 0%, rgba(11,9,7,0.12) 65%, rgba(11,9,7,0.52) 100%)',
        }}
      />

      {/* Layer 3: Subtle vertical framing rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-4 hidden w-px bg-[rgba(245,240,230,0.07)] lg:left-10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-4 hidden w-px bg-[rgba(245,240,230,0.07)] lg:right-10 lg:block"
      />

      {/* Layer 4: Canvas 2D Warm Sunlit Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AmbientParticles />
      </div>

      {/* Top spacer matching fixed Navbar height */}
      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* Centerpiece Stack in Crisp Plus Jakarta Sans */}
      <div
        ref={centerRef}
        className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center px-5 text-center will-change-transform sm:px-8"
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5C890] sm:text-xs"
        >
          {heroItems.eyebrow}
        </motion.p>

        {/* Monumental Modern Geometric Title (Plus Jakarta Sans ExtraBold) */}
        <h1 className="mt-2.5 sm:mt-4" translate="no">
          <motion.span
            initial={
              reducedMotion
                ? false
                : { clipPath: 'inset(100% 0% 0% 0%)', y: 22, opacity: 0 }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }}
            transition={{ duration: 0.82, delay: 0.16, ease: EASE }}
            className="block text-[clamp(3.3rem,13.5vw,9.6rem)] font-extrabold leading-[0.9] tracking-[-0.045em] uppercase text-[#F5F0E6] [text-shadow:0_10px_42px_rgba(0,0,0,0.45)]"
          >
            {PROFILE.brandName}
          </motion.span>
          <span className="sr-only"> — {PROFILE.fullName}</span>
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.32, ease: EASE }}
          className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F0E6]/92 sm:mt-4 sm:text-[14px] sm:tracking-[0.32em]"
        >
          {PROFILE.fullName}
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.58, delay: 0.42, ease: EASE }}
          aria-hidden="true"
          className="my-3.5 h-px w-20 bg-[#D4AF6E]/70 sm:my-6"
        />

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.48, ease: EASE }}
          className="max-w-[56ch] text-pretty text-[13px] font-normal leading-[1.58] text-[#F5F0E6]/82 sm:text-[16px] sm:leading-[1.65]"
        >
          {heroItems.descriptor}
        </motion.p>

        {/* Ghost Editorial CTAs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.58, ease: EASE }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-4"
        >
          <a
            href={PORTFOLIO_LINKS.cvPdf}
            download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
            className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/75 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] sm:min-h-[48px] sm:gap-2.5 sm:px-7 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{heroItems.cvCta}</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('works')}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.28)] bg-[#0B0907]/45 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6]/90 backdrop-blur-xs transition-colors duration-200 hover:border-[#F5F0E6]/65 hover:text-[#F5F0E6] sm:min-h-[48px] sm:px-7 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <span>{heroItems.worksCta}</span>
            <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Atmospheric Metadata Bar */}
      <div className="relative z-10 border-t border-[rgba(245,240,230,0.14)] bg-[#0B0907]/60 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-1.5 px-4 py-2.5 text-center sm:flex-row sm:gap-2 sm:px-6 sm:py-3.5 sm:text-left lg:px-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#B6ADA0] sm:text-[11px] sm:tracking-[0.16em]">
            {PROFILE.institutionShort}
          </p>

          <p
            translate="no"
            className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6]/82 md:block"
          >
            {heroItems.stackStrip}
          </p>

          <p className="inline-flex items-center justify-center gap-1.5 text-[9.5px] font-semibold uppercase leading-snug tracking-[0.1em] text-[#E5C890] sm:gap-2 sm:text-[11px] sm:tracking-[0.14em]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6E]"
            />
            <span>{heroItems.status}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
