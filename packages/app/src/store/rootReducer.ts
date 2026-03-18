import { combineReducers } from '@reduxjs/toolkit';
import productsReducer from './products-store/products-store.reducers';
import navigationReducer from './navigation-store/navigation-store.reducers';
import { homeReducer } from '../screens/home';
import { productDetailReducer } from '../screens/product-detail';
import { cartReducer } from '../screens/cart';
import { authReducer } from '../screens/auth';
import { checkoutReducer } from '../screens/checkout';
import { wishlistReducer } from '../screens/wishlist';
import { paymentReducer } from '../screens/payment';
import { productCardReducer } from '../molecules/product-card';
import { addToCartButtonReducer } from '../molecules/add-to-cart-button';
import { baseApi } from './api/baseApi';

export const rootReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer,
  products: productsReducer,
  checkout: checkoutReducer,
  wishlist: wishlistReducer,
  navigation: navigationReducer,
  home: homeReducer,
  payment: paymentReducer,
  productDetail: productDetailReducer,
  productCard: productCardReducer,
  addToCartButton: addToCartButtonReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
