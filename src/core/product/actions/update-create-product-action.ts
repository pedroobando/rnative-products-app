import { productsApi } from '@/core/api/productsApi';
import { tryCatch } from '@/utils/try-catch';
import { IProduct, ProductPayload } from '../interface/product.interface';

export const updateCreateProduct = async (product: ProductPayload) => {
  //Validaciones (sobre una copia para no mutar el parámetro original):
  const data: Partial<IProduct> = {
    ...product,
    stock: isNaN(Number(product.stock)) ? 0 : Number(product.stock),
    price: isNaN(Number(product.price)) ? 0 : Number(product.price),
    // `gender` puede llegar null desde el formulario: la API no lo acepta.
    gender: product.gender ?? undefined,
  };

  if (data.id && data.id !== 'new') {
    return await updateProduct(data);
  }

  return await createProduct(data);
};

const updateProduct = async (product: Partial<IProduct>) => {
  const { id, images = [], user, ...rest } = product;

  const [productData, error] = await tryCatch(
    productsApi.patch<IProduct>(`/products/${id}`, {
      // TODO: Imagenes
      ...rest,
    }),
  );

  if (error) {
    // console.log('[updateProduct]', error.message);
    throw error;
  }

  // console.log(productData?.data);
  return productData?.data;
};

const createProduct = async (product: Partial<IProduct>) => {
  const { id, images = [], user, ...rest } = product;

  const [productData, error] = await tryCatch(
    productsApi.post<IProduct>(`/products`, {
      // TODO: Imagenes
      ...rest,
    }),
  );

  if (error) {
    // console.error('[createProduct]', error.message);
    throw error;
  }

  return productData?.data;
};
