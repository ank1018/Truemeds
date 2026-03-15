import type { IOAction } from '../types';
import type { FirebaseParams } from './firebase-io.types';

export function FirebaseIO(_props: unknown): (action: IOAction) => void {
  return (action: IOAction) => {
    if (action.type !== 'FIREBASE') return;
    const { event, params } = action.payload as FirebaseParams;
    if (process.env.NODE_ENV !== 'production') {
      console.log('[Firebase]', event, params);
    }
  };
}
