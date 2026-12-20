import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_LINKS, PROFILE, type Locale } from '../../data/portfolio';
import { BrandMark } from '../ui/BrandMark';
import { scrollToSection } from './SmoothScroll';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onOpenRecruiterMode: () => void;
}

export function Navbar({ locale, onLocaleChange, onOpenRecruiterMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[rgba(245,240,230,0.14)] bg-[#0B0907]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0B0907]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Monogram "H" */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen
                ? locale === 'id'
                  ? 'Tutup menu'
                  : 'Close menu'
                : locale === 'id'
                  ? 'Buka menu'
                  : 'Open menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,240,230,0.18)] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('hero');
            }}
            aria-label={`${PROFILE.fullName}, ${locale === 'id' ? 'kembali ke atas' : 'back to top'}`}
            className="group inline-flex min-h-[44px] items-center gap-2.5 px-1 text-[#F5F0E6] transition-opacity duration-200 hover:opacity-80"
          >
            <BrandMark
              size={28}
              className="text-[#F5F0E6] transition-colors duration-200 group-hover:text-[#E5C890]"
            />
            <span className="hidden font-medium text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0E6]/90 sm:inline">
              {PROFILE.brandName}
            </span>
          </a>
        </div>

        {/* Center: Uppercase Wide-Tracked Navigation with animated hairline */}
        <nav
          aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative inline-flex min-h-[44px] items-center px-3.5 font-medium text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  isActive ? 'text-[#F5F0E6]' : 'text-[#B6ADA0] hover:text-[#F5F0E6]'
                }`}
              >
                <span>{item.label[locale]}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-rule"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-2 h-px bg-[#D4AF6E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Locale toggle, quick socials & ghost Quick CV trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={locale === 'id' ? 'Pilihan bahasa' : 'Language selector'}
            className="inline-flex items-center border border-[rgba(245,240,230,0.16)] bg-[#0B0907]/60 p-0.5"
          >
            {(['id', 'en'] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  aria-pressed={active}
                  className={`min-h-[38px] min-w-[34px] px-2 font-medium text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'bg-[#F5F0E6] font-semibold text-[#0B0907]'
                      : 'text-[#B6ADA0] hover:text-[#F5F0E6]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <a
            href={PORTFOLIO_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-10 w-10 items-center justify-center text-[#B6ADA0] transition-colors hover:text-[#F5F0E6] xl:inline-flex"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden h-10 w-10 items-center justify-center text-[#B6ADA0] transition-colors hover:text-[#F5F0E6] xl:inline-flex"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenRecruiterMode}
            className="btn-ghost-editorial inline-flex min-h-[42px] items-center gap-2 px-3 py-1.5 font-medium text-[10.5px] font-medium uppercase tracking-[0.16em] sm:px-3.5"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === 'id' ? 'CV Ringkas' : 'Quick CV'}
            </span>
            <span className="sm:hidden">CV</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={locale === 'id' ? 'Menu seluler' : 'Mobile navigation'}
          className="border-t border-[rgba(245,240,230,0.14)] bg-[#0B0907]/96 px-4 pb-5 pt-2 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[rgba(245,240,230,0.1)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[48px] items-center justify-between font-medium text-xs uppercase tracking-[0.2em] ${
                      isActive ? 'text-[#D4AF6E]' : 'text-[#F5F0E6]'
                    }`}
                  >
                    <span>{item.label[locale]}</span>
                    {isActive && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#D4AF6E]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-[rgba(245,240,230,0.1)] pt-4">
            <a
              href={PORTFOLIO_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#B6ADA0] hover:text-[#F5F0E6]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#B6ADA0] hover:text-[#F5F0E6]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
