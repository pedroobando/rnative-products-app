import { API_URL } from '@/core/api/productsApi';
import { productsApi } from '@/core/auth';
import { tryCatch } from '@/utils/try-catch';
import { type IProduct } from '../interface/product.interface';

export const getProducts = async (limit = 20, offset = 0): Promise<IProduct[]> => {
  const [dataProd, errorProd] = await tryCatch(
    productsApi.get<IProduct[]>('/products', {
      params: {
        limit,
        offset,
      },
    }),
  );

  if (errorProd) {
    console.error('[getProducts] Error al obtener los productos:', errorProd.message);
    throw errorProd;
  }

  return dataProd.data.map((product) => ({
    ...product,
    images: product.images.map((image) => `${API_URL}/files/products/${image}`),
  }));
};
