import { createSlice } from '@reduxjs/toolkit';
import type { ProductCardState } from './product-card.types';

const initialState: ProductCardState = {};

const productCardReducers = {};

const productCardSlice = createSlice({
  name: 'productCard',
  initialState,
  reducers: productCardReducers,
});

export default productCardSlice.reducer;
