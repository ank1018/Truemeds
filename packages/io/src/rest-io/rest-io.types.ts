import type { RestMethodType } from './rest-io.constant';

/**
 * Params for a REST request. App uses this to build type-safe REST actions.
 * ttl: cache TTL in ms for GET requests (optional).
 */
export interface RestParams {
  url: string;
  method?: RestMethodType;
  body?: unknown;
  headers?: Record<string, string>;
  ttl?: number;
}

export interface RestIOAction {
  type: 'REST';
  payload: RestParams;
}

/** Helper to build a REST action. App uses this so it knows what to send to IO. */
export function restIOAction(payload: RestParams): RestIOAction {
  return { type: 'REST', payload };
}
