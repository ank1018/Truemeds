import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductDetailState } from './product-detail.types';

const initialState: ProductDetailState = {
  selectedId: null,
};

const productDetailReducers = {
  setSelectedId: (state: ProductDetailState, action: PayloadAction<string | null>) => {
    state.selectedId = action.payload;
  },
};

const productDetailSlice = createSlice({
  name: 'productDetail',
  initialState,
  reducers: productDetailReducers,
});

export const { setSelectedId } = productDetailSlice.actions;
export default productDetailSlice.reducer;
