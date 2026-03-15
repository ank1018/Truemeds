import type { IOAction } from '../types';
import type { AnalyticsParams } from './analytics-io.types';

export function AnalyticsIO(_props: unknown): (action: IOAction) => void {
  return (action: IOAction) => {
    if (action.type !== 'ANALYTICS') return;
    const { event, props } = action.payload as AnalyticsParams;
    if (process.env.NODE_ENV !== 'production') {
      console.log('[Analytics]', event, props);
    }
  };
}
