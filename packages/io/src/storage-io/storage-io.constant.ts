/**
 * Storage IO action type discriminant.
 * Use these when dispatching so the payload is type-safe.
 */
export const StorageActionType = {
  SET: 'STORAGE_SET',
  GET: 'STORAGE_GET',
  MULTIGET: 'STORAGE_MULTIGET',
  MULTISET: 'STORAGE_MULTISET',
  REMOVE: 'STORAGE_REMOVE',
  MULTIREMOVE: 'STORAGE_MULTIREMOVE',
  CLEAR: 'STORAGE_CLEAR',
  SESSION_SET: 'STORAGE_SESSION_SET',
  SESSION_GET: 'STORAGE_SESSION_GET',
} as const;

export type StorageActionType = (typeof StorageActionType)[keyof typeof StorageActionType];
