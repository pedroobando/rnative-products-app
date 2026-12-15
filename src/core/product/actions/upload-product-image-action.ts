import { productsApi } from '@/core/api/productsApi';

/** Respuesta de `POST /files/product` (201): nombre del fichero guardado en el servidor. */
interface UploadProductImageResponse {
  image: string;
}

/**
 * Sube una foto local (`file://...`) al servidor y devuelve el nombre con el que
 * se guarda (p. ej. `833b202c-....png`). Ese nombre es el que se persiste en `images`.
 */
export const uploadProductImage = async (uri: string): Promise<string> => {
  const form = new FormData();
  // En React Native un fichero se adjunta con `{ uri, name, type }`.
  form.append('file', {
    uri,
    name: `photo-${Date.now()}.jpg`,
    type: 'image/jpeg',
  } as unknown as Blob);

  // No se fuerza `Content-Type`: el cliente añade el `boundary` del multipart.
  const { data } = await productsApi.post<UploadProductImageResponse>('/files/product', form);

  return data.image;
};
