import { createAppThunks } from '../../store';

const myOrdersThunks = createAppThunks('myOrders', {
  noop: async () => {},
});

export const myOrdersThunk = myOrdersThunks.noop;
