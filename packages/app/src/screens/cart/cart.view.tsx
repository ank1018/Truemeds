import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Text } from '../../atoms';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';
import type { RootState } from '../../store';

export function CartView() {
  const dispatch = useDispatch();
  const items = useSelector((s: RootState) => s.cart.items);
  const itemCount = useSelector((s: RootState) => s.cart.itemCount);

  const goBack = () => dispatch(navigate({ flowState: 'HOME', navType: 'POP' }));

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>Cart</Text>
      <Text style={styles.count}>{itemCount} item(s)</Text>
      {items.length === 0 && <Text variant="caption" style={styles.empty}>Your cart is empty.</Text>}
      <Button title="Back" onPress={goBack} variant="secondary" />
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
    marginBottom: 8,
  },
  count: {
    fontSize: 16,
    marginBottom: 24,
  },
  empty: {
    color: '#6b7280',
    marginBottom: 24,
  },
});
