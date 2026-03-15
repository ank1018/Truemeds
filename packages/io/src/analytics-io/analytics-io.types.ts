/**
 * Params for an analytics event. App uses this to build type-safe analytics actions.
 */
export interface AnalyticsParams {
  event: string;
  props?: Record<string, unknown>;
}

export interface AnalyticsIOAction {
  type: 'ANALYTICS';
  payload: AnalyticsParams;
}

/** Helper to build an analytics action. App uses this so it knows what to send to IO. */
export function analyticsIOAction(payload: AnalyticsParams): AnalyticsIOAction {
  return { type: 'ANALYTICS', payload };
}
