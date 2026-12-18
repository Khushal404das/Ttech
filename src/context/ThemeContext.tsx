import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'ttech_appearance';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('light');

  function applyTheme(mode: Theme) {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(mode);
    root.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#040F21' : '#ffffff');
    setThemeState(mode);
  }

  const manual = React.useRef(false);
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      if (manual.current) return;
      let saved;
      try { saved = localStorage.getItem(THEME_STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
      applyTheme(saved === 'dark' || saved === 'light' ? saved : system.matches ? 'dark' : 'light');
    };
    sync();
    system.addEventListener('change', sync);
    return () => system.removeEventListener('change', sync);
  }, []);

  function setTheme(mode: Theme) {
    manual.current = true;
    applyTheme(mode);
    try { localStorage.setItem(THEME_STORAGE_KEY, mode); } catch { /* Keep session choice in memory. */ }
  }

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
