import { type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  Text,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/presentation/theme/hooks/use-theme';

export type ThemedButtonVariant = 'primary' | 'outline';

export type ThemedButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** Texto del botón. */
  title: string;
  /** Estilo visual: relleno (primary) o solo borde (outline). */
  variant?: ThemedButtonVariant;
  /** Icono opcional renderizado después del texto (ej. un SymbolView). */
  icon?: ReactNode;
  /** Muestra un spinner y bloquea la pulsación. */
  loading?: boolean;
  /** Estilos aplicados al contenedor Pressable. */
  style?: StyleProp<ViewStyle>;
  /** Estilos aplicados al texto. */
  textStyle?: StyleProp<TextStyle>;
};

/**
 * Botón con soporte de tema claro/oscuro, variantes, icono y estado de carga.
 */
export function ThemedButton({
  title,
  variant = 'primary',
  icon,
  loading = false,
  disabled,
  style,
  textStyle,
  ...rest
}: ThemedButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  const isOutline = variant === 'outline';

  const foregroundColor = isOutline ? theme.primary : '#FFFFFF';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        isOutline
          ? { borderWidth: 1, borderColor: theme.primary, backgroundColor: 'transparent' }
          : { backgroundColor: theme.primary },
        pressed && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={foregroundColor} />
      ) : (
        <>
          <Text style={[styles.text, { color: foregroundColor }, textStyle]}>{title}</Text>
          {icon}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontFamily: 'KanitRegular',
    fontSize: 18,
  },
});
