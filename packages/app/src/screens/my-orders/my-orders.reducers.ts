import { createSlice } from '@reduxjs/toolkit';
import type { MyOrdersState } from './my-orders.types';

const initialState: MyOrdersState = {};

const myOrdersReducers = {};

const myOrdersSlice = createSlice({
  name: 'myOrders',
  initialState,
  reducers: myOrdersReducers,
});

export default myOrdersSlice.reducer;
