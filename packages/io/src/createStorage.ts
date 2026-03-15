/**
 * Default storage adapter: MMKV only.
 * Simple, fast, correct. Used by StorageIO when props.storage is not provided.
 */
import { MMKV } from 'react-native-mmkv';

const mmkv = new MMKV({ id: 'truemeds-store' });

export type StorageAdapter = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

export const storage = {
  getItem: (key: string) => mmkv.getString(key) ?? null,
  setItem: (key: string, value: string) => mmkv.set(key, value),
  removeItem: (key: string) => mmkv.delete(key),
};

/** Adapter that matches StorageIO’s expected async interface. */
export function createStorage(): StorageAdapter {
  return {
    getItem: (key) => Promise.resolve(storage.getItem(key)),
    setItem: (key, value) => Promise.resolve(storage.setItem(key, value)),
    removeItem: (key) => Promise.resolve(storage.removeItem(key)),
  };
}
