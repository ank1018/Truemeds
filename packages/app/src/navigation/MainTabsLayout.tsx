import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TabBar } from './TabBar';

type MainTabsLayoutProps = {
  children: React.ReactNode;
};

/**
 * Wraps tab screen content with the bottom tab bar.
 * Used when current flow is one of HOME, CATEGORY, MY_ORDERS, ACCOUNT.
 */
export function MainTabsLayout({ children }: MainTabsLayoutProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <TabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
});
