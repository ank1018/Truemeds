import { GraphQLClient } from 'graphql-request';
import type { IOAction, IOProps } from '../types';
import type { GraphQLParams } from './graphql-io.types';

export function GraphQLIO(props: IOProps): (action: IOAction) => Promise<unknown> | void {
  const { apiUrl, getToken } = props;
  const client = new GraphQLClient(apiUrl, {
    headers: (async () => {
      const token = getToken ? await (typeof getToken() === 'object' ? getToken() : Promise.resolve(getToken())) : null;
      return token ? { Authorization: `Bearer ${token}` } : {};
      }) as unknown as () => Record<string, string>,
  });

  return (action: IOAction) => {
    if (action.type !== 'GRAPHQL') return;
    const { query, variables, operationName } = action.payload as GraphQLParams;
    return client.request(query, variables as Record<string, unknown>, operationName ? { operationName } : undefined);
  };
}
