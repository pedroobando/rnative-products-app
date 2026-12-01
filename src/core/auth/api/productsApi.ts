import { SecureStorageAdapter } from '@/helpers';
import { create } from 'axios';
import { Platform } from 'react-native';

// TODO: Conectar mediante .env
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

// TODO: interceptores
productsApi.interceptors.request.use(async (config) => {
  // 1. Verificar si tenemos un token dentro del secure storage
  const token = await SecureStorageAdapter.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export { productsApi };
