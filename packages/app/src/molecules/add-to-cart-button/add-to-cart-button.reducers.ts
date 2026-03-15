import { createSlice } from '@reduxjs/toolkit';
import type { AddToCartButtonState } from './add-to-cart-button.types';

const initialState: AddToCartButtonState = {};

const addToCartButtonReducers = {};

const addToCartButtonSlice = createSlice({
  name: 'addToCartButton',
  initialState,
  reducers: addToCartButtonReducers,
});

export default addToCartButtonSlice.reducer;
