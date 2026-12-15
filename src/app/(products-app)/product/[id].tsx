import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';

import { useCameraStore } from '@/presentation/camera';
import { ProductForm, type ProductFormValues, useProductbyId } from '@/presentation/product';
import { CameraButton, ThemedText, useTheme } from '@/presentation/theme';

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

  // Las fotos temporales son de un solo producto: se vacían al entrar y al salir.
  const clearImages = useCameraStore((state) => state.clearImages);
  const selectedImages = useCameraStore((state) => state.selectedImages);
  const removeSelectedImage = useCameraStore((state) => state.removeSelectedImage);

  // URLs de imágenes ya guardadas que el usuario ha quitado: se aplican al guardar.
  // Guardadas con el `id` al que pertenecen: al cambiar de producto no se arrastran.
  const [removed, setRemoved] = useState<{ forId: string; uris: string[] }>({
    forId: '',
    uris: [],
  });
  const removedImages = removed.forId === id ? removed.uris : [];

  useEffect(() => {
    clearImages();
    return () => clearImages();
  }, [id, clearImages]);

  const removeImage = (uri: string) => {
    if (selectedImages.includes(uri)) {
      removeSelectedImage(uri);
    } else {
      setRemoved((prev) => {
        const current = prev.forId === id ? prev.uris : [];
        return current.includes(uri) ? prev : { forId: id, uris: [...current, uri] };
      });
    }
  };

  const resetRemoved = () => setRemoved({ forId: '', uris: [] });

  const handleSubmit = (values: ProductFormValues) => {
    productMutation.mutate(
      {
        ...values,
        id: isNew ? undefined : product?.id,
        // Lista completa: existentes (menos las quitadas) + fotos nuevas. Sin esto el PATCH borra las imágenes.
        images: [
          ...(product?.images ?? []).filter((uri) => !removedImages.includes(uri)),
          ...selectedImages,
        ],
      },
      {
        onSuccess: (savedProduct) => {
          resetRemoved();
          if (isNew && savedProduct?.id) {
            // Pasa al modo edición del producto recién creado para evitar duplicados.
            router.replace(`/product/${savedProduct.id}`);
          }
          Alert.alert(
            isNew ? 'Producto creado' : 'Cambios guardados',
            'El producto se guardó correctamente.',
          );
        },
      },
    );
  };

  if (isNew) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Stack.Screen
          options={{
            title: 'Nuevo producto',
            headerRight: () => <CameraButton onPress={() => router.push('/camera')} />,
          }}
        />
        <ProductForm key="new" onRemoveImage={removeImage} onSubmit={handleSubmit} />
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
      <Stack.Screen
        options={{
          title: product.title,
          headerRight: () => <CameraButton onPress={() => router.push('/camera')} />,
        }}
      />
      <ProductForm
        key={product.id}
        initialProduct={product}
        removedImages={removedImages}
        onRemoveImage={removeImage}
        onSubmit={handleSubmit}
      />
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
});
