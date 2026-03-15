import * as Types from '../../../types/gql-base-types';

export type AddToCartMutationVariables = Types.Exact<{
  productId: Types.Scalars['ID']['input'];
}>;


export type AddToCartMutation = { __typename?: 'Mutation', addToCart?: { __typename?: 'Cart', id?: string | null, itemCount?: number | null } | null };
