import { API_URL } from '@/core/api/productsApi';
import { productsApi } from '@/core/auth';
import { tryCatch } from '@/utils/try-catch';
import { isAxiosError } from 'axios';
import { type IProduct } from '../interface/product.interface';

export const getProductById = async (idOrSlug: string): Promise<IProduct> => {
  const [dataProd, errorProd] = await tryCatch(productsApi.get<IProduct>(`/products/${idOrSlug}`));

  if (errorProd) {
    if (isAxiosError(errorProd) && errorProd.response?.status === 404) {
      const notFoundError = new Error(`Product Id ${idOrSlug} not found`);
      console.error('[getProductById]', notFoundError.message);
      throw notFoundError;
    }

    console.error('[getProductById] Error al obtener el producto:', errorProd.message);
    throw errorProd;
  }

  return {
    ...dataProd.data,
    images: dataProd.data.images.map((image) => `${API_URL}/files/products/${image}`),
  };
};
