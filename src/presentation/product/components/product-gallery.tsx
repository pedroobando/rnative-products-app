import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Alert, Dimensions, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText, useTheme } from '@/presentation/theme';

interface ProductGalleryProps {
  images: string[];
  /** Si se envía, cada imagen muestra un botón para quitarla (tras confirmar). */
  onRemove?: (image: string) => void;
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SCREEN_WIDTH * 0.8;

/** Carrusel horizontal con las imágenes del producto. */
export const ProductGallery = ({ images, onRemove }: ProductGalleryProps) => {
  const theme = useTheme();

  if (images.length === 0) {
    return (
      <View style={[styles.item, styles.empty, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="small">Sin imágenes</ThemedText>
      </View>
    );
  }

  const confirmRemove = (uri: string) => {
    Alert.alert('Quitar imagen', '¿Quitar esta imagen del producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: () => onRemove?.(uri) },
    ]);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={ITEM_WIDTH + 12}
      decelerationRate="fast"
      contentContainerStyle={styles.content}
    >
      {images.map((uri) => (
        <View key={uri} style={[styles.item, { backgroundColor: theme.backgroundElement }]}>
          <Image source={{ uri }} style={styles.image} contentFit="contain" transition={200} />

          {onRemove && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Quitar imagen"
              onPress={() => confirmRemove(uri)}
              hitSlop={8}
              style={styles.removeButton}
            >
              <SymbolView
                name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }}
                size={28}
                tintColor="#FFFFFF"
              />
            </Pressable>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingHorizontal: 16,
  },
  item: {
    width: ITEM_WIDTH,
    height: 260,
    borderRadius: 12,
    padding: 12,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  image: {
    flex: 1,
  },
  removeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
});
