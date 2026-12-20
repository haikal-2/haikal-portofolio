import { useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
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
  const id = locale === 'id';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#100F0E]/82 p-3 backdrop-blur-xs sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        key={project.id}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="overscroll-contain relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[rgba(244,241,236,0.12)] bg-[#171513] text-[#F4F1EC] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(244,241,236,0.08)] bg-[#171513]/95 px-5 py-4 backdrop-blur-xs sm:px-7">
          <p className="text-sm text-[#9E978D]">
            {project.category} · {project.year}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={id ? 'Tutup detail proyek' : 'Close project detail'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#B0AAA0] transition-colors hover:bg-[#24201C] hover:text-[#F4F1EC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div>
            <h2
              id="case-study-modal-title"
              className="text-2xl font-bold tracking-[-0.025em] text-[#F4F1EC] sm:text-3xl"
            >
              {project.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#C9A96E]">{project.role}</p>
            <p className="mt-4 text-pretty text-[15px] leading-[1.7] text-[#B0AAA0]">
              {project.summary[locale]}
            </p>
            {project.highlight && (
              <p className="mt-3 text-sm font-medium text-[#F4F1EC]">
                {project.highlight[locale]}
              </p>
            )}
          </div>

          <img
            src={project.image.src}
            alt={project.image.alt}
            width={960}
            height={600}
            className="aspect-[16/10] w-full rounded-lg bg-[#100F0E] object-cover object-top"
          />

          <div>
            <h3 className="text-sm font-semibold text-[#F4F1EC]">
              {id ? 'Ruang lingkup teknis' : 'Technical scope'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#B0AAA0]">
              {project.scope[locale].map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F1EC]">Tech stack</h3>
            <p className="mt-1.5 text-sm text-[#B0AAA0]">{project.stack.join(' · ')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-[rgba(244,241,236,0.1)] pt-5 text-sm font-medium">
            {hasDemo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#F4F1EC] px-5 text-[#100F0E] transition-colors hover:bg-[#C9A96E]"
              >
                {id ? 'Buka live demo' : 'Open live demo'}
              </a>
            )}
            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-4 transition-colors hover:text-[#C9A96E] hover:decoration-[#C9A96E]"
              >
                {id ? 'Lihat di GitHub' : 'View on GitHub'}
              </a>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(244,241,236,0.1)] pt-4 text-sm text-[#9E978D]">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="min-h-[40px] truncate text-left transition-colors hover:text-[#F4F1EC]"
            >
              ← {prevProject.name}
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="min-h-[40px] truncate text-right transition-colors hover:text-[#F4F1EC]"
            >
              {nextProject.name} →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
