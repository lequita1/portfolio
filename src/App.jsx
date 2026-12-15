import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from './models/portfolioData';
import { copyText } from './services/clipboardService';
import { createHeroFieldEngine } from './services/heroFieldEngine';
import { useThemeViewModel } from './viewmodels/useThemeViewModel';
import { useToastViewModel } from './viewmodels/useToastViewModel';
import { useStageViewModel } from './viewmodels/useStageViewModel';
import { useLabViewModel } from './viewmodels/useLabViewModel';
import { useCommandPaletteViewModel } from './viewmodels/useCommandPaletteViewModel';
import { HeaderNavView } from './views/HeaderNavView';
import { HeroSectionView } from './views/HeroSectionView';
import { ProjectsSectionView } from './views/ProjectsSectionView';
import { LabAndPillarsView } from './views/LabAndPillarsView';
import { SkillsAndPracticeView } from './views/SkillsAndPracticeView';
import { FooterBentoView } from './views/FooterBentoView';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef(null);
  const heroCanvasRef = useRef(null);
  const heroEngineRef = useRef(null);
  const cursorLayerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const { theme, toggleTheme } = useThemeViewModel();
  const { message: toastMessage, showToast } = useToastViewModel();
  const stage = useStageViewModel();
  const lab = useLabViewModel();

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      setCopied(true);
      showToast(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 2200);
    } else {
      showToast(`Email: ${PROFILE.email}`);
    }
  }, [showToast]);

  const palette = useCommandPaletteViewModel({
    onSelectProject: stage.selectProject,
    onOpenCaseStudy: stage.openCaseStudy,
    onToggleTheme: toggleTheme,
    onCopyEmail: handleCopyEmail,
  });

  useEffect(() => {
    if (!heroCanvasRef.current) return undefined;
    const engine = createHeroFieldEngine(heroCanvasRef.current, () => document.documentElement.dataset.theme || 'dark');
    heroEngineRef.current = engine;
    return () => {
      engine.destroy();
      heroEngineRef.current = null;
    };
  }, []);

  useEffect(() => {
    heroEngineRef.current?.syncTheme();
  }, [theme]);

  useEffect(() => {
    const el = cursorLayerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let nextX = '50%';
    let nextY = '20%';
    function onMove(e) {
      nextX = `${e.clientX}px`;
      nextY = `${e.clientY}px`;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.setProperty('--cursor-x', nextX);
          el.style.setProperty('--cursor-y', nextY);
          raf = 0;
        });
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-hero-enter]', {
          y: 14,
          duration: 0.48,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
          const items = group.querySelectorAll('[data-stagger-item]');
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.045,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 95%',
                once: true,
              },
            }
          );
        });
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div id="top" ref={rootRef} className="relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--btn-bg)] focus:text-[var(--btn-fg)]"
      >
        Skip to content
      </a>

      <div
        ref={cursorLayerRef}
        className="cursor-ambient pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
      <canvas
        ref={heroCanvasRef}
        className="pointer-events-none fixed top-0 left-0 w-full h-[540px] z-0"
        aria-hidden="true"
      />

      <HeaderNavView theme={theme} onToggleTheme={toggleTheme} onOpenPalette={palette.open} />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6">
        <main id="main-content">
          <HeroSectionView
            projects={stage.projects}
            activeProjectId={stage.activeProject.id}
            onSelectProject={stage.selectProject}
          />
          <div className="section-divider" aria-hidden="true" />

          <ProjectsSectionView
            projects={stage.projects}
            activeProject={stage.activeProject}
            activeIndex={stage.activeIndex}
            direction={stage.direction}
            totalProjects={stage.totalProjects}
            inspectorMode={stage.inspectorMode}
            onSelectProject={stage.selectProject}
            onPrevProject={stage.prevProject}
            onNextProject={stage.nextProject}
            onChangeMode={stage.setInspectorMode}
            onOpenCaseStudy={stage.openCaseStudy}
          />
          <div className="section-divider" aria-hidden="true" />

          <LabAndPillarsView lab={lab} />
          <div className="section-divider" aria-hidden="true" />

          <SkillsAndPracticeView />
          <div className="section-divider" aria-hidden="true" />
        </main>

        <FooterBentoView copied={copied} onCopyEmail={handleCopyEmail} />
      </div>

      <CaseStudyModal project={stage.modalProject} onClose={stage.closeCaseStudy} />

      <CommandPalette
        isOpen={palette.isOpen}
        query={palette.query}
        items={palette.items}
        onQueryChange={palette.setQuery}
        onClose={palette.close}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[var(--surface-1)] border border-[var(--accent-border)] text-xs font-medium shadow-2xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
