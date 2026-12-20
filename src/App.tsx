import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { FooterContact } from './sections/FooterContact';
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
        <div ref={pageRef}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#F4F1EC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#100F0E]"
          >
            {locale === 'id' ? 'Langsung ke konten utama' : 'Skip to main content'}
          </a>

          <Navbar
            locale={locale}
            onLocaleChange={setLocale}
            onOpenRecruiterMode={() => setRecruiterModalOpen(true)}
          />

          <main id="main-content">
            <HeroSection locale={locale} />
            <AboutSection
              locale={locale}
              onOpenRecruiterMode={() => setRecruiterModalOpen(true)}
            />
            <ProjectsSection locale={locale} onSelectProject={setActiveProject} />
            <ExperienceSection locale={locale} />
          </main>

          <FooterContact
            locale={locale}
            onCopyEmail={handleCopyEmail}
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
