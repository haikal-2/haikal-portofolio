'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_LINKS, PROFILE } from '@/data/portfolio';
import { BrandMark } from '@/components/ui/BrandMark';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-line bg-bg/92 backdrop-blur-md'
          : 'border-transparent bg-bg/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-ink transition-opacity hover:opacity-80"
        >
          <BrandMark size={22} className="text-ink" />
          <span className="text-sm font-semibold tracking-[-0.01em]">{PROFILE.shortName}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={PORTFOLIO_LINKS.cvPdf}
            download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
            className="hidden min-h-[40px] items-center rounded-md bg-ink px-3.5 text-xs font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink sm:inline-flex"
          >
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-line bg-bg px-5 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-ink-secondary transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={PORTFOLIO_LINKS.cvPdf}
            download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-ink px-4 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
          >
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
