/**
 * Default storage adapter: MMKV when available, in-memory fallback in simulator/remote debugger.
 * MMKV requires JSI (on-device); fails in simulator with remote debugger.
 */
import { MMKV } from 'react-native-mmkv';

export type StorageAdapter = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

/** In-memory fallback when MMKV is unavailable (simulator, remote debugger). */
function createInMemoryStorage(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (key) => Promise.resolve(map.get(key) ?? null),
    setItem: (key, value) => Promise.resolve(map.set(key, value)),
    removeItem: (key) => Promise.resolve(map.delete(key)),
  };
}

let storageAdapter: StorageAdapter | null = null;

/** Adapter that matches StorageIO's expected async interface. Uses MMKV or in-memory fallback. */
export function createStorage(): StorageAdapter {
  if (storageAdapter) return storageAdapter;
  try {
    const mmkv = new MMKV({ id: 'truemeds-store' });
    storageAdapter = {
      getItem: (key) => Promise.resolve(mmkv.getString(key) ?? null),
      setItem: (key, value) => Promise.resolve(mmkv.set(key, value)),
      removeItem: (key) => Promise.resolve(mmkv.delete(key)),
    };
  } catch {
    storageAdapter = createInMemoryStorage();
  }
  return storageAdapter;
}

/** Sync storage object for code that needs it. Exported for compatibility. */
export const storage = {
  getItem: (key: string) => {
    const s = createStorage();
    return s.getItem(key);
  },
  setItem: (key: string, value: string) => {
    const s = createStorage();
    return s.setItem(key, value);
  },
  removeItem: (key: string) => {
    const s = createStorage();
    return s.removeItem(key);
  },
};
