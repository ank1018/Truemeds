import type { NavigationTypeValue } from './navigation-io.constant';

/**
 * Params for navigation. App uses this to build type-safe navigation actions.
 */
export interface NavigationParams {
  flowState: string;
  navType: NavigationTypeValue;
}

export interface NavigationIOAction {
  type: 'NAVIGATION';
  payload: NavigationParams;
}

/** Helper to build a navigation action. App uses this so it knows what to send to IO. */
export function navigationIOAction(payload: NavigationParams): NavigationIOAction {
  return { type: 'NAVIGATION', payload };
}
