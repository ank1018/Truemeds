import type { FlowState } from './flow-state';
import type { ComponentType } from 'react';
import { getScreenComponent } from './loaders';

/**
 * Lazy screen registry: screens are loaded on first access (see loaders/).
 * Critical path (HOME, AUTH) is preloaded; others use Metro inline requires.
 */
export function getScreen(flowState: FlowState): ComponentType<object> | undefined {
  return getScreenComponent(flowState);
}

/**
 * Backward-compatible registry: index access triggers lazy load.
 * Use getScreen(flowState) when you only need the component.
 */
export const componentRegistry: Partial<Record<FlowState, ComponentType<object>>> = new Proxy(
  {} as Partial<Record<FlowState, ComponentType<object>>>,
  {
    get(_, prop: string) {
      return getScreenComponent(prop as FlowState);
    },
  }
);

export type { FlowState } from './flow-state';
