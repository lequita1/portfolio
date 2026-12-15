const THEME_KEY = 'luigi-portfolio-theme';

export function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage access can be restricted in privacy modes.
  }
  return 'dark';
}

export function applyDocumentTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.content = theme === 'light' ? '#f4f6f9' : '#040508';
  }
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage write errors cleanly.
  }
}
