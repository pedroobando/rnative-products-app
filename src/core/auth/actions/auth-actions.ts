import { tryCatch } from '@/utils/try-catch';
import { productsApi } from '../api/productsApi';
import { IUser } from '../interface/iuser.interface';

export interface AuthResponse {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: string[];
  token: string;
}

const returnUserToken = (data: AuthResponse): { user: IUser; token: string } => {
  const { token, ...user } = data;

  return { user, token };
};

export const authLogin = async (email: string, password: string) => {
  email = email.toLowerCase().trim();
  password = password.trim();

  // tryCatch devuelve una tupla [data, error], no un objeto
  const [response, error] = await tryCatch(
    productsApi.post<AuthResponse>('/auth/login', { email, password }),
  );

  if (error || !response) {
    console.log('Error en el login:', error);
    return null;
  }

  return returnUserToken(response.data);
};

export const checkStatus = async (token: string) => {
  // tryCatch devuelve una tupla [data, error], no un objeto
  const [response, error] = await tryCatch(
    productsApi.get<AuthResponse>('/auth/check-status', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  if (error || !response) {
    console.log('Error en check-status:', error);
    return null;
  }

  return returnUserToken(response.data);
};

// TODO: Elaborar el register.
export const authRegister = async (fullName: string, email: string, password: string) => {
  fullName = fullName.trim();
  email = email.toLowerCase().trim();
  password = password.trim();

  // tryCatch devuelve una tupla [data, error], no un objeto
  const [response, error] = await tryCatch(
    productsApi.post<AuthResponse>('/auth/register', { fullName, email, password }),
  );

  if (error || !response) {
    console.log(`Error en el register user:${email}`, error);
    return null;
  }

  return returnUserToken(response.data);
};
