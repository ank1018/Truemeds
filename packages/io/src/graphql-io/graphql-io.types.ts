/**
 * Params for a GraphQL request. App uses this to build type-safe GraphQL actions.
 */
export interface GraphQLParams {
  query: string;
  variables?: Record<string, unknown>;
  operationName?: string;
}

export interface GraphQLIOAction {
  type: 'GRAPHQL';
  payload: GraphQLParams;
}

/** Helper to build a GraphQL action. App uses this so it knows what to send to IO. */
export function graphQLIOAction(payload: GraphQLParams): GraphQLIOAction {
  return { type: 'GRAPHQL', payload };
}
