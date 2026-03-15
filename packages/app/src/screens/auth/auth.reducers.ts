import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState } from './auth.types';

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

const authReducers = {
  setAuth: (state: AuthState, action: PayloadAction<{ user: AuthState['user']; token: string | null }>) => {
    state.user = action.payload.user;
    state.token = action.payload.token;
    state.isAuthenticated = !!action.payload.token;
  },
  logout: (state: AuthState) => {
    state.user = null;
    state.token = null;
    state.isAuthenticated = false;
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: authReducers,
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
