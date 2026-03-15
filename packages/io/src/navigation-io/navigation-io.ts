import type { IOAction, IOProps } from '../types';
import type { NavigationParams } from './navigation-io.types';

export function NavigationIO(props: IOProps): (action: IOAction) => void {
  const navigator = props.navigator;
  if (!navigator) return () => undefined;

  return (action: IOAction) => {
    if (action.type !== 'NAVIGATION') return;
    const { flowState, navType } = action.payload as NavigationParams;
    navigator.navigate(flowState, navType);
  };
}
