/**
 * Params for a Firebase event. App uses this to build type-safe Firebase actions.
 */
export interface FirebaseParams {
  event: string;
  params?: Record<string, unknown>;
}

export interface FirebaseIOAction {
  type: 'FIREBASE';
  payload: FirebaseParams;
}

/** Helper to build a Firebase action. App uses this so it knows what to send to IO. */
export function firebaseIOAction(payload: FirebaseParams): FirebaseIOAction {
  return { type: 'FIREBASE', payload };
}
