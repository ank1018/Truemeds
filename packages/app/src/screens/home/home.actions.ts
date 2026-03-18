/**
 * Home actions (thunks).
 * Data fetching (posts, products) is handled by RTK Query. These thunks are for commands only.
 */
import { storageIOAction, StorageActionType } from '@truemeds/io';
import { createAppThunks } from '../../store';
import { setLastVisited, setStorageTestValue } from './home.reducers';

const homeThunks = createAppThunks('home', {
  visit: async (_, { dispatch }) => {
    dispatch(setLastVisited(Date.now()));
  },

  /** Test Storage IO: SET a value then GET it back and show in state. */
  testStorage: async (_, { dispatch, extra }) => {
    const testKey = 'home:storage-test';
    const testValue = `ok at ${Date.now()}`;
    const setResult = extra.runIO(storageIOAction({ type: StorageActionType.SET, key: testKey, payload: testValue }));
    await (setResult instanceof Promise ? setResult : Promise.resolve());
    const getResult = extra.runIO(storageIOAction({ type: StorageActionType.GET, key: testKey }));
    const value = getResult instanceof Promise ? await getResult : getResult;
    const display = value != null && typeof value === 'string' ? value : value != null ? JSON.stringify(value) : '(null)';
    dispatch(setStorageTestValue(display));
  },
});

export const visitHomeThunk = homeThunks.visit;
export const testStorageThunk = homeThunks.testStorage;
