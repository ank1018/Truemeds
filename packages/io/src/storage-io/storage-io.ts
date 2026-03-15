import type { IOAction, IOProps } from '../types';
import type { StorageParams } from './storage-io.types';
import { StorageActionType } from './storage-io.constant';
import { createStorage } from '../createStorage';

type StorageAdapter = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  multiGet?: (keys: string[]) => Promise<Record<string, string | null>>;
  multiSet?: (keyValue: Record<string, string>) => Promise<void>;
  multiRemove?: (keys: string[]) => Promise<void>;
  clear?: () => Promise<void>;
};

const SESSION_PREFIX = 'session:';

function sessionKey(key: string): string {
  return SESSION_PREFIX + key;
}

export function StorageIO(props: IOProps): (action: IOAction) => Promise<unknown> | void {
  const storage: StorageAdapter = props.storage ?? createStorage();

  return async (action: IOAction) => {
    if (action.type !== 'STORAGE') return;
    const p = action.payload as StorageParams;

    switch (p.type) {
      case StorageActionType.GET:
        return storage.getItem(p.key);

      case StorageActionType.SET:
        return storage.setItem(p.key, p.payload);

      case StorageActionType.REMOVE:
        return storage.removeItem(p.key);

      case StorageActionType.MULTIGET: {
        if (storage.multiGet) return storage.multiGet(p.keys);
        const entries = await Promise.all(p.keys.map(async (k) => [k, await storage.getItem(k)] as const));
        return Object.fromEntries(entries.map(([k, v]) => [k, v]));
      }

      case StorageActionType.MULTISET: {
        if (storage.multiSet) return storage.multiSet(p.keyValue);
        await Promise.all(Object.entries(p.keyValue).map(([k, v]) => storage.setItem(k, v)));
        return;
      }

      case StorageActionType.MULTIREMOVE: {
        if (storage.multiRemove) return storage.multiRemove(p.keys);
        await Promise.all(p.keys.map((k) => storage.removeItem(k)));
        return;
      }

      case StorageActionType.CLEAR:
        if (storage.clear) return storage.clear();
        return;

      case StorageActionType.SESSION_GET:
        return storage.getItem(sessionKey(p.key));

      case StorageActionType.SESSION_SET:
        return storage.setItem(sessionKey(p.key), p.payload);

      default:
        return;
    }
  };
}
