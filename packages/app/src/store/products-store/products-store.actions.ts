import { createAppAsyncThunk } from '../store.types';
import { graphQLIOAction } from '@truemeds/io';
import { setProduct } from './products-store.reducers';

export const fetchProductThunk = createAppAsyncThunk<void, string>(
  'products/fetchProduct',
  async (id, { dispatch, extra }) => {
    const result = extra.runIO(
      graphQLIOAction({
        operationName: 'GetProduct',
        query: `query GetProduct($id: ID!) { product(id: $id) { id title price } }`,
        variables: { id },
      })
    );
    const data = result instanceof Promise ? await result : result;
    const parsed = data as { product?: { id: string; title: string; price?: number } } | undefined;
    if (parsed?.product) {
      dispatch(setProduct(parsed.product));
    }
  }
);
