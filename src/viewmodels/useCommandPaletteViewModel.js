import { useCallback, useEffect, useMemo, useState } from 'react';
import { NAV_ITEMS, PROJECTS } from '../models/portfolioData';

export function useCommandPaletteViewModel({ onSelectProject, onOpenCaseStudy, onToggleTheme, onCopyEmail }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const items = useMemo(() => {
    const navCommands = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      hint: 'Section',
      action: () => {
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectCommands = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: p.stack.join(' · '),
      action: () => {
        onSelectProject(p.id);
        onOpenCaseStudy(p.id);
      },
    }));

    const quickCommands = [
      { id: 'act-theme', label: 'Toggle Dark / Light theme', hint: 'Theme', action: onToggleTheme },
      { id: 'act-email', label: 'Copy email address', hint: 'quitalouie3@gmail.com', action: onCopyEmail },
    ];

    const all = [...projectCommands, ...navCommands, ...quickCommands];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (cmd) => cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)
    );
  }, [query, onSelectProject, onOpenCaseStudy, onToggleTheme, onCopyEmail]);

  return { isOpen, query, items, setQuery, open, close };
}
