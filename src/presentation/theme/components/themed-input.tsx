import { type ReactNode } from 'react';
import { StyleSheet, Text, TextInput, type TextInputProps, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/presentation/theme/hooks/use-theme';

export type ThemedInputProps = TextInputProps & {
  /** Estilos aplicados al contenedor (borde, fondo, etc.) */
  containerStyle?: StyleProp<ViewStyle>;
  /** Elemento opcional renderizado a la izquierda del campo (ej. un icono). */
  startAdornment?: ReactNode;
  /** Elemento opcional renderizado a la derecha del campo (ej. un icono). */
  endAdornment?: ReactNode;
  /** Estilos aplicados al wrapper externo (campo + mensaje de error). */
  wrapperStyle?: StyleProp<ViewStyle>;
  /** Mensaje de error. Si existe, el borde se pinta en rojo y el texto se muestra debajo del campo. */
  error?: string;
};

export function ThemedInput({
  style,
  containerStyle,
  startAdornment,
  endAdornment,
  error,
  wrapperStyle,
  ...rest
}: ThemedInputProps) {
  const theme = useTheme();
  const hasError = Boolean(error);

  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
          containerStyle,
          hasError && { borderColor: theme.error },
        ]}
      >
        {startAdornment}
        <TextInput
          placeholderTextColor={theme.textSecondary}
          style={[styles.input, { color: theme.text }, style]}
          aria-invalid={hasError}
          {...rest}
        />
        {endAdornment}
      </View>
      {hasError && (
        <Text accessibilityRole="alert" style={[styles.errorText, { color: theme.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 4,
  },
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
  errorText: {
    fontSize: 13,
    paddingHorizontal: 4,
  },
});
