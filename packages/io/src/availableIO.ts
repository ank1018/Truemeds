import type { IOAction, IOProps } from './types';
import { fcRunIO } from './fcRunIO';
import { GraphQLIO } from './graphql-io/graphql-io';
import { RestIO } from './rest-io/rest-io';
import { StorageIO } from './storage-io/storage-io';
import { NavigationIO } from './navigation-io/navigation-io';
import { AnalyticsIO } from './analytics-io/analytics-io';
import { FirebaseIO } from './firebase-io/firebase-io';

type Handler = (action: IOAction) => void | Promise<unknown>;

/**
 * Combine all IO handlers.
 *
 * An internal runIO is created that closes over the handlers array so that
 * handlers like RestIO can dispatch STORAGE_GET / STORAGE_SET without
 * accessing storage directly.
 */
export function availableIO(props: IOProps): Handler[] {
  const handlers: Handler[] = [];

  // Closed over by RestIO so it can dispatch storage IO actions through the same pipeline.
  const internalRunIO = (action: IOAction) => fcRunIO(action, handlers);

  handlers.push(
    GraphQLIO(props),
    RestIO(internalRunIO),
    StorageIO(props),
    NavigationIO(props),
    AnalyticsIO(props),
    FirebaseIO(props),
  );

  return handlers;
}
