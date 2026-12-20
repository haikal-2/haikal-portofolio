import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  PROJECTS,
  isPlaceholderLink,
  type Locale,
  type ProjectFilterGroup,
  type ProjectItem,
} from '../data/portfolio';
import { useReducedMotion, useMediaQuery } from '../hooks/useReducedMotion';

interface WorksShowcaseProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const FILTERS: { id: ProjectFilterGroup; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua (5)', en: 'All (5)' } },
  { id: 'fullstack', label: { id: 'Web & Full-Stack (3)', en: 'Web & Full-Stack (3)' } },
  { id: 'ai', label: { id: 'AI & RAG (2)', en: 'AI & RAG (2)' } },
];

export function WorksShowcase({ locale, onSelectProject }: WorksShowcaseProps) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const id = locale === 'id';

  const spotlight = PROJECTS[spotlightIndex] ?? PROJECTS[0];
  const filtered =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative overflow-hidden border-t border-[rgba(245,240,230,0.1)] bg-[#0B0907] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      {/* Warm ambient top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 64% 38% at 50% 6%, rgba(212, 175, 110, 0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4AF6E]">
            {id ? '01 — 05 · Arsip Terverifikasi' : '01 — 05 · Verified Archive'}
          </p>
          <h2
            id="works-heading"
            className="mt-2.5 text-[clamp(2.5rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.035em] uppercase text-[#F5F0E6]"
          >
            {id ? 'PROYEK PILIHAN' : 'SELECTED WORKS'}
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-pretty text-[14px] leading-[1.65] text-[#B6ADA0]">
            {id
              ? 'Koleksi proyek produksi web full-stack dan Applied AI yang dapat diakses langsung melalui live demo dan repositori GitHub.'
              : 'Live full-stack web and Applied AI builds accessible directly through production demos and GitHub repositories.'}
          </p>
        </div>

        {/* REEL-INSPIRED SPOTLIGHT STAGE: Tabbed Cross-Fade + 3D Floor Reflection */}
        <div className="mt-12 border border-[rgba(245,240,230,0.12)] bg-[#110E0B]/90 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Cross-Dissolve with subtle vertical blur */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`spot-copy-${spotlight.id}`}
                  initial={
                    reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, y: -14, filter: 'blur(6px)' }
                  }
                  transition={{ duration: 0.42, ease: EASE }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6E]">
                    {spotlight.index} · {spotlight.category} · {spotlight.role}
                  </p>
                  <h3 className="mt-2.5 text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F0E6]">
                    {spotlight.name}
                  </h3>
                  <p className="mt-3.5 text-pretty text-[14px] leading-[1.7] text-[#B6ADA0]">
                    {spotlight.summary[locale]}
                  </p>
                  <p className="mt-4 inline-block border border-[rgba(212,175,110,0.38)] bg-[#181410] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#E5C890]">
                    {spotlight.impactLabel[locale]}
                  </p>
                  <p translate="no" className="mt-4 text-[12px] font-medium text-[#B6ADA0]/90">
                    {spotlight.stack.join('  ·  ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(spotlight)}
                      className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/65 px-5 text-[11px] font-semibold uppercase tracking-[0.15em]"
                    >
                      <span>{id ? 'Buka Studi Kasus' : 'Open Case Study'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    {!isPlaceholderLink(spotlight.links.demo) && (
                      <a
                        href={spotlight.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-[rgba(245,240,230,0.18)] px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
                      >
                        <span>{spotlight.links.demoLabel[locale]}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Floating 3D Perspective Preview Card + Glossy Floor Reflection */}
            <div className="spotlight-perspective order-1 pb-8 sm:pb-10 lg:order-2 lg:col-span-7 lg:pb-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`spot-img-${spotlight.id}`}
                  initial={
                    reducedMotion
                      ? false
                      : isDesktop
                        ? { opacity: 0, x: 24, rotateY: -9, scale: 0.96 }
                        : { opacity: 0, y: 12, scale: 0.98 }
                  }
                  animate={
                    isDesktop
                      ? { opacity: 1, x: 0, rotateY: -5, scale: 1 }
                      : { opacity: 1, y: 0, rotateY: 0, scale: 1 }
                  }
                  exit={
                    reducedMotion
                      ? undefined
                      : isDesktop
                        ? { opacity: 0, x: -24, rotateY: 5, scale: 0.97 }
                        : { opacity: 0, y: -10, scale: 0.98 }
                  }
                  transition={{ duration: 0.44, ease: EASE }}
                  style={{ transformStyle: isDesktop ? 'preserve-3d' : 'flat' }}
                  className="relative mx-auto max-w-[660px]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(spotlight)}
                    aria-label={
                      id ? `Pratinjau ${spotlight.name}` : `Preview ${spotlight.name}`
                    }
                    className="group relative block aspect-[16/10] w-full overflow-hidden border border-[rgba(245,240,230,0.2)] bg-[#181410] shadow-[0_26px_70px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-[1.015]"
                  >
                    {spotlight.image && (
                      <img
                        src={spotlight.image.src}
                        alt={spotlight.image.alt}
                        width={960}
                        height={600}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </button>

                  {/* Glossy Mirror Reflection fading beneath the floating card */}
                  {spotlight.image && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-full h-12 overflow-hidden opacity-70 sm:h-16 lg:h-24"
                    >
                      <img
                        src={spotlight.image.src}
                        alt=""
                        className="floor-reflection aspect-[16/10] w-full object-cover object-bottom"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Numbered Core Project Tabs (01–05) */}
          <div
            role="tablist"
            aria-label={id ? 'Pilih sorotan proyek' : 'Select spotlight project'}
            className="mt-4 grid grid-cols-2 gap-2 border-t border-[rgba(245,240,230,0.1)] pt-5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {PROJECTS.map((proj, idx) => {
              const active = idx === spotlightIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSpotlightIndex(idx)}
                  className={`relative border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[#D4AF6E]/75 bg-[#181410] text-[#F5F0E6]'
                      : 'border-[rgba(245,240,230,0.1)] text-[#B6ADA0] hover:border-[rgba(245,240,230,0.3)] hover:text-[#F5F0E6]'
                  }`}
                >
                  <span
                    className={`tabular-nums block text-[10px] font-semibold tracking-[0.18em] ${
                      active ? 'text-[#D4AF6E]' : 'text-[#857B6E]'
                    }`}
                  >
                    {proj.index}
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] font-semibold">
                    {proj.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Filterable 5-Project Grid Below */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B6ADA0]">
            {id ? 'Semua Proyek' : 'All Projects'}
          </p>

          <div
            role="group"
            aria-label={id ? 'Filter proyek' : 'Filter projects'}
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative min-h-[40px] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'text-[#0B0907]'
                      : 'border border-[rgba(245,240,230,0.16)] text-[#B6ADA0] hover:border-[rgba(245,240,230,0.4)] hover:text-[#F5F0E6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="works-filter-pill"
                      transition={{ duration: 0.28, ease: EASE }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#D4AF6E]"
                    />
                  )}
                  <span className="relative z-10">{option.label[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const hasGithub = !isPlaceholderLink(project.links.github);
              const hasDemo = !isPlaceholderLink(project.links.demo);

              return (
                <motion.article
                  key={project.id}
                  layout
                  data-poster-card
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.36, ease: EASE }}
                  className="poster-sheen group flex flex-col justify-between border border-[rgba(245,240,230,0.14)] bg-[#110E0B] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF6E]/55"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={
                        id
                          ? `Buka detail proyek ${project.name}`
                          : `Open ${project.name} project details`
                      }
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[rgba(245,240,230,0.1)] text-left"
                    >
                      {project.image && (
                        <img
                          src={project.image.src}
                          alt={project.image.alt}
                          width={960}
                          height={600}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110E0B]/88 via-transparent to-[#110E0B]/20"
                      />
                      <span className="tabular-nums absolute top-3 left-3.5 rounded-[2px] border border-[rgba(245,240,230,0.2)] bg-[#0B0907]/75 px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#E5C890] backdrop-blur-xs">
                        / {project.index}
                      </span>
                      <span className="absolute right-3 bottom-3 border border-[rgba(212,175,110,0.4)] bg-[#0B0907]/82 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#E5C890] backdrop-blur-xs">
                        {project.impactLabel[locale]}
                      </span>
                    </button>

                    <div className="p-5 sm:p-6">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B6ADA0]">
                        {project.category} · {project.role}
                      </p>
                      <h3 className="mt-1.5" translate="no">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left text-[1.4rem] font-bold leading-[1.18] tracking-[-0.025em] text-[#F5F0E6] transition-colors group-hover:text-[#E5C890]"
                        >
                          {project.name}
                        </button>
                      </h3>
                      <ul className="mt-3.5 space-y-2">
                        {project.scope[locale].slice(0, 3).map((point) => (
                          <li
                            key={point}
                            className="flex gap-2.5 text-[12.5px] leading-[1.55] text-[#B6ADA0]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF6E]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-[rgba(245,240,230,0.1)] px-5 py-4 sm:px-6">
                    <p
                      translate="no"
                      className="mb-3.5 truncate text-[11px] font-medium tracking-[0.04em] text-[#B6ADA0]/85"
                    >
                      {project.stack.join(' · ')}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="btn-ghost-editorial inline-flex min-h-[42px] items-center gap-1.5 px-3.5 text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                      >
                        <span>{id ? 'Studi Kasus' : 'Case Study'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <div className="flex items-center gap-1.5">
                        {hasGithub && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.name} GitHub`}
                            className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[rgba(245,240,230,0.16)] text-[#B6ADA0] transition-colors hover:border-[#D4AF6E] hover:text-[#F5F0E6]"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                        {hasDemo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.name} Live Demo`}
                            className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[rgba(245,240,230,0.16)] text-[#B6ADA0] transition-colors hover:border-[#D4AF6E] hover:text-[#F5F0E6]"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
