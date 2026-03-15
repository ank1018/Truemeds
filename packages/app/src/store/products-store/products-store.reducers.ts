import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductsState, Product } from './products-store.types';

const initialState: ProductsState = {
  byId: {},
  list: [],
  selectedId: null,
};

const productsReducers = {
  setProducts: (state: ProductsState, action: PayloadAction<Product[]>) => {
    state.byId = {};
    state.list = [];
    action.payload.forEach((p) => {
      state.byId[p.id] = p;
      state.list.push(p.id);
    });
  },
  setProduct: (state: ProductsState, action: PayloadAction<Product>) => {
    const p = action.payload;
    state.byId[p.id] = p;
    if (!state.list.includes(p.id)) state.list.push(p.id);
  },
  setSelectedId: (state: ProductsState, action: PayloadAction<string | null>) => {
    state.selectedId = action.payload;
  },
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: productsReducers,
});

export const { setProducts, setProduct, setSelectedId } = productsSlice.actions;
export default productsSlice.reducer;
