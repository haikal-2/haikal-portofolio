import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PROJECTS,
  isPlaceholderLink,
  type Locale,
  type ProjectFilterGroup,
  type ProjectItem,
} from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectFilterGroup; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua', en: 'All' } },
  { id: 'web', label: { id: 'Web', en: 'Web' } },
  { id: 'ai', label: { id: 'AI & RAG', en: 'AI & RAG' } },
];

export function ProjectsSection({ locale, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilterGroup>('all');
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  const featured = filter === 'all' ? PROJECTS.find((p) => p.featured) : undefined;
  const gridItems =
    filter === 'all'
      ? PROJECTS.filter((p) => !p.featured)
      : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#100F0E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean header + underline tabs */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
            >
              {id ? 'Proyek pilihan' : 'Selected projects'}
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-[#B0AAA0]">
              {id
                ? 'Aplikasi web dan sistem AI yang sudah berjalan dan bisa dicek langsung lewat demo atau kode sumbernya.'
                : 'Shipped web apps and AI systems you can inspect directly through live demos or source code.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={id ? 'Filter proyek' : 'Filter projects'}
            className="flex shrink-0 items-center gap-6 border-b border-[rgba(244,241,236,0.12)] sm:border-b-0"
          >
            {FILTERS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.id)}
                  className={`relative min-h-[44px] whitespace-nowrap pb-2 text-sm font-medium transition-colors ${
                    active ? 'text-[#F4F1EC]' : 'text-[#9E978D] hover:text-[#F4F1EC]'
                  }`}
                >
                  {opt.label[locale]}
                  {active && (
                    <motion.span
                      layoutId="projects-tab-line"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C9A96E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Flagship Project (Only when viewing "All") */}
        {featured && (
          <article className="mt-12 grid grid-cols-1 items-center gap-8 border-b border-[rgba(244,241,236,0.1)] pb-14 lg:grid-cols-12 lg:gap-12">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              aria-label={id ? `Buka detail ${featured.name}` : `Open ${featured.name} details`}
              className="group block overflow-hidden rounded-xl bg-[#171513] lg:col-span-7"
            >
              <img
                src={featured.image.src}
                alt={featured.image.alt}
                width={960}
                height={600}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </button>

            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#C9A96E]">
                {featured.category} · {featured.year}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#F4F1EC] sm:text-3xl">
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="text-left transition-colors hover:text-[#C9A96E]"
                >
                  {featured.name}
                </button>
              </h3>
              <p className="mt-4 text-pretty text-[15px] leading-[1.7] text-[#B0AAA0]">
                {featured.summary[locale]}
              </p>
              {featured.highlight && (
                <p className="mt-4 text-sm font-medium text-[#F4F1EC]">
                  {featured.highlight[locale]}
                </p>
              )}
              <p className="mt-3 text-sm text-[#9E978D]">{featured.stack.join(' · ')}</p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#F4F1EC] px-4 text-[#100F0E] transition-colors hover:bg-[#C9A96E]"
                >
                  {id ? 'Baca detail' : 'Read case study'}
                </button>
                {!isPlaceholderLink(featured.links.demo) && (
                  <a
                    href={featured.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-4 transition-colors hover:text-[#C9A96E] hover:decoration-[#C9A96E]"
                  >
                    Live demo
                  </a>
                )}
                {!isPlaceholderLink(featured.links.github) && (
                  <a
                    href={featured.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#B0AAA0] underline decoration-[rgba(244,241,236,0.2)] underline-offset-4 transition-colors hover:text-[#F4F1EC]"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Clean 2-column screenshot grid (zero wireframe card soup) */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {gridItems.map((project) => {
            const hasDemo = !isPlaceholderLink(project.links.demo);
            const hasGithub = !isPlaceholderLink(project.links.github);
            return (
              <article key={project.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={
                    id ? `Buka detail ${project.name}` : `Open ${project.name} details`
                  }
                  className="group block overflow-hidden rounded-lg bg-[#171513]"
                >
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F4F1EC]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors hover:text-[#C9A96E]"
                    >
                      {project.name}
                    </button>
                  </h3>
                  <span className="tabular-nums shrink-0 text-sm text-[#9E978D]">
                    {project.year}
                  </span>
                </div>

                <p className="mt-2 text-pretty text-[15px] leading-[1.65] text-[#B0AAA0]">
                  {project.summary[locale]}
                </p>

                <p className="mt-3 text-sm text-[#9E978D]">{project.stack.join(' · ')}</p>

                <div className="mt-3 flex flex-wrap items-center gap-5 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-4 transition-colors hover:text-[#C9A96E] hover:decoration-[#C9A96E]"
                  >
                    {id ? 'Detail' : 'Details'}
                  </button>
                  {hasDemo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center text-[#B0AAA0] transition-colors hover:text-[#F4F1EC]"
                    >
                      Live demo
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center text-[#B0AAA0] transition-colors hover:text-[#F4F1EC]"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
