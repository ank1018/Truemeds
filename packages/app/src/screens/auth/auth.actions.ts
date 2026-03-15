import { createAppThunks } from '../../store';
import { storageIOAction, StorageActionType } from '@truemeds/io';
import { logout } from './auth.reducers';

const authThunks = createAppThunks('auth', {
  logout: async (_, { dispatch, extra }) => {
    extra.runIO(storageIOAction({ type: StorageActionType.REMOVE, key: 'auth_token' }));
    dispatch(logout());
  },
});

export const logoutThunk = authThunks.logout;
