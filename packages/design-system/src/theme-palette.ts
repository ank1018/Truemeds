import { themeTokens } from './theme-tokens';
import type { ThemeMode } from './theme-tokens';

/** Palette shape: semantic colors + spacing + radius. */
export type ThemePalette = {
  header: string;
  title: string;
  subTitle: string;
  headline1: string;
  sale: string;
  outOfStock: string;
  success: string;
  error: string;
  primary: string;
  primaryHover: string;
  background: string;
  surface: string;
  spacing: typeof themeTokens.spacing;
  radius: typeof themeTokens.radius;
};

export function getThemePalette(mode: ThemeMode = 'light'): ThemePalette {
  const semantic = mode === 'dark' ? themeTokens.semanticDark : themeTokens.semanticLight;
  return {
    ...semantic,
    spacing: themeTokens.spacing,
    radius: themeTokens.radius,
  };
}
