import { type AsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch, GetState, StoreExtra } from './store.types';
import { createAppAsyncThunk } from './store.types';
import type { RootState } from './rootReducer';

type ThunkAPI = { dispatch: AppDispatch; getState: GetState; extra: StoreExtra };
type HandlerFn = (arg: void, api: ThunkAPI) => Promise<void>;
type HandlerMap = Record<string, HandlerFn>;
type AppThunkConfig = { state: RootState; dispatch: AppDispatch; extra: StoreExtra };

/**
 * Creates a map of typed thunks from a prefix + handler object.
 *
 * Usage:
 *   const homeThunks = createAppThunks('home', {
 *     visit:          async (_, { dispatch }) => { ... },
 *     fetchProducts:  async (_, { dispatch, extra }) => { ... },
 *   });
 *
 *   dispatch(homeThunks.visit());
 *   dispatch(homeThunks.fetchProducts());
 */
export function createAppThunks<Prefix extends string, Handlers extends HandlerMap>(
  prefix: Prefix,
  handlers: Handlers
): { [K in keyof Handlers]: AsyncThunk<void, void, AppThunkConfig> } {
  return Object.fromEntries(
    Object.entries(handlers).map(([key, handler]) => [
      key,
      createAppAsyncThunk<void, void>(`${prefix}/${key}`, handler),
    ])
  ) as { [K in keyof Handlers]: AsyncThunk<void, void, AppThunkConfig> };
}
