import { createSlice } from '@reduxjs/toolkit';
import type { CategoryState } from './category.types';

const initialState: CategoryState = {};

const categoryReducers = {};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: categoryReducers,
});

export default categorySlice.reducer;
