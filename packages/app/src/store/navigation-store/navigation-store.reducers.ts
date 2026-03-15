import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { NavigationState, NavigationPayload } from './navigation-store.types';

const initialState: NavigationState = {
  current: 'HOME',
  stack: ['HOME'],
};

const navigationReducers = {
  navigate: (state: NavigationState, action: PayloadAction<NavigationPayload>) => {
    const { flowState, navType } = action.payload;
    if (navType === 'PUSH') {
      state.stack.push(flowState);
      state.current = flowState;
    } else if (navType === 'REPLACE') {
      state.stack[state.stack.length - 1] = flowState;
      state.current = flowState;
    } else {
      if (state.stack.length > 1) {
        state.stack.pop();
        state.current = state.stack[state.stack.length - 1];
      }
    }
  },
  setCurrent: (state: NavigationState, action: PayloadAction<NavigationState['current']>) => {
    state.current = action.payload;
  },
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: navigationReducers,
});

export const { navigate, setCurrent } = navigationSlice.actions;
export default navigationSlice.reducer;
