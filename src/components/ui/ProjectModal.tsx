import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_LINKS,
  PROJECTS,
  isPlaceholderLink,
  type Locale,
  type ProjectItem,
} from '../../data/portfolio';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onSelectProject: (next: ProjectItem) => void;
}

export function ProjectModal({ project, locale, onClose, onSelectProject }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useFocusTrap({
    active: Boolean(project),
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const hasGithub = !isPlaceholderLink(project.links.github);
  const hasDemo = !isPlaceholderLink(project.links.demo);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0907]/82 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        key={project.id}
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="overscroll-contain relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-[rgba(245,240,230,0.18)] bg-[#110E0B] text-[#F5F0E6] shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(245,240,230,0.12)] bg-[#110E0B]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <p className="tabular-nums font-medium text-[11px] uppercase tracking-[0.18em] text-[#B6ADA0]">
            <span className="text-[#D4AF6E]">/ {project.index}</span> · {project.category}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={locale === 'id' ? 'Tutup detail proyek' : 'Close project detail'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,240,230,0.18)] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#D4AF6E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div>
            <p className="inline-block border border-[rgba(212,175,110,0.35)] bg-[#181410] px-2.5 py-1 font-medium text-[10px] uppercase tracking-[0.14em] text-[#E5C890]">
              {project.impactLabel[locale]}
            </p>
            <h2
              id="case-study-modal-title"
              translate="no"
              className="mt-3 text-balance text-2xl font-bold tracking-[-0.025em] leading-[1.12] sm:text-3xl text-[#F5F0E6] sm:text-4xl"
            >
              {project.name}
            </h2>
            <p className="mt-1.5 font-medium text-[11px] uppercase tracking-[0.18em] text-[#D4AF6E]">
              {project.role}
            </p>
            <p className="mt-4 text-pretty text-[14.5px] leading-[1.7] text-[#B6ADA0]">
              {project.summary[locale]}
            </p>
          </div>

          {project.image && (
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={1200}
              height={750}
              loading="lazy"
              className="w-full border border-[rgba(245,240,230,0.12)]"
            />
          )}

          <div className="border-t border-[rgba(245,240,230,0.12)] pt-5">
            <h3 className="font-medium text-[10.5px] uppercase tracking-[0.2em] text-[#D4AF6E]">
              / {locale === 'id' ? 'Ruang Lingkup Teknis' : 'Technical Scope'}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.scope[locale].map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#F5F0E6]/90">
                  <span aria-hidden="true" className="mt-2 h-1 w-2 shrink-0 bg-[#D4AF6E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-[10.5px] uppercase tracking-[0.2em] text-[#B6ADA0]">
              Tech Stack
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2" translate="no">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[rgba(245,240,230,0.16)] bg-[#181410] px-3 py-1.5 font-medium text-[11px] text-[#F5F0E6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(245,240,230,0.12)] pt-5">
            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/65 px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em]"
              >
                <span>{locale === 'id' ? 'Kode di GitHub' : 'Code on GitHub'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {hasDemo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.2)] px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
              >
                <span>{project.links.demoLabel[locale]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {!hasGithub && !hasDemo && (
              <p className="text-sm leading-relaxed text-[#B6ADA0]">
                {locale === 'id'
                  ? 'Kode dan demo proyek ini belum dipublikasikan. '
                  : 'Code and demo for this project are not public yet. '}
                <a
                  href={`mailto:${PORTFOLIO_LINKS.email}?subject=${encodeURIComponent(`Tanya proyek ${project.name}`)}`}
                  className="font-medium text-[#D4AF6E] underline underline-offset-4"
                >
                  {locale === 'id' ? 'Minta lewat email' : 'Ask by email'}
                </a>
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(245,240,230,0.12)] pt-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              translate="no"
              className="tabular-nums inline-flex min-h-[44px] items-center gap-2 font-medium text-[10.5px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#D4AF6E]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-[140px] sm:max-w-none">
                {prevProject.index} {prevProject.name}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              translate="no"
              className="tabular-nums inline-flex min-h-[44px] items-center gap-2 font-medium text-[10.5px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#D4AF6E]"
            >
              <span className="truncate max-w-[140px] sm:max-w-none">
                {nextProject.index} {nextProject.name}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
