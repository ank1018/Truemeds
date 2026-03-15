/**
 * IO action types – all side effects go through these.
 * Actions describe what to do; handlers perform async work.
 */

import type { GraphQLIOAction } from './graphql-io/graphql-io.types';
import type { RestIOAction } from './rest-io/rest-io.types';
import type { StorageIOAction } from './storage-io/storage-io.types';
import type { NavigationIOAction } from './navigation-io/navigation-io.types';
import type { AnalyticsIOAction } from './analytics-io/analytics-io.types';
import type { FirebaseIOAction } from './firebase-io/firebase-io.types';

export type { NavigationType } from './navigation-io/navigation-io.constant';

export type IOAction =
  | GraphQLIOAction
  | RestIOAction
  | StorageIOAction
  | NavigationIOAction
  | AnalyticsIOAction
  | FirebaseIOAction
  | { type: 'TIMER'; payload: { ms: number; id?: string } }
  | { type: 'TIMEOUT'; payload: { ms: number; id?: string } }
  | { type: 'EVENT_BUS'; payload: { channel: string; data: unknown } }
  | { type: 'CONTEXT_IO'; payload: Record<string, unknown> }
  | { type: 'APPEARANCE'; payload: { scheme: 'light' | 'dark' } };

export type IOHandlerResult = Promise<unknown> | void;

export type IOHandler = (action: IOAction) => IOHandlerResult;

import type { NavigationType } from './navigation-io/navigation-io.constant';

export type IOProps = {
  apiUrl: string;
  getToken?: () => string | null | Promise<string | null>;
  navigator?: { navigate: (flowState: string, navType: NavigationType) => void };
  storage?: {
    getItem: (key: string) => Promise<string | null>;
    setItem: (key: string, value: string) => Promise<void>;
    removeItem: (key: string) => Promise<void>;
  };
};
