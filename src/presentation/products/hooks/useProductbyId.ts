// import { getProductById } from '@/core/product/actions/get-product-by-id-actions';
import { getProductById } from '@/core/product';
import { useQuery } from '@tanstack/react-query';

export const useProductbyId = (productId: string) => {
  const productQuery = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId,
    staleTime: 1000 * 60 * 15, // ajusta según necesidad
  });

  return {
    productQuery,
  };
};
