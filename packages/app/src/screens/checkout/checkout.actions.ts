import { createAppThunks } from '../../store';
import { reset } from './checkout.reducers';

const checkoutThunks = createAppThunks('checkout', {
  reset: async (_, { dispatch }) => {
    dispatch(reset());
  },
});

export const resetCheckoutThunk = checkoutThunks.reset;
