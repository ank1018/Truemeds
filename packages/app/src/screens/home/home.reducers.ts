import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HomeState } from './home.types';

const initialState: HomeState = {
  lastVisitedAt: null,
  storageTestValue: null,
};

const homeReducers = {
  setLastVisited: (state: HomeState, action: PayloadAction<number | null>) => {
    state.lastVisitedAt = action.payload;
  },
  setStorageTestValue: (state: HomeState, action: PayloadAction<string | null>) => {
    state.storageTestValue = action.payload;
  },
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: homeReducers,
});

export const { setLastVisited, setStorageTestValue } = homeSlice.actions;
export default homeSlice.reducer;
