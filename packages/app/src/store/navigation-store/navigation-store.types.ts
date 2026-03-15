/**
 * Navigation store types.
 * State and action payloads for navigation slice.
 */
import type { FlowState } from '../../navigation';

export type NavigationState = {
  current: FlowState;
  stack: FlowState[];
};

export type NavigationPayload = {
  flowState: FlowState;
  navType: 'PUSH' | 'REPLACE' | 'POP';
  params?: Record<string, unknown>;
};
