import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../../atoms';

export function CategoryView() {
  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        Category
      </Text>
      <Text variant="body">Browse by category. (Placeholder)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
});
