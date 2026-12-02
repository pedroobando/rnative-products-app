import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { IProduct } from '@/core/product';
import { ProductList } from '@/presentation/products/components/product-list';
import { useProducts } from '@/presentation/products/hooks/useProducts';
import { ThemedText, useTheme } from '@/presentation/theme';
import { hexToRgba } from '@/utils/hex-to-rgba';

const HomeScreen = () => {
  const { productsQuery, loadNextPage } = useProducts();
  const theme = useTheme();

  const products = productsQuery.data?.pages.flat() ?? [];

  const goToProduct = (product: IProduct) =>
    router.push({ pathname: '/(products-app)/product/[id]', params: { id: product.id } });

  const goToNewProduct = () =>
    router.push({ pathname: '/(products-app)/product/[id]', params: { id: 'new' } });

  return (
    <View style={styles.container}>
      <ProductList
        products={products}
        isLoading={productsQuery.isLoading}
        isFetchingNextPage={productsQuery.isFetchingNextPage}
        isRefreshing={productsQuery.isRefetching && !productsQuery.isFetchingNextPage}
        onRefresh={() => productsQuery.refetch()}
        onEndReached={loadNextPage}
        onProductPress={goToProduct}
      />

      {/* Botón flotante de creación de producto */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Crear producto"
        onPress={goToNewProduct}
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: hexToRgba(theme.primary, 0.85),
            shadowColor: theme.primary,
          },
          pressed && styles.fabPressed,
        ]}
      >
        <ThemedText style={[styles.fabIcon, { color: theme.background }]}>+</ThemedText>
      </Pressable>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.8,
  },
  fabIcon: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '300',
  },
});
