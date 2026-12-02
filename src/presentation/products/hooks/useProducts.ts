import { getProducts } from '@/core/product';
import { useInfiniteQuery } from '@tanstack/react-query';

// export const useProducts = () => {
//   const productsQuery = useInfiniteQuery({
//     queryKey: ['products', 'infinite'],
//     queryFn: ({ pageParam }) => getProducts(20, pageParam * 20),
//     staleTime: 1000 * 60 * 60,
//     initialPageParam: 0,
//     getNextPageParam: (lastPage, allPages) => allPages.length,
//   });

//   return {
//     productsQuery,
//     //method
//     loadNextPage: productsQuery.fetchNextPage,
//   };
// };

const PAGE_SIZE = 10;

export const useProducts = () => {
  const productsQuery = useInfiniteQuery({
    queryKey: ['products', 'infinite'],
    queryFn: ({ pageParam }) => getProducts(PAGE_SIZE, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < PAGE_SIZE ? undefined : allPages.length * PAGE_SIZE,
    staleTime: 1000 * 60 * 5, // ajusta según necesidad
  });

  const loadNextPage = () => {
    if (!productsQuery.hasNextPage || productsQuery.isFetchingNextPage) return;
    return productsQuery.fetchNextPage();
  };

  return {
    productsQuery,
    loadNextPage,
  };
};
