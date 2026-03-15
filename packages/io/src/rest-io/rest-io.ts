import type { IOAction } from '../types';
import type { RestParams } from './rest-io.types';
import { storageIOAction } from '../storage-io/storage-io.types';
import { StorageActionType } from '../storage-io/storage-io.constant';

type RunIO = (action: IOAction) => void | Promise<unknown>;
type CacheEntry = { data: unknown; ts: number };

async function readCache(runIO: RunIO, key: string, ttl: number): Promise<unknown | null> {
  const raw = runIO(storageIOAction({ type: StorageActionType.GET, key }));
  const value = raw instanceof Promise ? await raw : raw;
  if (typeof value !== 'string') return null;
  const entry: CacheEntry = JSON.parse(value);
  return Date.now() - entry.ts < ttl ? entry.data : null;
}

function writeCache(runIO: RunIO, key: string, data: unknown): void {
  const entry: CacheEntry = { data, ts: Date.now() };
  runIO(storageIOAction({ type: StorageActionType.SET, key, payload: JSON.stringify(entry) }));
}

export function RestIO(runIO: RunIO): (action: IOAction) => Promise<unknown> | void {
  return async (action: IOAction) => {
    if (action.type !== 'REST') return;
    const { url, method = 'GET', body, headers, ttl } = action.payload as RestParams;

    const cacheKey = `rest:${url}`;
    const canCache = method === 'GET' && ttl != null && ttl > 0;

    if (canCache) {
      const cached = await readCache(runIO, cacheKey, ttl);
      if (cached !== null) return cached;
    }

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body != null ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) throw new Error(`REST ${method} ${url} → ${res.status}`);
    const data = (await res.json()) as unknown;

    if (canCache) writeCache(runIO, cacheKey, data);

    return data;
  };
}
