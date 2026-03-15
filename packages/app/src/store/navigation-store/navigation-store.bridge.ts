import type { Middleware } from '@reduxjs/toolkit';
import { StackActions } from '@react-navigation/native';
import { navigate } from './navigation-store.reducers';
import type { NavigationPayload } from './navigation-store.types';
import { navigationRef } from '../../navigation/navigationRef';
import { flowStateToRoute } from '../../navigation/types';
import type { RootState } from '../rootReducer';

/**
 * Bridge: when navigate(flowState, navType) is dispatched (from IO, SDUI, or UI),
 * translate to React Navigation. Redux state is still updated so subscribers see the change.
 */
export const navigationBridgeMiddleware: Middleware<object, RootState> = () => (next) => (action) => {
  if (typeof action === 'object' && action !== null && 'type' in action && action.type === navigate.type && 'payload' in action) {
    const { flowState, navType, params } = (action as { payload: NavigationPayload }).payload;
    const nav = navigationRef.current;
    if (nav) {
      const { name, params: routeParams } = flowStateToRoute(flowState);
      const merged = { ...routeParams, ...params } as object;
      if (navType === 'POP') {
        nav.goBack();
      } else if (navType === 'REPLACE') {
        nav.dispatch(StackActions.replace(name as never, merged as never));
      } else {
        nav.navigate(name as never, merged as never);
      }
    }
  }
  return next(action);
};
