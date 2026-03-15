import { createAppAsyncThunk } from '../../store/store.types';
import { add, remove } from './wishlist.reducers';

export const toggleWishlistThunk = createAppAsyncThunk<void, string>(
  'wishlist/toggle',
  async (productId, { dispatch, getState }) => {
    const { productIds } = getState().wishlist;
    if (productIds.includes(productId)) dispatch(remove(productId));
    else dispatch(add(productId));
  }
);
