import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';
import type { RunIO } from './store.types';
import { navigationBridgeMiddleware } from './navigation-store/navigation-store.bridge';
import { baseApi, setRunIORef } from './api';

export function createStore(runIO: RunIO) {
  setRunIORef(runIO);
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: { runIO },
        },
      })
        .prepend(navigationBridgeMiddleware)
        .concat(baseApi.middleware),
  });
}

export type AppStore = ReturnType<typeof createStore>;
export type AppDispatch = AppStore['dispatch'];
