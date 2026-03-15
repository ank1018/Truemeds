import { StorageActionType } from './storage-io.constant';

export interface StorageSetParams {
  type: (typeof StorageActionType)['SET'];
  key: string;
  payload: string;
}

export interface StorageGetParams {
  type: (typeof StorageActionType)['GET'];
  key: string;
}

export interface StorageMultiGetParams {
  type: (typeof StorageActionType)['MULTIGET'];
  keys: string[];
}

export interface StorageMultiSetParams {
  type: (typeof StorageActionType)['MULTISET'];
  keyValue: Record<string, string>;
}

export interface StorageRemoveParams {
  type: (typeof StorageActionType)['REMOVE'];
  key: string;
}

export interface StorageMultiRemoveParams {
  type: (typeof StorageActionType)['MULTIREMOVE'];
  keys: string[];
}

export interface StorageClearParams {
  type: (typeof StorageActionType)['CLEAR'];
}

export interface StorageSessionSetParams {
  type: (typeof StorageActionType)['SESSION_SET'];
  key: string;
  payload: string;
}

export interface StorageSessionGetParams {
  type: (typeof StorageActionType)['SESSION_GET'];
  key: string;
}

/**
 * Discriminated union of all storage action params.
 * App uses this to build type-safe storage actions.
 */
export type StorageParams =
  | StorageSetParams
  | StorageGetParams
  | StorageMultiGetParams
  | StorageMultiSetParams
  | StorageRemoveParams
  | StorageMultiRemoveParams
  | StorageClearParams
  | StorageSessionSetParams
  | StorageSessionGetParams;

/**
 * Full storage IO action. Use with runIO: runIO(storageIOAction({ type: StorageActionType.GET, key: 'x' })).
 */
export interface StorageIOAction {
  type: 'STORAGE';
  payload: StorageParams;
}

/** Helper to build a storage action from params. App uses this so it knows what to send to IO. */
export function storageIOAction(payload: StorageParams): StorageIOAction {
  return { type: 'STORAGE', payload };
}
