import { Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Alert, Pressable, StyleSheet, View } from 'react-native';

import { ProductForm, type ProductFormValues, useProductbyId } from '@/presentation/product';
import { ThemedText, useTheme } from '@/presentation/theme';

/**
 * Pantalla de edición y creación de producto.
 * - `/product/new` → formulario en blanco (modo nuevo).
 * - `/product/:id` → carga el producto y lo muestra en el formulario (modo edición).
 */
const ProductScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === 'new';
  const theme = useTheme();

  const { productQuery, productMutation } = useProductbyId(isNew ? '' : id);
  const product = productQuery.data;

  const handleSubmit = (values: ProductFormValues) => {
    productMutation.mutate(
      { ...values, id: isNew ? undefined : product?.id },
      {
        onSuccess: () => {
          Alert.alert(
            isNew ? 'Producto creado' : 'Cambios guardados',
            'El producto se guardó correctamente.',
          );
        },
      },
    );
  };

  const cameraButton = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Cambiar imagen"
      hitSlop={8}
      style={styles.headerButton}
    >
      <SymbolView
        name={{ ios: 'camera', android: 'photo_camera', web: 'photo_camera' }}
        size={24}
        tintColor={theme.primary}
      />
    </Pressable>
  );

  if (isNew) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Nuevo producto', headerRight: () => cameraButton }} />
        <ProductForm key="new" onSubmit={handleSubmit} />
      </View>
    );
  }

  if (productQuery.isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Producto' }} />
        <ActivityIndicator />
      </View>
    );
  }

  if (productQuery.isError || !product) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Producto' }} />
        <ThemedText type="small">No se pudo cargar el producto.</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: product.title, headerRight: () => cameraButton }} />
      <ProductForm key={product.id} initialProduct={product} onSubmit={handleSubmit} />
    </View>
  );
};

export default ProductScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButton: {
    padding: 4,
  },
});
