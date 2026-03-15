import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HomeState } from './home.types';

const initialState: HomeState = {
  lastVisitedAt: null,
  products: [],
  posts: [],
  loading: false,
  error: null,
  storageTestValue: null,
};

const homeReducers = {
  setLastVisited: (state: HomeState, action: PayloadAction<number | null>) => {
    state.lastVisitedAt = action.payload;
  },
  setHomeProducts: (state: HomeState, action: PayloadAction<HomeState['products']>) => {
    state.products = action.payload;
    state.error = null;
  },
  setPosts: (state: HomeState, action: PayloadAction<HomeState['posts']>) => {
    state.posts = action.payload;
    state.error = null;
  },
  setHomeLoading: (state: HomeState, action: PayloadAction<boolean>) => {
    state.loading = action.payload;
  },
  setHomeError: (state: HomeState, action: PayloadAction<string | null>) => {
    state.error = action.payload;
    state.loading = false;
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

export const { setLastVisited, setHomeProducts, setPosts, setHomeLoading, setHomeError, setStorageTestValue } = homeSlice.actions;
export default homeSlice.reducer;
