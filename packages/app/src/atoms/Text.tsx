import React from 'react';
import { Text as RNText, StyleSheet, TextStyle } from 'react-native';

type TextProps = {
  children: React.ReactNode;
  style?: TextStyle;
  variant?: 'body' | 'title' | 'caption';
};

export function Text({ children, style, variant = 'body' }: TextProps) {
  return <RNText style={[styles.base, variant === 'title' && styles.title, variant === 'caption' && styles.caption, style]}>{children}</RNText>;
}

const styles = StyleSheet.create({
  base: { fontSize: 16, color: '#374151' },
  title: { fontSize: 18, fontWeight: '600', color: '#111827' },
  caption: { fontSize: 14, color: '#6b7280' },
});
