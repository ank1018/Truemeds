/**
 * Account / profile flow screens – lazy loaded on first navigation.
 */
import type { ComponentType } from 'react';

export function getWishlistScreen(): ComponentType<object> {
  return require('../../screens/wishlist').WishlistView as ComponentType<object>;
}
