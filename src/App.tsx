import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { Preloader } from './components/ui/Preloader';
import { HeroCinematic } from './sections/HeroCinematic';
import { MetricsPortalBand } from './sections/MetricsPortalBand';
import { PillarShowcase } from './sections/PillarShowcase';
import { WorksShowcase } from './sections/WorksShowcase';
import { CredentialsCarousel } from './sections/CredentialsCarousel';
import { FooterConnect } from './sections/FooterConnect';
import { ProjectModal } from './components/ui/ProjectModal';
import { RecruiterQuickModal } from './components/ui/RecruiterQuickModal';
import { Toast, type ToastMessage, type ToastTone } from './components/ui/Toast';
import {
  PORTFOLIO_LINKS,
  PROJECTS,
  type Locale,
  type ProjectId,
  type ProjectItem,
} from './data/portfolio';
import { copyTextWithFallback } from './utils/clipboard';

export function App() {
  const [locale, setLocale] = useState<Locale>('id');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  const anyModalOpen = Boolean(activeProject) || recruiterModalOpen;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    pageRef.current?.toggleAttribute('inert', anyModalOpen);
  }, [anyModalOpen]);

  const notify = useCallback((title: string, description: string, tone: ToastTone = 'info') => {
    setToast({ id: Date.now(), title, description, tone });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const copied = await copyTextWithFallback(PORTFOLIO_LINKS.email);
    if (!copied) {
      notify(
        locale === 'id' ? 'Gagal menyalin email' : 'Copy failed',
        locale === 'id'
          ? `Salin manual: ${PORTFOLIO_LINKS.email}`
          : `Copy manually: ${PORTFOLIO_LINKS.email}`,
        'error'
      );
      return;
    }
    notify(
      locale === 'id' ? 'Email disalin' : 'Email copied',
      PORTFOLIO_LINKS.email,
      'success'
    );
  }, [locale, notify]);

  const handleSelectProjectById = useCallback((projectId: ProjectId) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setActiveProject(found);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll paused={anyModalOpen}>
        <div aria-hidden="true" className="film-grain-overlay" />
        <Preloader />

        <div ref={pageRef}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#D4AF6E] focus:bg-[#0B0907] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F5F0E6]"
          >
            {locale === 'id' ? 'Langsung ke konten utama' : 'Skip to main content'}
          </a>

          <Navbar
            locale={locale}
            onLocaleChange={setLocale}
            onOpenRecruiterMode={() => setRecruiterModalOpen(true)}
          />

          <main id="main-content">
            <HeroCinematic locale={locale} />
            <MetricsPortalBand locale={locale} />
            <PillarShowcase
              locale={locale}
              onOpenRecruiterMode={() => setRecruiterModalOpen(true)}
            />
            <WorksShowcase locale={locale} onSelectProject={setActiveProject} />
            <CredentialsCarousel locale={locale} />
          </main>

          <FooterConnect
            locale={locale}
            onCopyEmail={handleCopyEmail}
            onOpenRecruiterMode={() => setRecruiterModalOpen(true)}
            onNotify={notify}
          />
        </div>

        <ProjectModal
          project={activeProject}
          locale={locale}
          onClose={() => setActiveProject(null)}
          onSelectProject={setActiveProject}
        />

        <RecruiterQuickModal
          open={recruiterModalOpen}
          locale={locale}
          onClose={() => setRecruiterModalOpen(false)}
          onCopyEmail={handleCopyEmail}
          onSelectProject={handleSelectProjectById}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
