import { createAppThunks } from '../../store';

const accountThunks = createAppThunks('account', {
  noop: async () => {},
});

export const accountThunk = accountThunks.noop;
