import * as Types from '../../../types/gql-base-types';

export type GetProductQueryVariables = Types.Exact<{
  id: Types.Scalars['ID']['input'];
}>;


export type GetProductQuery = { __typename?: 'Query', product?: { __typename?: 'Product', id: string, title: string, price?: number | null } | null };
