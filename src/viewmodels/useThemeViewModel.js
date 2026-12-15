import { useCallback, useEffect, useState } from 'react';
import { applyDocumentTheme, getInitialTheme } from '../services/themeService';

export function useThemeViewModel() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
