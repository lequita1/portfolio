import { useCallback, useMemo, useState } from 'react';
import { PROJECTS } from '../models/portfolioData';

export function useStageViewModel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [inspectorMode, setInspectorMode] = useState('flow'); // 'flow' | 'stack' | 'notes'
  const [modalProjectId, setModalProjectId] = useState(null);

  const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

  const modalProject = useMemo(
    () => (modalProjectId ? PROJECTS.find((p) => p.id === modalProjectId) || null : null),
    [modalProjectId]
  );

  const selectProject = useCallback((id) => {
    setActiveIndex((prev) => {
      const idx = PROJECTS.findIndex((p) => p.id === id);
      if (idx === -1 || idx === prev) return prev;
      setDirection(idx > prev ? 1 : -1);
      return idx;
    });
  }, []);

  const nextProject = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
  }, []);

  const prevProject = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  }, []);

  const openCaseStudy = useCallback((id) => {
    setModalProjectId(id);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setModalProjectId(null);
  }, []);

  return {
    projects: PROJECTS,
    activeProject,
    activeIndex,
    direction,
    totalProjects: PROJECTS.length,
    inspectorMode,
    modalProject,
    selectProject,
    nextProject,
    prevProject,
    setInspectorMode,
    openCaseStudy,
    closeCaseStudy,
  };
}
