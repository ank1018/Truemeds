import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import { Provider } from 'react-redux';
import { AppThemeProvider } from './theme';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createStore } from './store';
import { getConfigCached } from './config';
import { availableIO, fcRunIO } from '@truemeds/io';
import { navigate, setCurrent } from './store/navigation-store/navigation-store.reducers';
import type { IOAction } from '@truemeds/io';
import type { RunIO } from './store/store.types';
import { AppNavigator } from './navigation/AppNavigator';
import { navigationRef } from './navigation/navigationRef';
import { getFlowStateFromNavigationState } from './navigation/types';
import type { FlowState } from './navigation';

const dispatchRef = { current: null as ReturnType<typeof createStore>['dispatch'] | null };

function runIOImpl(action: IOAction): void | Promise<unknown> {
  const dispatch = dispatchRef.current;
  const config = getConfigCached();
  const props = {
    apiUrl: config.API_URL,
    getToken: () => null as string | null,
    navigator: dispatch
      ? {
          navigate: (flowState: string, navType: import('@truemeds/io').NavigationType) => {
            dispatch(navigate({ flowState: flowState as FlowState, navType }));
          },
        }
      : undefined,
  };
  return fcRunIO(action, availableIO(props));
}

function AppContent() {
  const ref = useNavigationContainerRef<import('./navigation/types').RootStackParamList>();

  const onReady = useCallback(() => {
    navigationRef.current = ref.current;
  }, [ref]);

  const onStateChange = useCallback(
    (state: import('@react-navigation/native').NavigationState | undefined) => {
      if (state && dispatchRef.current) {
        const flowState = getFlowStateFromNavigationState(state);
        dispatchRef.current(setCurrent(flowState));
      }
    },
    []
  );

  return (
    <NavigationContainer ref={ref} onReady={onReady} onStateChange={onStateChange}>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  const runIO = useMemo<RunIO>(() => runIOImpl, []);
  const store = useMemo(() => {
    const s = createStore(runIO);
    (dispatchRef as { current: typeof s.dispatch }).current = s.dispatch;
    return s;
  }, [runIO]);

  useEffect(() => {
    return () => {
      (dispatchRef as { current: null }).current = null;
    };
  }, []);

  return (
    <Provider store={store}>
      <AppThemeProvider>
        <AppContent />
      </AppThemeProvider>
    </Provider>
  );
}
