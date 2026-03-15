import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Text } from '../atoms';
import { navigate } from '../store/navigation-store/navigation-store.reducers';
import type { TabFlow } from './flow-state';

const TAB_CONFIG: { flow: TabFlow; label: string }[] = [
  { flow: 'HOME', label: 'Home' },
  { flow: 'CATEGORY', label: 'Category' },
  { flow: 'MY_ORDERS', label: 'My Orders' },
  { flow: 'ACCOUNT', label: 'Account' },
];

export function TabBar() {
  const dispatch = useDispatch();
  const current = useSelector((s: { navigation: { current: string } }) => s.navigation.current);

  return (
    <View style={styles.container}>
      {TAB_CONFIG.map(({ flow, label }) => {
        const isActive = current === flow;
        return (
          <TouchableOpacity
            key={flow}
            onPress={() => dispatch(navigate({ flowState: flow, navType: 'REPLACE' }))}
            style={[styles.tab, isActive && styles.tabActive]}
            activeOpacity={0.7}
          >
            <Text
              variant="body"
              style={[styles.label, isActive && styles.labelActive]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
    paddingBottom: 24,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabActive: {
    opacity: 1,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
  },
  labelActive: {
    color: '#2563eb',
    fontWeight: '600',
  },
});
