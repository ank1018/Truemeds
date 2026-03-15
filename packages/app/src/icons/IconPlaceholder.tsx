/**
 * Icons – SVG icon set.
 * Export React components or asset list for ui-components and screens.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

// Placeholder icon component; replace with actual SVG icons (e.g. react-native-svg)
export function IconPlaceholder({ size = 24 }: { size?: number }) {
  return <View style={[styles.box, { width: size, height: size }]} />;
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#666',
    borderRadius: 4,
  },
});
