import Link from 'next/link';
import { PORTFOLIO_LINKS, PROFILE } from '@/data/portfolio';
import { BrandMark } from '@/components/ui/BrandMark';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { ContactForm } from '@/components/ContactForm';

export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              Get in touch
            </h2>
            <p className="mt-4 max-w-[42ch] text-pretty text-base leading-[1.7] text-ink-secondary">
              {PROFILE.availability}
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_LINKS.email}`}
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {PORTFOLIO_LINKS.email}
                </a>
                <CopyEmailButton email={PORTFOLIO_LINKS.email} />
              </div>
              <p className="tabular-nums text-ink-secondary">{PORTFOLIO_LINKS.phoneDisplay}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-ink-secondary">
              <a
                href={PORTFOLIO_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={PORTFOLIO_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_LINKS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                WhatsApp
              </a>
              <a
                href={PORTFOLIO_LINKS.cvPdf}
                download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
                className="transition-colors hover:text-ink"
              >
                CV (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-ink-tertiary sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <BrandMark size={18} className="text-ink" />
            <span>© 2026 {PROFILE.fullName}</span>
          </div>
          <Link href="/#main-content" className="transition-colors hover:text-ink">
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
