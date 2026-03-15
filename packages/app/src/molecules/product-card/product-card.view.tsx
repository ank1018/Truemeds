import React from 'react';
import { useDispatch } from 'react-redux';
import { Button, Card, Text } from '../../atoms';
import { addToCartThunk } from '../../screens/cart';
import { toggleWishlistThunk } from '../../screens/wishlist';
import type { AppDispatch } from '../../store/store.types';
import type { Product } from '../../store/products-store/products-store.types';

type ProductCardViewProps = {
  product: Product;
};

export function ProductCardView({ product }: ProductCardViewProps) {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    dispatch(addToCartThunk({ productId: product.id, title: product.title, price: product.price }));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlistThunk(product.id));
  };

  return (
    <Card>
      <Text variant="title">{product.title}</Text>
      {product.price != null && <Text variant="caption">₹{product.price}</Text>}
      <Button title="Add to cart" onPress={handleAddToCart} />
      <Button title="Wishlist" onPress={handleToggleWishlist} variant="secondary" />
    </Card>
  );
}
