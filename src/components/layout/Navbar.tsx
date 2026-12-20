import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type Locale } from '../../data/portfolio';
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
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveSection('');
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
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
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[rgba(244,241,236,0.1)] bg-[#100F0E]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('hero');
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[#F4F1EC] transition-opacity hover:opacity-80"
        >
          <BrandMark size={24} className="text-[#F4F1EC]" />
          <span className="text-sm font-semibold tracking-[-0.01em]">{PROFILE.shortName}</span>
        </a>

        <nav
          aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}
          className="hidden items-center gap-7 md:flex"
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
                className={`text-sm font-medium transition-colors ${
                  isActive ? 'text-[#F4F1EC]' : 'text-[#B0AAA0] hover:text-[#F4F1EC]'
                }`}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={locale === 'id' ? 'Pilihan bahasa' : 'Language selector'}
            className="flex items-center gap-1 text-xs font-medium"
          >
            {(['id', 'en'] as const).map((code, idx) => {
              const active = locale === code;
              return (
                <span key={code} className="inline-flex items-center">
                  {idx === 1 && <span className="mr-1 text-[#9E978D]" aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    aria-pressed={active}
                    className={`min-h-[40px] px-1 uppercase transition-colors ${
                      active ? 'text-[#F4F1EC]' : 'text-[#9E978D] hover:text-[#F4F1EC]'
                    }`}
                  >
                    {code}
                  </button>
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenRecruiterMode}
            className="hidden min-h-[40px] rounded-md bg-[#F4F1EC] px-3.5 text-xs font-semibold text-[#100F0E] transition-colors hover:bg-[#C9A96E] sm:inline-flex sm:items-center"
          >
            {locale === 'id' ? 'Ringkasan CV' : 'Quick CV'}
          </button>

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
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#F4F1EC] transition-colors hover:bg-[#1E1B18] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={locale === 'id' ? 'Menu seluler' : 'Mobile navigation'}
          className="border-t border-[rgba(244,241,236,0.1)] bg-[#100F0E] px-5 pb-5 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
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
                    className={`flex min-h-[48px] items-center text-base font-medium ${
                      isActive ? 'text-[#C9A96E]' : 'text-[#F4F1EC]'
                    }`}
                  >
                    {item.label[locale]}
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRecruiterMode();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#F4F1EC] px-4 text-sm font-semibold text-[#100F0E]"
              >
                {locale === 'id' ? 'Ringkasan CV' : 'Quick CV'}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
