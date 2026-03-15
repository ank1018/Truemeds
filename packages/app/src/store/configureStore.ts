import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';
import type { RunIO } from './store.types';
import { navigationBridgeMiddleware } from './navigation-store/navigation-store.bridge';

export function createStore(runIO: RunIO) {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: { runIO },
        },
      }).prepend(navigationBridgeMiddleware),
  });
}

export type AppStore = ReturnType<typeof createStore>;
export type AppDispatch = AppStore['dispatch'];
