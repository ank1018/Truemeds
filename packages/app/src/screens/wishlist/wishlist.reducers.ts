import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { WishlistState } from './wishlist.types';

const initialState: WishlistState = {
  productIds: [],
};

const wishlistReducers = {
  add: (state: WishlistState, action: PayloadAction<string>) => {
    if (!state.productIds.includes(action.payload)) {
      state.productIds.push(action.payload);
    }
  },
  remove: (state: WishlistState, action: PayloadAction<string>) => {
    state.productIds = state.productIds.filter((id) => id !== action.payload);
  },
  toggle: (state: WishlistState, action: PayloadAction<string>) => {
    const id = action.payload;
    const idx = state.productIds.indexOf(id);
    if (idx >= 0) state.productIds.splice(idx, 1);
    else state.productIds.push(id);
  },
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: wishlistReducers,
});

export const { add, remove, toggle } = wishlistSlice.actions;
export default wishlistSlice.reducer;
