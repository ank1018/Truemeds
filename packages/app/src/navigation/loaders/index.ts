/**
 * Feature-based screen loaders. Add new flow states in flow-state.ts and register their loader here.
 * Each loader file keeps navigation split by feature and enables Metro code-splitting.
 */
import type { FlowState } from '../flow-state';
import type { ComponentType } from 'react';
import { criticalScreens } from './critical';
import { getCartScreen, getCheckoutScreen, getPaymentScreen, getProductDetailScreen } from './shop';
import { getWishlistScreen } from './account';

export type ScreenLoader = () => ComponentType<object>;

const loaders: Partial<Record<FlowState, ScreenLoader>> = {
  ...criticalScreens,
  PRODUCT_DETAIL: getProductDetailScreen,
  CART: getCartScreen,
  CHECKOUT: getCheckoutScreen,
  PAYMENT: getPaymentScreen,
  WISHLIST: getWishlistScreen,
};

/** Lazy getter: loads screen module on first access. */
export function getScreenComponent(flowState: FlowState): ComponentType<object> | undefined {
  const loader = loaders[flowState];
  if (!loader) return undefined;
  return loader();
}

export { criticalScreens } from './critical';
