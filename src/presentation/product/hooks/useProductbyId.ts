// import { getProductById } from '@/core/product/actions/get-product-by-id-actions';
import { getProductById, updateCreateProduct } from '@/core/product';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

import { useCameraStore } from '@/presentation/camera';
import type { ProductFormValues } from '../schemas/product-form.schema';

/** Payload que se guarda: los valores del formulario, con `id` solo en edición. */
export type SaveProductPayload = ProductFormValues & { id?: string; images?: string[] };

export const useProductbyId = (productId: string) => {
  const queryClient = useQueryClient();

  const productQuery = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId,
    staleTime: 1000 * 60 * 15, // ajusta según necesidad
  });

  const productMutation = useMutation({
    mutationFn: (data: SaveProductPayload) => updateCreateProduct(data),

    onSuccess(savedProduct) {
      // Las fotos ya están subidas y guardadas en el producto: se vacía la selección temporal.
      useCameraStore.getState().clearImages();
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['products', 'infinite'] });
      // console.log(`Producto Guardado ${savedProduct?.title ?? ''} correctamente`);
    },

    onError(error) {
      const serverMessage = isAxiosError(error)
        ? (error.response?.data as { message?: string | string[] } | undefined)?.message
        : undefined;
      const message = Array.isArray(serverMessage)
        ? serverMessage.join('\n')
        : (serverMessage ?? error.message);
      console.log(`No se pudo guardar el producto ${message}`);
    },
  });

  return {
    productQuery,
    productMutation,
  };
};
