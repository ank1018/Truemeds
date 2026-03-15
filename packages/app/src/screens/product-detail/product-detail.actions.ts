import { createAppAsyncThunk } from '../../store/store.types';
import { graphQLIOAction } from '@truemeds/io';
import { setSelectedId } from './product-detail.reducers';
import { setProduct } from '../../store/products-store/products-store.reducers';

export const openProductThunk = createAppAsyncThunk<void, string>(
  'productDetail/open',
  async (id, { dispatch, extra }) => {
    dispatch(setSelectedId(id));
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
