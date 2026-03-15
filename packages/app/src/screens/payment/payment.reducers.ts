import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PaymentState } from './payment.types';

const initialState: PaymentState = {
  method: null,
  isProcessing: false,
};

const paymentReducers = {
  setMethod: (state: PaymentState, action: PayloadAction<PaymentState['method']>) => {
    state.method = action.payload;
  },
  setProcessing: (state: PaymentState, action: PayloadAction<boolean>) => {
    state.isProcessing = action.payload;
  },
  reset: (state: PaymentState) => {
    state.method = null;
    state.isProcessing = false;
  },
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: paymentReducers,
});

export const { setMethod, setProcessing, reset } = paymentSlice.actions;
export default paymentSlice.reducer;
