/**
 * Home actions (thunks).
 * Uses createAppThunks: define handlers, get back typed thunks.
 * Add a new thunk = add a new key to the handlers object below.
 */
import { storageIOAction, StorageActionType } from '@truemeds/io';
import { createAppThunks } from '../../store';
import type { HomeProductsQuery } from './query/HomeProducts.generated';
import type { Post } from './home.types';
import { setLastVisited, setHomeProducts, setPosts, setHomeLoading, setHomeError, setStorageTestValue } from './home.reducers';

const POSTS_TTL_MS = 5 * 60 * 1000; // 5 minutes

const HOME_PRODUCTS_QUERY = `query HomeProducts { products { nodes { id title price } } }`;

const homeThunks = createAppThunks('home', {
  visit: async (_, { dispatch }) => {
    dispatch(setLastVisited(Date.now()));
  },

  fetchPosts: async (_, { dispatch, extra }) => {
    dispatch(setHomeLoading(true));
    try {
      const result = extra.runIO({
        type: 'REST',
        payload: { url: 'https://jsonplaceholder.typicode.com/posts', ttl: POSTS_TTL_MS },
      });
      const data = result instanceof Promise ? await result : result;
      dispatch(setPosts(data as Post[]));
    } catch (e) {
      dispatch(setHomeError(e instanceof Error ? e.message : 'Failed to load posts'));
    } finally {
      dispatch(setHomeLoading(false));
    }
  },

  fetchProducts: async (_, { dispatch, extra }) => {
    dispatch(setHomeLoading(true));
    try {
      const result = extra.runIO({
        type: 'GRAPHQL',
        payload: { operationName: 'HomeProducts', query: HOME_PRODUCTS_QUERY, variables: {} },
      });
      const data = result instanceof Promise ? await result : result;
      const parsed = data as HomeProductsQuery | undefined;
      dispatch(setHomeProducts(parsed?.products?.nodes ?? []));
    } catch (e) {
      dispatch(setHomeError(e instanceof Error ? e.message : 'Failed to load products'));
    } finally {
      dispatch(setHomeLoading(false));
    }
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
export const fetchPostsThunk = homeThunks.fetchPosts;
export const fetchHomeProductsThunk = homeThunks.fetchProducts;
export const testStorageThunk = homeThunks.testStorage;
