import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { RollingOdometer } from '../components/motion/RollingOdometer';
import { scrollToSection } from '../components/layout/SmoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { Locale } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface MetricsPortalBandProps {
  locale: Locale;
}

export function MetricsPortalBand({ locale }: MetricsPortalBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const archRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !archRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        archRef.current,
        { scale: 0.88, y: 28, borderRadius: '999px 999px 12px 12px' },
        {
          scale: 1.04,
          y: -14,
          borderRadius: '180px 180px 12px 12px',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const stats = [
    {
      value: '5',
      suffix: '+',
      label: id ? 'Proyek Live Terpublikasi' : 'Live Shipped Projects',
      note: 'Vercel · Bolt · GitHub',
      pos: 'lg:col-start-1 lg:row-start-1',
    },
    {
      value: '521',
      suffix: '',
      label: id ? 'Chunk Korpus RAG Tervalidasi' : 'Validated RAG Chunks',
      note: 'Asisten AI Fikih',
      pos: 'lg:col-start-3 lg:row-start-1 lg:text-right',
    },
    {
      value: '100',
      suffix: '%',
      label: id ? 'Evaluasi Retrieval Hit@4' : 'Retrieval Hit@4 Score',
      note: 'MRR 0.9667 · 35 Kueri',
      pos: 'lg:col-start-1 lg:row-start-2 lg:self-end',
    },
    {
      value: '5',
      suffix: '+',
      label: id ? 'Grup Sertifikasi Aktif' : 'Active Cert Groups',
      note: 'Google · Dicoding · Oracle · Cisco',
      pos: 'lg:col-start-3 lg:row-start-2 lg:self-end lg:text-right',
    },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label={id ? 'Metrik dan pernyataan rekayasa' : 'Engineering metrics and statement'}
      className="relative overflow-hidden border-t border-[rgba(245,240,230,0.08)] bg-[#0B0907] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      {/* Subtle ambient golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(212, 175, 110, 0.085) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 items-center gap-x-5 gap-y-7 sm:gap-8 lg:grid-cols-[1fr_minmax(320px,420px)_1fr] lg:grid-rows-2 lg:gap-x-10 lg:gap-y-12">
          {/* Centerpiece Arch Portal (scroll-scrubbed zoom) */}
          <div className="order-first col-span-full flex justify-center lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div
              ref={archRef}
              className="relative flex min-h-[380px] w-full max-w-[400px] flex-col items-center justify-between overflow-hidden rounded-t-[999px] rounded-b-[12px] border border-[rgba(212,175,110,0.45)] bg-gradient-to-b from-[#211A14] via-[#18130E] to-[#0E0B09] px-8 pt-16 pb-10 text-center shadow-[0_32px_90px_rgba(0,0,0,0.55)] will-change-transform sm:min-h-[430px]"
            >
              {/* Soft sunlit diagonal beam inside the arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(212,175,110,0.16) 0%, transparent 45%, rgba(212,175,110,0.06) 100%)',
                }}
              />

              <BrandMark size={40} className="relative z-10 text-[#E5C890]" />

              <div className="relative z-10 my-auto py-8">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6E]">
                  {id ? 'Prinsip Kerja' : 'Engineering Ethos'}
                </p>
                <h2 className="mt-4 text-balance text-[clamp(1.85rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5F0E6]">
                  {id
                    ? 'Kode rapi yang menghasilkan dampak nyata.'
                    : 'Code that earns real results.'}
                </h2>
                <p className="mx-auto mt-4 max-w-[28ch] text-pretty text-[13.5px] leading-[1.65] text-[#B6ADA0]">
                  {id
                    ? 'Menggabungkan arsitektur backend teruji, AI berbasis sitasi, dan antarmuka responsif 60fps.'
                    : 'Combining tested backend architecture, citation-backed AI, and 60fps responsive craft.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="btn-ghost-editorial relative z-10 inline-flex min-h-[42px] items-center gap-2 border-[#D4AF6E]/60 px-5 text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                <span>{id ? 'Lihat Bukti' : 'See Proof'}</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4 Corner KPI Odometers */}
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`border-t border-[rgba(245,240,230,0.12)] pt-5 lg:border-t-0 lg:pt-0 ${stat.pos}`}
            >
              <p className="text-[clamp(2.4rem,4.6vw,3.8rem)] font-extrabold leading-none tracking-[-0.04em] text-[#F5F0E6]">
                <RollingOdometer value={stat.value} />
                {stat.suffix && <span className="text-[#D4AF6E]">{stat.suffix}</span>}
              </p>
              <p className="mt-2.5 text-[13px] font-semibold text-[#F5F0E6]/92">
                {stat.label}
              </p>
              <p className="mt-1 text-[11.5px] font-medium tracking-[0.04em] text-[#B6ADA0]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
