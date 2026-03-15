import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CheckoutState } from './checkout.types';

const initialState: CheckoutState = {
  step: 'cart',
  orderId: null,
};

const checkoutReducers = {
  setStep: (state: CheckoutState, action: PayloadAction<CheckoutState['step']>) => {
    state.step = action.payload;
  },
  setOrderId: (state: CheckoutState, action: PayloadAction<string | null>) => {
    state.orderId = action.payload;
  },
  reset: (state: CheckoutState) => {
    state.step = 'cart';
    state.orderId = null;
  },
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: checkoutReducers,
});

export const { setStep, setOrderId, reset } = checkoutSlice.actions;
export default checkoutSlice.reducer;
