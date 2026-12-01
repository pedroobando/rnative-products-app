import { type ReactNode } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/presentation/theme/hooks/use-theme';

export type ThemedInputProps = TextInputProps & {
  /** Estilos aplicados al contenedor (borde, fondo, etc.) */
  containerStyle?: StyleProp<ViewStyle>;
  /** Elemento opcional renderizado a la izquierda del campo (ej. un icono). */
  startAdornment?: ReactNode;
  /** Elemento opcional renderizado a la derecha del campo (ej. un icono). */
  endAdornment?: ReactNode;
};

export function ThemedInput({
  style,
  containerStyle,
  startAdornment,
  endAdornment,
  ...rest
}: ThemedInputProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
        containerStyle,
      ]}
    >
      {startAdornment}
      <TextInput
        placeholderTextColor={theme.textSecondary}
        style={[styles.input, { color: theme.text }, style]}
        {...rest}
      />
      {endAdornment}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 12,
  },
});
