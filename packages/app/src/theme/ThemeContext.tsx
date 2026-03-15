import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  ThemeProvider as DSThemeProvider,
  getThemePalette,
  getThemeFont,
  type Theme,
  type ThemeMode,
} from '@truemeds/design-system';

type ThemeContextValue = {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('light');

  const theme = useMemo<Theme>(() => ({
    palette: getThemePalette(mode),
    font: getThemeFont(),
  }), [mode]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setModeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, mode, setMode, toggleTheme }),
    [theme, mode, setMode, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <DSThemeProvider theme={theme}>{children}</DSThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within AppThemeProvider');
  return ctx;
}
