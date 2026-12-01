import { IUser } from '@/core/auth';
import { authLogin, checkStatus } from '@/core/auth/actions/auth-actions';
import { SecureStorageAdapter } from '@/helpers';

import { create } from 'zustand';
export type AuthStatus = 'authenticated' | 'unauthenticated' | 'checking';

export interface AuthState {
  status: AuthStatus;
  token?: string;
  user?: IUser;

  login: (email: string, password: string) => Promise<boolean>;
  checkStatus: () => Promise<void>;
  logout: () => Promise<void>;
  changeStatus: (token?: string, user?: IUser) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  // Props
  status: 'checking',
  token: undefined,
  user: undefined,

  // Actions
  login: async (email: string, password: string) => {
    const resp = await authLogin(email, password);

    return get().changeStatus(resp?.token, resp?.user);
  },

  checkStatus: async () => {
    const { token, changeStatus } = get();

    const resp = token ? await checkStatus(token) : null;

    changeStatus(resp?.token, resp?.user);
  },

  logout: async () => {
    set({ status: 'unauthenticated', user: undefined, token: undefined });
    await SecureStorageAdapter.deleteItem('token');
  },

  changeStatus: async (token?: string, user?: IUser) => {
    const { logout } = get();
    if (!token || !user) {
      // set({ status: 'unauthenticated', user: undefined, token: undefined });
      logout();
      return false;
    }

    set({
      status: 'authenticated',
      user: user,
      token: token,
    });

    await SecureStorageAdapter.setItem('token', token);

    return true;
  },
}));
