import type { RunIO } from '../store.types';
import { graphQLIOAction } from '@truemeds/io';

/** Set by createStore before any query runs. Enables module-level api with hooks. */
const runIORef = { current: null as RunIO | null };

export function setRunIORef(runIO: RunIO) {
  runIORef.current = runIO;
}

/** Argument format for GraphQL requests through RTK Query. */
export type GraphQLQueryArg = {
  type: 'GRAPHQL';
  query: string;
  variables?: Record<string, unknown>;
  operationName?: string;
};

/** Argument format for REST requests through RTK Query. */
export type RESTQueryArg = {
  type: 'REST';
  url: string;
  ttl?: number;
};

export type IOQueryArg = GraphQLQueryArg | RESTQueryArg;

function baseQueryImpl(arg: IOQueryArg) {
  const runIO = runIORef.current;
  if (!runIO) throw new Error('runIO not initialized; ensure createStore has been called');
  return runIO(
    arg.type === 'GRAPHQL'
      ? graphQLIOAction({ query: arg.query, variables: arg.variables, operationName: arg.operationName })
      : { type: 'REST', payload: { url: arg.url, ttl: arg.ttl } }
  );
}

function ioBaseQuery(arg: IOQueryArg) {
  try {
    const result = baseQueryImpl(arg);
    const dataPromise = result instanceof Promise ? result : Promise.resolve(result);
    return dataPromise.then((data) => ({ data }));
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return Promise.resolve({
      error: {
        status: 'CUSTOM_ERROR' as const,
        error: message,
        data: { message }, // Keep serializable - never put Error objects in Redux
      },
    });
  }
}

/**
 * BaseQuery that reads runIO from ref (set by createStore). Use for module-level api with hooks.
 */
export function createIOBaseQueryFromRef() {
  return ioBaseQuery;
}

/**
 * Creates an RTK Query baseQuery that delegates to runIO.
 * All API calls flow through the central IO layer for auth, mocking, and interceptors.
 */
export function createIOBaseQuery(_runIO: RunIO) {
  return ioBaseQuery;
}
