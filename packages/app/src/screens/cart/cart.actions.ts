import { createAppAsyncThunk } from '../../store/store.types';
import { graphQLIOAction } from '@truemeds/io';
import { addItem, setItemCount } from './cart.reducers';

export const addToCartThunk = createAppAsyncThunk<
  void,
  { productId: string; title?: string; price?: number }
>('cart/addToCart', async ({ productId, title, price }, { dispatch, extra }) => {
  const result = extra.runIO(
    graphQLIOAction({
      operationName: 'AddToCart',
      query: `mutation AddToCart($productId: ID!) { addToCart(productId: $productId) { id itemCount } }`,
      variables: { productId },
    })
  );
  const data = result instanceof Promise ? await result : result;
  const parsed = data as { addToCart?: { itemCount?: number } } | undefined;
  if (parsed?.addToCart?.itemCount != null) {
    dispatch(setItemCount(parsed.addToCart.itemCount));
  } else {
    dispatch(addItem({ productId, quantity: 1, title, price }));
  }
});
