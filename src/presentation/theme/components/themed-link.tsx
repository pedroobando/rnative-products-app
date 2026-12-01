import { type Href, Link } from 'expo-router';
import { type ComponentProps, useState } from 'react';
import { type StyleProp, StyleSheet, Text, type TextStyle } from 'react-native';

import { useTheme } from '@/presentation/theme/hooks/use-theme';

export type ThemedLinkProps = Omit<ComponentProps<typeof Link>, 'children' | 'style'> & {
  /** Ruta a la que se redirige al presionar el enlace. */
  href: Href;
  /** Texto del enlace. */
  title: string;
  /** Estilos aplicados al contenedor del enlace. */
  style?: StyleProp<TextStyle>;
  /** Estilos aplicados al texto. */
  textStyle?: StyleProp<TextStyle>;
};

/**
 * Enlace de texto con soporte de tema claro/oscuro que navega a `href`.
 *
 * Usa el `Link` de expo-router para que en web se renderice un `<a href>` real
 * (accesible, clic medio para abrir en otra pestaña y prefetch) y en nativo
 * realize la navegación interna manteniendo el estado de la app.
 */
export function ThemedLink({ href, title, style, textStyle, onPressIn, onPressOut, ...rest }: ThemedLinkProps) {
  const theme = useTheme();
  const [pressed, setPressed] = useState(false);

  return (
    <Link
      accessibilityRole="link"
      href={href}
      onPressIn={(event) => {
        setPressed(true);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setPressed(false);
        onPressOut?.(event);
      }}
      style={[{ opacity: pressed ? PRESSED_OPACITY : 1 }, style]}
      {...rest}
    >
      <Text style={[styles.text, { color: theme.primary }, textStyle]}>{title}</Text>
    </Link>
  );
}

const PRESSED_OPACITY = 0.7;

const styles = StyleSheet.create({
  text: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
  },
});
