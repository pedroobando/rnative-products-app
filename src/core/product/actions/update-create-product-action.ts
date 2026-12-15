import { productsApi } from '@/core/api/productsApi';
import { tryCatch } from '@/utils/try-catch';
import { IProduct, ProductPayload } from '../interface/product.interface';
import { isLocalImage, toImageName } from '../utils/product-images';
import { uploadProductImage } from './upload-product-image-action';

export const updateCreateProduct = async (product: ProductPayload) => {
  //Validaciones (sobre una copia para no mutar el parámetro original):
  const data: Partial<IProduct> = {
    ...product,
    stock: isNaN(Number(product.stock)) ? 0 : Number(product.stock),
    price: isNaN(Number(product.price)) ? 0 : Number(product.price),
    // `gender` puede llegar null desde el formulario: la API no lo acepta.
    gender: product.gender ?? undefined,
    // Fotos locales → se suben; URLs existentes → nombre de fichero.
    // Sin `images` en el payload no se toca la galería (undefined no se serializa en JSON).
    images: product.images ? await resolveImages(product.images) : undefined,
  };

  if (data.id && data.id !== 'new') {
    return await updateProduct(data);
  }

  return await createProduct(data);
};

/**
 * Sube las fotos locales y devuelve la lista completa de nombres a guardar.
 * Si una subida falla, `Promise.all` rechaza y el producto no se guarda.
 */
const resolveImages = (images: string[]): Promise<string[]> =>
  Promise.all(
    images.map((image) => (isLocalImage(image) ? uploadProductImage(image) : toImageName(image))),
  );

const updateProduct = async (product: Partial<IProduct>) => {
  const { id, user, ...rest } = product;

  const [productData, error] = await tryCatch(productsApi.patch<IProduct>(`/products/${id}`, rest));

  if (error) {
    // console.log('[updateProduct]', error.message);
    throw error;
  }

  // console.log(productData?.data);
  return productData?.data;
};

const createProduct = async (product: Partial<IProduct>) => {
  const { id, user, ...rest } = product;

  const [productData, error] = await tryCatch(productsApi.post<IProduct>(`/products`, rest));

  if (error) {
    // console.error('[createProduct]', error.message);
    throw error;
  }

  return productData?.data;
};
