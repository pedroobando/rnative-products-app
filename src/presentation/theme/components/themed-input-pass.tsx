import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useTheme } from '@/presentation/theme/hooks/use-theme';
import { ThemedInput, type ThemedInputProps } from './themed-input';

export type ThemedInputPassProps = Omit<ThemedInputProps, 'secureTextEntry' | 'endAdornment'>;

/**
 * Campo de contraseña: hereda de ThemedInput y añade un icono
 * para mostrar u ocultar el texto al presionarlo.
 */
export function ThemedInputPass(props: ThemedInputPassProps) {
  const theme = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <ThemedInput
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      secureTextEntry={!isVisible}
      endAdornment={
        <Pressable
          onPress={() => setIsVisible(prev => !prev)}
          accessibilityRole="button"
          accessibilityLabel={isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          hitSlop={8}
          style={styles.icon}
        >
          <SymbolView
            name={
              isVisible
                ? { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }
                : { ios: 'eye', android: 'visibility', web: 'visibility' }
            }
            size={20}
            tintColor={theme.textSecondary}
            resizeMode="scaleAspectFit"
          />
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  icon: {
    marginLeft: 8,
  },
});
