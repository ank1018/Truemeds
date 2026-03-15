import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import type { Theme } from './ThemeContext';

/**
 * Theme-aware stylesheet factory.
 * Usage: const styles = createStylesheet(theme => ({ ... }))
 */
export function createStylesheet<T extends Record<string, ViewStyle | TextStyle>>(
  factory: (theme: Theme) => T
): (theme: Theme) => T {
  return (theme: Theme) => StyleSheet.create(factory(theme));
}

/**
 * Alias for createStylesheet (FanUIStylesheet / FcStylesheetCreate).
 */
export const FcStylesheetCreate = createStylesheet;
