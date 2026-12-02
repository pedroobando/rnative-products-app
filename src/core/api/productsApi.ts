import { SecureStorageAdapter } from '@/helpers';
import { create } from 'axios';
import { Platform } from 'react-native';

const STAGE = process.env.EXPO_PUBLIC_STAGE || 'dev';

export const API_URL =
  STAGE === 'prod'
    ? process.env.EXPO_PUBLIC_API_URL
    : Platform.OS === 'ios'
      ? process.env.EXPO_PUBLIC_API_URL_IOS
      : process.env.EXPO_PUBLIC_API_URL_ANDROID;

// console.log({ STAGE, [Platform.OS]: API_URL });
const productsApi = create({
  baseURL: API_URL,
});

// TODO: interceptor de respuesta para normalizar errores y cerrar sesión ante un 401.
productsApi.interceptors.request.use(async (config) => {
  // 1. Verificar si tenemos un token dentro del secure storage
  const token = await SecureStorageAdapter.getItem('token');
  // console.log('[interceptor]', config.method, config.url, 'token:', token ? 'sí' : 'NO');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export { productsApi };
