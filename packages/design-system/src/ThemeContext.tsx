import React, { createContext, useContext, useMemo } from 'react';
import { getThemePalette, type ThemePalette } from './theme-palette';
import { getThemeFont, type ThemeFont } from './theme-font';

export type Theme = {
  palette: ThemePalette;
  font: ThemeFont;
};

const defaultTheme: Theme = {
  palette: getThemePalette('light'),
  font: getThemeFont(),
};

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children, theme = defaultTheme }: { children: React.ReactNode; theme?: Theme }) {
  const value = useMemo(() => theme, [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  return ctx ?? defaultTheme;
}

/**
 * Theme-aware colors only (convenience hook).
 */
export function useThemePalette(): ThemePalette {
  return useTheme().palette;
}

/**
 * Get palette for a given theme (for non-React usage, e.g. stylesheet factory).
 */
export function getColors(theme: Theme): Theme['palette'] {
  return theme.palette;
}
