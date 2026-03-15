import { createAsyncThunk, type ThunkDispatch, type UnknownAction } from '@reduxjs/toolkit';
import type { IOAction } from '@truemeds/io';
import type { RootState } from './rootReducer';

export type RunIO = (action: IOAction) => void | Promise<unknown>;

export type AppDispatch = ThunkDispatch<RootState, { runIO: RunIO }, UnknownAction>;

export type GetState = () => RootState;

export type StoreExtra = {
  runIO: RunIO;
};

/** Reusable typed thunk creator: dispatch, getState, and extra.runIO are pre-typed for all features. */
export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
  extra: StoreExtra;
}>();
