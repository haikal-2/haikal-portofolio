import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, ExternalLink, Phone, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  ORGANIZATIONS,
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

  const sectionLabel =
    'font-medium text-[10.5px] uppercase tracking-[0.2em] text-[#D4AF6E]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0907]/82 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="print-light overscroll-contain relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-[rgba(245,240,230,0.18)] bg-[#110E0B] text-[#F5F0E6] shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(245,240,230,0.12)] bg-[#110E0B]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <div>
            <p className={sectionLabel}>/ {locale === 'id' ? 'CV Ringkas' : 'Quick CV'}</p>
            <h2 id="recruiter-modal-title" className="mt-1 text-xl font-bold tracking-[-0.02em]">
              {PROFILE.fullName}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={locale === 'id' ? 'Tutup CV ringkas' : 'Close quick CV'}
            className="no-print inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,240,230,0.18)] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#D4AF6E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div className="grid gap-5 border-b border-[rgba(245,240,230,0.12)] pb-6 sm:grid-cols-2">
            <div>
              <p className={sectionLabel}>{locale === 'id' ? 'Kontak' : 'Contact'}</p>
              <p className="mt-2 text-sm font-medium text-[#F5F0E6]">{PROFILE.tagline}</p>
              <p className="mt-1 text-xs text-[#B6ADA0]">{PROFILE.location}</p>
              <p className="mt-2 font-medium text-xs text-[#E5C890]">{PORTFOLIO_LINKS.email}</p>
              <p className="mt-0.5 font-medium text-xs text-[#F5F0E6]">
                {PORTFOLIO_LINKS.phoneDisplay}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#B6ADA0]">
                {PROFILE.availability[locale]}
              </p>
            </div>
            <div>
              <p className={sectionLabel}>{locale === 'id' ? 'Pendidikan' : 'Education'}</p>
              <div className="mt-2 space-y-3">
                {EDUCATION_HISTORY.map((edu) => (
                  <div key={edu.institution}>
                    <p className="text-sm font-medium text-[#F5F0E6]">{edu.institution}</p>
                    <p className="text-xs text-[#B6ADA0]">
                      {edu.program[locale]} · {edu.period[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2.5">
            <a
              href={PORTFOLIO_LINKS.cvPdf}
              download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
              className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/65 px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Unduh CV (PDF)' : 'Download CV (PDF)'}</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.18)] px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Cetak Ringkasan' : 'Print Summary'}</span>
            </button>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.18)] px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Salin Email' : 'Copy Email'}</span>
            </button>
          </div>

          <div>
            <h3 className={sectionLabel}>
              / {locale === 'id' ? '5 Proyek Pilihan' : '5 Selected Projects'}
            </h3>
            <div className="mt-3 divide-y divide-[rgba(245,240,230,0.1)] border border-[rgba(245,240,230,0.12)] bg-[#181410]">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-xs text-[#D4AF6E]">{project.index}</span>
                      <span className="text-base font-bold tracking-[-0.01em] text-[#F5F0E6]">
                        {project.name}
                      </span>
                      <span className="font-medium text-[10.5px] text-[#B6ADA0]">
                        {project.role}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#B6ADA0]">
                      {project.summary[locale]}
                    </p>
                    <p className="font-medium text-[10.5px] text-[#E5C890]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handoffToProjectRef.current = true;
                      onClose();
                      onSelectProject(project.id);
                    }}
                    className="no-print inline-flex min-h-[42px] shrink-0 items-center justify-center border border-[rgba(245,240,230,0.2)] px-3.5 font-medium text-[10.5px] uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#D4AF6E]"
                  >
                    {locale === 'id' ? 'Detail' : 'Detail'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={sectionLabel}>
              / {locale === 'id' ? 'Keahlian Teknis' : 'Technical Skills'}
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((group) => (
                <div
                  key={group.title.en}
                  className="border border-[rgba(245,240,230,0.12)] bg-[#181410] p-3.5"
                >
                  <p className="font-medium text-[10.5px] uppercase tracking-[0.16em] text-[#D4AF6E]">
                    {group.title[locale]}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B6ADA0]">
                    {group.skills.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-[rgba(245,240,230,0.12)] bg-[#181410] p-4">
              <h3 className="font-medium text-[10.5px] uppercase tracking-[0.16em] text-[#D4AF6E]">
                {locale === 'id' ? 'Sertifikasi & Pelatihan' : 'Certifications & Training'}
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs text-[#B6ADA0]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.issuer}>
                    <span className="font-medium text-[#F5F0E6]">{cert.issuer}: </span>
                    {cert.items.join('; ')}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-[rgba(245,240,230,0.12)] bg-[#181410] p-4">
              <h3 className="font-medium text-[10.5px] uppercase tracking-[0.16em] text-[#D4AF6E]">
                {locale === 'id' ? 'Organisasi' : 'Organizations'}
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs text-[#B6ADA0]">
                {ORGANIZATIONS.map((org) => (
                  <li key={org.organization}>
                    <span className="font-medium text-[#F5F0E6]">
                      {org.role[locale]} ({org.period})
                    </span>
                    <span className="block text-[#B6ADA0]">{org.organization}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-4 border-t border-[rgba(245,240,230,0.12)] pt-4 text-xs">
            <a
              href={PORTFOLIO_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-[#B6ADA0] hover:text-[#D4AF6E]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-[#B6ADA0] hover:text-[#D4AF6E]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_LINKS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-[#B6ADA0] hover:text-[#D4AF6E]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
