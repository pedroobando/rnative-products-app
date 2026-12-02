import { Image, type ImageSource } from 'expo-image';
import { useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText, useTheme } from '@/presentation/theme';

interface ProductCardProps {
  title: string;
  image?: string;
  onPress?: () => void;
}

const noProductImage = require('@/assets/images/no-product-image.png') as ImageSource;

export const ProductCard = ({ title, image, onPress }: ProductCardProps) => {
  const { backgroundElement, text } = useTheme();
  const hasFallback = useRef(false);
  const [source, setSource] = useState<ImageSource>(
    image ? { uri: image } : noProductImage,
  );

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Ver ${title}`}
      onPress={onPress}
      style={[styles.card, { backgroundColor: backgroundElement }]}
    >
      <Image
        source={source}
        style={styles.image}
        contentFit="contain"
        transition={200}
        accessibilityLabel={title}
        onError={() => {
          // Si la imagen no existe o falla la carga, se muestra la imagen por defecto (solo una vez)
          if (hasFallback.current) return;
          hasFallback.current = true;
          setSource(noProductImage);
        }}
      />
      <ThemedText style={[styles.title, { color: text }]} numberOfLines={3}>
        {title}
      </ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 220,
  },
  title: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 8,
  },
});
