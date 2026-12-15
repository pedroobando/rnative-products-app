import { API_URL } from '@/core/api/productsApi';

/** Prefijo de las URLs públicas de las imágenes (`GET /files/product/:fileName`). */
const FILES_PREFIX = `${API_URL}/files/product/`;

/** Una foto recién tomada con la cámara vive en el dispositivo (`file://...`). */
export const isLocalImage = (image: string): boolean => image.startsWith('file://');

/**
 * Convierte una URL pública de imagen en el nombre de fichero que guarda la API.
 * Si ya es un nombre (o cualquier otra cadena), se devuelve tal cual.
 */
export const toImageName = (image: string): string =>
  image.startsWith(FILES_PREFIX) ? image.slice(FILES_PREFIX.length) : image;
