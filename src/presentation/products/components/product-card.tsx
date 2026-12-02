import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText, useTheme } from '@/presentation/theme';

interface ProductCardProps {
  title: string;
  image?: string;
}

const getRandomImage = () =>
  `https://picsum.photos/seed/${Date.now()}-${Math.floor(Math.random() * 100000)}/400/500`;

export const ProductCard = ({ title, image }: ProductCardProps) => {
  const { backgroundElement, text } = useTheme();
  const hasFallback = useRef(false);
  const [source, setSource] = useState<{ uri: string }>(
    image ? { uri: image } : { uri: getRandomImage() },
  );

  return (
    <View style={[styles.card, { backgroundColor: backgroundElement }]}>
      <Image
        source={source}
        style={styles.image}
        contentFit="contain"
        transition={200}
        accessibilityLabel={title}
        onError={() => {
          // Si la imagen no existe o falla la carga, se muestra una aleatoria (solo una vez)
          if (hasFallback.current) return;
          hasFallback.current = true;
          setSource({ uri: getRandomImage() });
        }}
      />
      <ThemedText style={[styles.title, { color: text }]} numberOfLines={3}>
        {title}
      </ThemedText>
    </View>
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
