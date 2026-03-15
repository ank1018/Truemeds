import type { IOAction, IOHandler, IOHandlerResult } from './types';

const noop: IOHandler = () => {};

/**
 * Match action type to handler. Returns a single handler that runs the first matching IO.
 * match(noop, handlers)(action) → handler(action) or noop(action).
 */
export function match(
  fallback: IOHandler,
  ...handlers: IOHandler[]
): (action: IOAction) => IOHandlerResult {
  return (action: IOAction) => {
    for (const h of handlers) {
      const result = h(action);
      if (result !== undefined) return result;
    }
    return fallback(action);
  };
}
