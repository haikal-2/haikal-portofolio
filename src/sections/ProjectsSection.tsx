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

function PosterCard({
  project,
  locale,
  onSelectProject,
}: {
  project: ProjectItem;
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const id = locale === 'id';
  const hasDemo = !isPlaceholderLink(project.links.demo);
  const hasGithub = !isPlaceholderLink(project.links.github);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-[rgba(244,241,236,0.08)] bg-[#151311]">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={id ? `Buka detail ${project.name}` : `Open ${project.name} details`}
        className="group relative block overflow-hidden bg-[#1D1A17]"
      >
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={600}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#151311] via-[#151311]/55 to-transparent"
        />
      </button>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium text-[#C9A96E]">{project.category}</p>
          <span className="tabular-nums text-xs text-[#9E978D]">{project.year}</span>
        </div>

        <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#F4F1EC]">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="text-left transition-colors hover:text-[#C9A96E]"
          >
            {project.name}
          </button>
        </h3>

        <ul className="mt-3.5 space-y-1.5 text-sm leading-[1.55] text-[#B0AAA0]">
          {project.scope[locale].slice(0, 3).map((point) => (
            <li key={point} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="border-t border-[rgba(244,241,236,0.08)] pt-4">
            <p className="text-xs text-[#9E978D]">{project.stack.slice(0, 3).join(' · ')}</p>

            <div className="mt-3 flex items-center justify-between gap-3 text-xs font-semibold">
              <div className="flex items-center gap-4">
                {hasDemo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center text-[#B0AAA0] transition-colors hover:text-[#F4F1EC]"
                  >
                    Demo
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center text-[#B0AAA0] transition-colors hover:text-[#F4F1EC]"
                  >
                    GitHub
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex min-h-[36px] items-center rounded border border-[rgba(244,241,236,0.22)] px-3.5 text-[#F4F1EC] transition-colors hover:border-[#F4F1EC] hover:bg-[#F4F1EC] hover:text-[#100F0E]"
              >
                {id ? 'Detail' : 'Details'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ locale, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilterGroup>('all');
  const reducedMotion = useReducedMotion();
  const id = locale === 'id';

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const firstRow = filter === 'all' ? visibleProjects.slice(0, 3) : visibleProjects;
  const secondRow = filter === 'all' ? visibleProjects.slice(3) : [];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#0C0B0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered monumental header (mirroring EDICIONES rhythm) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2
            id="projects-heading"
            className="text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#F4F1EC] sm:text-5xl"
          >
            {id ? 'Proyek Pilihan' : 'Selected Works'}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-[#B0AAA0] sm:text-base">
            {id
              ? 'Lima aplikasi web dan sistem AI yang sudah berjalan dan bisa dicek langsung lewat demo maupun kode sumbernya.'
              : 'Five shipped web apps and AI systems you can inspect directly through live demos or source code.'}
          </p>

          <div
            role="group"
            aria-label={id ? 'Filter proyek' : 'Filter projects'}
            className="mt-7 flex shrink-0 items-center gap-7 border-b border-[rgba(244,241,236,0.12)]"
          >
            {FILTERS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.id)}
                  className={`relative min-h-[44px] whitespace-nowrap pb-2.5 text-sm font-medium transition-colors ${
                    active ? 'text-[#F4F1EC]' : 'text-[#9E978D] hover:text-[#F4F1EC]'
                  }`}
                >
                  {opt.label[locale]}
                  {active && (
                    <motion.span
                      layoutId="projects-tab-line"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#C9A96E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 1: symmetric 3-column poster deck on desktop */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            filter === 'ai'
              ? 'mx-auto max-w-4xl md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {firstRow.map((project) => (
            <PosterCard
              key={project.id}
              project={project}
              locale={locale}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

        {/* Row 2 (All view): balanced 2-column centered pair */}
        {secondRow.length > 0 && (
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {secondRow.map((project) => (
              <PosterCard
                key={project.id}
                project={project}
                locale={locale}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
