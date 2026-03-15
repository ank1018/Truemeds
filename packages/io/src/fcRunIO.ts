import type { IOAction } from './types';
import { match } from './match';

type RunIO = (action: IOAction, handlers: ((action: IOAction) => void | Promise<unknown>)[]) => void | Promise<unknown>;

/**
 * Centralized execution: run the IO handler for the action.
 * All side effects go through this for error handling, logging, and control.
 */
export const fcRunIO: RunIO = (action, handlers) => {
  const fallback = () => {};
  const runner = match(fallback, ...handlers);
  const result = runner(action);
  if (result instanceof Promise) {
    return result.catch((err) => {
      if (process.env.NODE_ENV !== 'production') {
        console.error('[fcRunIO]', action.type, err);
      }
      throw err;
    });
  }
  return result;
};
