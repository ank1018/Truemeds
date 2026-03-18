import { createAppAsyncThunk } from '../../store/store.types';
import { setSelectedId } from './product-detail.reducers';

/**
 * Sets the selected product ID for the Product Detail screen.
 * Product data is fetched via RTK Query (useGetProductQuery).
 * For navigation with params, use navigate({ flowState: 'PRODUCT_DETAIL', params: { productId } }).
 */
export const openProductThunk = createAppAsyncThunk<void, string>(
  'productDetail/open',
  async (id, { dispatch }) => {
    dispatch(setSelectedId(id));
  }
);
