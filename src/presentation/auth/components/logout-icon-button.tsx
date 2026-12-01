import { SymbolView } from 'expo-symbols';
import { Alert, Pressable, StyleSheet } from 'react-native';

import { useAuthStore } from '@/presentation/auth/store/useAuthStore';
import { useTheme } from '@/presentation/theme';

export const LogoutIconButton = () => {
  const { logout } = useAuthStore();
  const theme = useTheme();

  const handleLogout = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir de la aplicación?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Salir',
        style: 'destructive',
        // Al cambiar el status a 'unauthenticated', el layout redirige a /auth/login
        onPress: () => logout(),
      },
    ]);
  };

  return (
    <Pressable
      onPress={handleLogout}
      accessibilityRole="button"
      accessibilityLabel="Cerrar sesión"
      hitSlop={10}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <SymbolView
        name={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
        size={22}
        tintColor={theme.icon}
        resizeMode="scaleAspectFit"
      />
    </Pressable>
  );
};

export default LogoutIconButton;

const styles = StyleSheet.create({
  button: {
    padding: 6,
    marginRight: 8,
  },
  pressed: {
    opacity: 0.6,
  },
});
