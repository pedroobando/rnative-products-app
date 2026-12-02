import { Image } from 'expo-image';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText, useTheme } from '@/presentation/theme';

interface ProductGalleryProps {
  images: string[];
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SCREEN_WIDTH * 0.8;

/** Carrusel horizontal de solo lectura con las imágenes del producto. */
export const ProductGallery = ({ images }: ProductGalleryProps) => {
  const theme = useTheme();

  if (images.length === 0) {
    return (
      <View style={[styles.item, styles.empty, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="small">Sin imágenes</ThemedText>
      </View>
    );
  }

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
});
