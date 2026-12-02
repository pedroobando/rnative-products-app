import { useCallback } from 'react';
import { ActivityIndicator, FlatList, ListRenderItem, StyleSheet, View } from 'react-native';

import type { IProduct } from '@/core/product';
import { ThemedText } from '@/presentation/theme';

import { ProductCard } from './product-card';

interface ProductListProps {
  products: IProduct[];
  isLoading: boolean;
  isFetchingNextPage: boolean;
  onEndReached: () => void;
}

const keyExtractor = (item: IProduct) => item.id;

export const ProductList = ({
  products,
  isLoading,
  isFetchingNextPage,
  onEndReached,
}: ProductListProps) => {
  const renderItem: ListRenderItem<IProduct> = useCallback(
    ({ item }) => <ProductCard title={item.title} image={item.images?.[0]} />,
    [],
  );

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;

    return (
      <View style={styles.footer}>
        <ActivityIndicator />
      </View>
    );
  };

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator />
        </View>
      );
    }

    return (
      <View style={styles.footer}>
        <ThemedText type="small">No hay productos para mostrar</ThemedText>
      </View>
    );
  };

  return (
    <FlatList
      data={products}
      keyExtractor={keyExtractor}
      numColumns={2}
      renderItem={renderItem}
      columnWrapperStyle={styles.columnWrapper}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      ListEmptyComponent={renderEmpty}
    />
  );
};

const styles = StyleSheet.create({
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
});
