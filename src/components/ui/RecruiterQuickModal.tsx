import { useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  PORTFOLIO_LINKS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type Locale,
  type ProjectId,
} from '../../data/portfolio';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface RecruiterQuickModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onCopyEmail: () => void;
  onSelectProject: (projectId: ProjectId) => void;
}

export function RecruiterQuickModal({
  open,
  locale,
  onClose,
  onCopyEmail,
  onSelectProject,
}: RecruiterQuickModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const handoffToProjectRef = useRef(false);

  if (!open && handoffToProjectRef.current) {
    handoffToProjectRef.current = false;
  }

  useFocusTrap({
    active: open,
    containerRef: dialogRef,
    initialFocusRef: closeBtnRef,
    onClose,
    skipRestoreFocusRef: handoffToProjectRef,
  });

  if (!open) return null;

  const id = locale === 'id';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#100F0E]/82 p-3 backdrop-blur-xs sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="print-light overscroll-contain relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[rgba(244,241,236,0.12)] bg-[#171513] text-[#F4F1EC] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(244,241,236,0.08)] bg-[#171513]/95 px-5 py-4 backdrop-blur-xs sm:px-7">
          <div>
            <p className="text-xs font-medium text-[#9E978D]">
              {id ? 'Ringkasan CV' : 'CV Summary'}
            </p>
            <h2 id="recruiter-modal-title" className="mt-0.5 text-lg font-bold tracking-[-0.015em]">
              {PROFILE.fullName}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={id ? 'Tutup ringkasan CV' : 'Close CV summary'}
            className="no-print inline-flex h-10 w-10 items-center justify-center rounded-md text-[#B0AAA0] transition-colors hover:bg-[#24201C] hover:text-[#F4F1EC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-7 p-5 sm:p-7">
          <div className="grid gap-5 border-b border-[rgba(244,241,236,0.1)] pb-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-[#F4F1EC]">{PROFILE.role[locale]}</p>
              <p className="mt-1 text-sm text-[#B0AAA0]">{PROFILE.location}</p>
              <p className="mt-2 text-sm text-[#C9A96E]">{PORTFOLIO_LINKS.email}</p>
              <p className="tabular-nums text-sm text-[#B0AAA0]">{PORTFOLIO_LINKS.phoneDisplay}</p>
            </div>
            <div className="space-y-2.5">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={edu.institution}>
                  <p className="text-sm font-semibold text-[#F4F1EC]">{edu.institution}</p>
                  <p className="text-xs text-[#B0AAA0]">
                    {edu.program[locale]} · {edu.period[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-4 text-sm font-medium">
            <a
              href={PORTFOLIO_LINKS.cvPdf}
              download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#F4F1EC] px-5 text-[#100F0E] transition-colors hover:bg-[#C9A96E]"
            >
              {id ? 'Unduh PDF' : 'Download PDF'}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-4 hover:text-[#C9A96E]"
            >
              {id ? 'Cetak' : 'Print'}
            </button>
            <button
              type="button"
              onClick={onCopyEmail}
              className="min-h-[44px] text-[#B0AAA0] hover:text-[#F4F1EC]"
            >
              {id ? 'Salin email' : 'Copy email'}
            </button>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F1EC]">
              {id ? 'Proyek' : 'Projects'}
            </h3>
            <div className="mt-3 divide-y divide-[rgba(244,241,236,0.08)] border-y border-[rgba(244,241,236,0.08)]">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#F4F1EC]">
                      {project.name}{' '}
                      <span className="font-normal text-[#9E978D]">· {project.role}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B0AAA0]">
                      {project.stack.join(', ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handoffToProjectRef.current = true;
                      onClose();
                      onSelectProject(project.id);
                    }}
                    className="no-print min-h-[36px] shrink-0 self-start text-xs font-medium text-[#C9A96E] underline underline-offset-4 hover:text-[#F4F1EC]"
                  >
                    {id ? 'Detail' : 'Details'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F1EC]">
              {id ? 'Pengalaman' : 'Experience'}
            </h3>
            <div className="mt-3 divide-y divide-[rgba(244,241,236,0.08)] border-y border-[rgba(244,241,236,0.08)]">
              {EXPERIENCE_LIST.map((item) => (
                <div key={`${item.organization}-${item.period}`} className="py-3">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="font-medium text-[#F4F1EC]">{item.role[locale]}</span>
                    <span className="tabular-nums text-xs text-[#9E978D]">{item.period}</span>
                  </div>
                  <p className="text-xs text-[#B0AAA0]">{item.organization}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#F4F1EC]">
                {id ? 'Keahlian' : 'Skills'}
              </h3>
              <dl className="mt-3 space-y-2.5 text-xs">
                {SKILL_CATEGORIES.map((group) => (
                  <div key={group.title.en}>
                    <dt className="font-semibold text-[#C9A96E]">{group.title[locale]}</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#B0AAA0]">
                      {group.skills.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#F4F1EC]">
                {id ? 'Sertifikasi' : 'Certifications'}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#B0AAA0]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.issuer}>
                    <span className="font-semibold text-[#F4F1EC]">{cert.issuer}: </span>
                    {cert.items.join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
