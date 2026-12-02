import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';

import { useProducts } from '@/presentation/products/hooks/useProducts';
import { ProductCard } from '@/presentation/products/components/product-card';
import { ThemedText, useTheme } from '@/presentation/theme';
import { hexToRgba } from '@/utils/hex-to-rgba';

const HomeScreen = () => {
  const { productsQuery, loadNextPage } = useProducts();
  const theme = useTheme();

  const products = productsQuery.data?.pages.flat() ?? [];

  const handleEndReached = () => {
    loadNextPage();
  };

  const renderFooter = () => {
    if (!productsQuery.isFetchingNextPage) return null;

    return (
      <View style={styles.footer}>
        <ActivityIndicator />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard title={item.title} image={item.images?.[0]} />
        )}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          productsQuery.isLoading ? (
            <View style={styles.footer}>
              <ActivityIndicator />
            </View>
          ) : (
            <View style={styles.footer}>
              <ThemedText type="small">No hay productos para mostrar</ThemedText>
            </View>
          )
        }
      />

      {/* Botón flotante de creación de producto */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Crear producto"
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
  listContent: {
    padding: 12,
    paddingBottom: 96,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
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
