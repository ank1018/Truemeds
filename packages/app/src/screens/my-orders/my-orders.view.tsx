import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../../atoms';

export function MyOrdersView() {
  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        My Orders
      </Text>
      <Text variant="body">Your orders will appear here. (Placeholder)</Text>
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
