import { createAppThunks } from '../../store';

const productCardThunks = createAppThunks('productCard', {
  noop: async () => {},
});

export const productCardThunk = productCardThunks.noop;
