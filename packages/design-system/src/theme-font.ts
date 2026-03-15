export const FontFamily = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  headline1: 24,
} as const;

export type ThemeFont = {
  fontFamily: typeof FontFamily;
  fontWeight: typeof FontWeight;
  fontSize: typeof FontSize;
};

export function getThemeFont(): ThemeFont {
  return {
    fontFamily: FontFamily,
    fontWeight: FontWeight,
    fontSize: FontSize,
  };
}
