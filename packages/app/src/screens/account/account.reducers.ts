import { createSlice } from '@reduxjs/toolkit';
import type { AccountState } from './account.types';

const initialState: AccountState = {};

const accountReducers = {};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: accountReducers,
});

export default accountSlice.reducer;
