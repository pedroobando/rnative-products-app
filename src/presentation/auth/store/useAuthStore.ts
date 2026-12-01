import { IUser } from '@/core/auth';
import { authLogin, checkStatus } from '@/core/auth/actions/auth-actions';

import { create } from 'zustand';
export type AuthStatus = 'authenticated' | 'unauthenticated' | 'checking';

export interface AuthState {
  status: AuthStatus;
  token?: string;
  user?: IUser;

  login: (email: string, password: string) => Promise<boolean>;
  checkStatus: () => Promise<void>;
  logout: () => Promise<void>;
  changeStatus: (token?: string, user?: IUser) => boolean;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  // Props
  status: 'checking',
  token: undefined,
  user: undefined,

  // Actions
  login: async (email: string, password: string) => {
    const resp = await authLogin(email, password);

    // TODO: Guardar token en secure store

    return get().changeStatus(resp?.token, resp?.user);
  },

  checkStatus: async () => {
    const { token, changeStatus } = get();

    const resp = token ? await checkStatus(token) : null;

    changeStatus(resp?.token, resp?.user);
  },

  logout: async () => {
    set({ status: 'unauthenticated', user: undefined, token: undefined });

    // TODO: Eliminar token de secure store
  },

  changeStatus: (token?: string, user?: IUser) => {
    if (!token || !user) {
      set({ status: 'unauthenticated', user: undefined, token: undefined });
      return false;
    }

    set({
      status: 'authenticated',
      user: user,
      token: token,
    });

    return true;
  },
}));
