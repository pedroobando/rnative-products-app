import { Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Alert, Pressable, StyleSheet, View } from 'react-native';

import { ProductForm, type ProductFormValues, useProductbyId } from '@/presentation/products';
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

  const { productQuery } = useProductbyId(isNew ? '' : id);
  const product = productQuery.data;

  // TODO: integrar con la API (POST /products y PATCH /products/:id) cuando esté disponible.
  const handleSubmit = (values: ProductFormValues) => {
    console.log('[ProductScreen] datos del formulario:', isNew ? 'nuevo' : id, values);
    Alert.alert(
      isNew ? 'Producto listo' : 'Cambios listos',
      'Los datos se validaron correctamente. La integración con la API está pendiente.',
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
