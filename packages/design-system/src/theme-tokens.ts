import { globalTokens } from './global-tokens';

/** Semantic tokens for light theme. */
const lightSemantic = {
  header: globalTokens.color.gray900,
  title: globalTokens.color.gray900,
  subTitle: globalTokens.color.gray700,
  headline1: globalTokens.color.gray900,
  sale: globalTokens.color.red500,
  outOfStock: globalTokens.color.gray500,
  success: globalTokens.color.green500,
  error: globalTokens.color.red500,
  primary: globalTokens.color.blue500,
  primaryHover: globalTokens.color.blue600,
  background: globalTokens.color.white,
  surface: globalTokens.color.gray100,
} as const;

/** Semantic tokens for dark theme. */
const darkSemantic = {
  header: globalTokens.color.white,
  title: globalTokens.color.white,
  subTitle: globalTokens.color.gray200,
  headline1: globalTokens.color.white,
  sale: globalTokens.color.red500,
  outOfStock: globalTokens.color.gray500,
  success: globalTokens.color.green500,
  error: globalTokens.color.red500,
  primary: globalTokens.color.blue500,
  primaryHover: globalTokens.color.blue600,
  background: globalTokens.color.gray900,
  surface: globalTokens.color.gray700,
} as const;

export type ThemeMode = 'light' | 'dark';

export const themeTokens = {
  ...globalTokens,
  semantic: lightSemantic,
  semanticLight: lightSemantic,
  semanticDark: darkSemantic,
} as const;
