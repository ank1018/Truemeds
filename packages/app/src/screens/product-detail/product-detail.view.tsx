import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Text } from '../../atoms';
import { AddToCartButton } from '../../molecules';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';
import type { RootState } from '../../store';

export function ProductDetailView() {
  const dispatch = useDispatch();
  const selectedId = useSelector((s: RootState) => s.productDetail.selectedId);
  const product = selectedId
    ? useSelector((s: RootState) => s.products.byId[selectedId])
    : null;

  const goBack = () => dispatch(navigate({ flowState: 'HOME', navType: 'POP' }));

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>{product?.title ?? 'Product'}</Text>
      {product?.price != null && <Text style={styles.price}>₹{product.price}</Text>}
      {product && <AddToCartButton productId={product.id} title={product.title} price={product.price} />}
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
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    marginBottom: 24,
  },
});
