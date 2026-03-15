import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState, CartItem } from './cart.types';

const initialState: CartState = {
  items: [],
  itemCount: 0,
};

const cartReducers = {
  addItem: (
    state: CartState,
    action: PayloadAction<{ productId: string; quantity?: number; title?: string; price?: number }>
  ) => {
    const { productId, quantity = 1, title, price } = action.payload;
    const existing = state.items.find((i) => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.items.push({ productId, quantity, title, price });
    }
    state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  },
  removeItem: (state: CartState, action: PayloadAction<string>) => {
    const id = action.payload;
    state.items = state.items.filter((i) => i.productId !== id);
    state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  },
  setItemCount: (state: CartState, action: PayloadAction<number>) => {
    state.itemCount = action.payload;
  },
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: cartReducers,
});

export const { addItem, removeItem, setItemCount } = cartSlice.actions;
export default cartSlice.reducer;
