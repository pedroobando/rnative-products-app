import { getProductById } from '@/core/product/actions/get-product-by-id-actions';
import { useQuery } from '@tanstack/react-query';

export const useProductbyId = (id: string) => {
  const productQuery = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // ajusta según necesidad
  });

  return {
    productQuery,
  };
};
