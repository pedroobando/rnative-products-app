import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedInput, ThemedInputPass, useColorScheme, useTheme } from '@/presentation/theme';

const LoginScreen = () => {
  const theme = useTheme();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isDark = scheme === 'dark';

  const borderColor = isDark ? '#7C879E' : '#DCE0E7';
  const iconColor = isDark ? '#E7EAF0' : '#2B2F36';
  const placeholderColor = isDark ? '#7F8BA3' : '#8D93A1';
  const subtitleColor = isDark ? '#B7C0D2' : '#6C7280';

  // TODO: Conectar con la API cuando el servicio de autenticación esté listo.
  const handleLogin = () => {
    console.log('Login pendiente de conexión', { email, password: password.length > 0 });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={[styles.title, { color: theme.text }]}>Ingresar</Text>
          <Text style={[styles.subtitle, { color: subtitleColor }]}>
            Por favor, ingrese para continuar
          </Text>

          <View style={styles.form}>
            <ThemedInput
              placeholder="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              placeholderTextColor={placeholderColor}
              containerStyle={[styles.input, { borderColor }]}
              style={styles.inputText}
              startAdornment={
                <SymbolView
                  name={{ ios: 'envelope', android: 'mail', web: 'mail' }}
                  size={20}
                  tintColor={iconColor}
                  style={styles.inputIcon}
                  resizeMode="scaleAspectFit"
                />
              }
            />

            <ThemedInputPass
              placeholder="Contraseña"
              value={password}
              onChangeText={setPassword}
              autoComplete="password"
              placeholderTextColor={placeholderColor}
              containerStyle={[styles.input, { borderColor }]}
              style={styles.inputText}
              startAdornment={
                <SymbolView
                  name={{ ios: 'lock', android: 'lock', web: 'lock' }}
                  size={20}
                  tintColor={iconColor}
                  style={styles.inputIcon}
                  resizeMode="scaleAspectFit"
                />
              }
            />

            <Pressable
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={handleLogin}
            >
              <Text style={styles.buttonText}>Ingresar</Text>
              <SymbolView
                name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                size={22}
                tintColor="#FFFFFF"
                weight="semibold"
              />
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.text }]}>¿No tienes cuenta? </Text>
            <Pressable onPress={() => router.push('/auth/register')}>
              <Text style={[styles.footerLink, { color: theme.primary }]}>Crea una</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: 'KanitBold',
    fontSize: 36,
    lineHeight: 44,
  },
  subtitle: {
    fontFamily: 'KanitRegular',
    fontSize: 18,
    lineHeight: 26,
    marginTop: 2,
  },
  form: {
    marginTop: 32,
    gap: 16,
  },
  input: {
    height: 56,
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputText: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
    paddingVertical: 0,
  },
  button: {
    height: 54,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'KanitBold',
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 48,
  },
  footerText: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
  },
  footerLink: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
  },
});

export default LoginScreen;
