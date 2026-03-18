import { createApi } from '@reduxjs/toolkit/query/react';
import { createIOBaseQueryFromRef } from './createIOBaseQuery';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: createIOBaseQueryFromRef(),
  tagTypes: ['Product', 'Products', 'Posts', 'Comments'],
  endpoints: () => ({}),
});
