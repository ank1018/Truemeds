import React from 'react';
import { useDispatch } from 'react-redux';
import { Button } from '../../atoms';
import { addToCartThunk } from '../../screens/cart';
import type { AppDispatch } from '../../store/store.types';

type AddToCartButtonViewProps = {
  productId: string;
  title?: string;
  price?: number;
  label?: string;
};

export function AddToCartButtonView({ productId, title, price, label = 'Add to cart' }: AddToCartButtonViewProps) {
  const dispatch = useDispatch<AppDispatch>();
  const onPress = () => dispatch(addToCartThunk({ productId, title, price }));
  return <Button title={label} onPress={onPress} />;
}
