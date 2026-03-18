import { baseApi } from '../api/baseApi';
import type { HomeProductsQuery } from '../../screens/home/query/HomeProducts.generated';
import type { GetProductQuery } from './query/GetProduct.generated';

export type Product = {
  id: string;
  title: string;
  price?: number | null;
};

const HOME_PRODUCTS_QUERY = `query HomeProducts { products { nodes { id title price } } }`;
const GET_PRODUCT_QUERY = `query GetProduct($id: ID!) { product(id: $id) { id title price } }`;

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHomeProducts: builder.query<
      Array<{ id: string; title: string; price?: number | null }>,
      void
    >({
      query: () => ({
        type: 'GRAPHQL' as const,
        query: HOME_PRODUCTS_QUERY,
        variables: {},
        operationName: 'HomeProducts',
      }),
      transformResponse: (response: HomeProductsQuery) => response?.products?.nodes ?? [],
      providesTags: ['Products'],
    }),
    getProduct: builder.query<Product, string>({
      query: (id) => ({
        type: 'GRAPHQL' as const,
        query: GET_PRODUCT_QUERY,
        variables: { id },
        operationName: 'GetProduct',
      }),
      transformResponse: (response: GetProductQuery) => {
        const product = response?.product;
        if (!product) throw new Error('Product not found');
        return product;
      },
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
  }),
});

export const { useGetHomeProductsQuery, useGetProductQuery } = productsApi;
