import { createAppThunks } from '../../store';

const addToCartButtonThunks = createAppThunks('addToCartButton', {
  noop: async () => {},
});

export const addToCartButtonThunk = addToCartButtonThunks.noop;
