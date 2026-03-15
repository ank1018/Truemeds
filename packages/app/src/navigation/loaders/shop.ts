/**
 * Shop flow screens – lazy loaded on first navigation.
 * Metro inline requires: each require() runs only when this loader is called.
 */
import type { ComponentType } from 'react';

export function getProductDetailScreen(): ComponentType<object> {
  return require('../../screens/product-detail').ProductDetailView as ComponentType<object>;
}

export function getCartScreen(): ComponentType<object> {
  return require('../../screens/cart').CartView as ComponentType<object>;
}

export function getCheckoutScreen(): ComponentType<object> {
  return require('../../screens/checkout').CheckoutView as ComponentType<object>;
}

export function getPaymentScreen(): ComponentType<object> {
  return require('../../screens/payment').PaymentView as ComponentType<object>;
}
