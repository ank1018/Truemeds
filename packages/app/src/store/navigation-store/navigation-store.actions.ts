import { createAppAsyncThunk } from '../store.types';
import type { FlowState } from '../../navigation';
import { navigate } from './navigation-store.reducers';

export const navigateThunk = createAppAsyncThunk<
  void,
  { flowState: FlowState; navType: 'PUSH' | 'REPLACE' | 'POP' }
>('navigation/navigate', async (payload, { dispatch }) => {
  dispatch(navigate(payload));
});
