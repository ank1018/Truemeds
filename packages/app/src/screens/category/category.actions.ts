import { createAppThunks } from '../../store';

const categoryThunks = createAppThunks('category', {
  noop: async () => {},
});

export const categoryThunk = categoryThunks.noop;
