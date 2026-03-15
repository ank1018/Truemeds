import * as Types from '../../../types/gql-base-types';

export type HomeProductsQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type HomeProductsQuery = { __typename?: 'Query', products?: { __typename?: 'ProductConnection', nodes: Array<{ __typename?: 'Product', id: string, title: string, price?: number | null }> } | null };
