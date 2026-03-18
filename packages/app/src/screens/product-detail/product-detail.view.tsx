import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { Button, Text } from '../../atoms';
import { AddToCartButton } from '../../molecules';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';
import { useAppDispatch, useAppSelector, useGetProductQuery } from '../../store';
import type { RootStackParamList } from '../../navigation/types';

export function ProductDetailView() {
  const dispatch = useAppDispatch();
  const route = useRoute<RouteProp<RootStackParamList, 'ProductDetail'>>();
  const selectedId = useAppSelector((s) => s.productDetail.selectedId);
  const productId = route.params?.productId ?? selectedId ?? null;
  const { data: product, isLoading } = useGetProductQuery(productId ?? skipToken);

  const goBack = () => dispatch(navigate({ flowState: 'HOME', navType: 'POP' }));

  return (
    <View style={styles.container}>
      {isLoading && <Text style={styles.title}>Loading…</Text>}
      {!isLoading && (
        <>
          <Text variant="title" style={styles.title}>{product?.title ?? 'Product'}</Text>
          {product?.price != null && <Text style={styles.price}>₹{product.price}</Text>}
          {product && (
            <AddToCartButton
              productId={product.id}
              title={product.title}
              price={product.price ?? undefined}
            />
          )}
        </>
      )}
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
