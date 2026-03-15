import type { NavigationContainerRef } from '@react-navigation/native';
import type { RootStackParamList } from './types';

/**
 * Ref for the root navigation container. Set in App from useNavigationContainerRef().
 * The bridge uses this to translate navigate(flowState, navType) into RN calls.
 */
export const navigationRef: { current: NavigationContainerRef<RootStackParamList> | null } = {
  current: null,
};

export function getNavigationRef() {
  return navigationRef.current;
}
