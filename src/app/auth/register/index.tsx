import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { authRegister } from '@/core/auth';
import { useAuthStore } from '@/presentation/auth';
import {
  ThemedButton,
  ThemedInput,
  ThemedInputPass,
  ThemedLink,
  useColorScheme,
  useTheme,
} from '@/presentation/theme';
import { router } from 'expo-router';

const RegisterScreen = () => {
  const theme = useTheme();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const { changeStatus } = useAuthStore();

  const [isPosting, setIsPosting] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const isDark = scheme === 'dark';

  // TODO: Conectar con la API cuando el servicio de autenticación esté listo.
  const handleRegister = async () => {
    const { email, fullName, password } = form;
    if (isPosting) {
      return;
    }

    if (password.length <= 0 || email.length <= 0 || fullName.length <= 0) {
      return;
    }

    setIsPosting(true);
    const wasSuccessfull = await authRegister(fullName, email, password);
    setIsPosting(false);

    if (wasSuccessfull) {
      changeStatus(wasSuccessfull.token, wasSuccessfull.user);
      router.replace('/(products-app)/(home)');
    } else {
      Alert.alert(`Error`, 'Usuario o contrase~na no son validas.');
    }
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
          <Text style={[styles.title, { color: theme.text }]}>Crear cuenta</Text>
          <Text style={[styles.subtitle, { color: theme.subtitle }]}>
            Por favor, complete sus datos para registrarse
          </Text>

          <View style={styles.form}>
            <ThemedInput
              placeholder="Nombre completo"
              value={form.fullName}
              onChangeText={(value) => setForm({ ...form, fullName: value })}
              autoCapitalize="words"
              autoComplete="name"
              placeholderTextColor={theme.placeholder}
              containerStyle={[styles.input, { borderColor: theme.border }]}
              style={styles.inputText}
              startAdornment={
                <SymbolView
                  name={{ ios: 'person', android: 'person', web: 'person' }}
                  size={20}
                  tintColor={theme.icon}
                  style={styles.inputIcon}
                  resizeMode="scaleAspectFit"
                />
              }
            />

            <ThemedInput
              placeholder="Correo electrónico"
              value={form.email}
              onChangeText={(value) => setForm({ ...form, email: value })}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              placeholderTextColor={theme.placeholder}
              containerStyle={[styles.input, { borderColor: theme.border }]}
              style={styles.inputText}
              startAdornment={
                <SymbolView
                  name={{ ios: 'envelope', android: 'mail', web: 'mail' }}
                  size={20}
                  tintColor={theme.icon}
                  style={styles.inputIcon}
                  resizeMode="scaleAspectFit"
                />
              }
            />

            <ThemedInputPass
              placeholder="Contraseña"
              value={form.password}
              onChangeText={(value) => setForm({ ...form, password: value })}
              autoComplete="new-password"
              placeholderTextColor={theme.placeholder}
              containerStyle={[styles.input, { borderColor: theme.border }]}
              style={styles.inputText}
              startAdornment={
                <SymbolView
                  name={{ ios: 'lock', android: 'lock', web: 'lock' }}
                  size={20}
                  tintColor={theme.icon}
                  style={styles.inputIcon}
                  resizeMode="scaleAspectFit"
                />
              }
            />

            <ThemedButton
              title="Registrarse"
              onPress={handleRegister}
              style={styles.button}
              icon={
                <SymbolView
                  name={{ ios: 'person.badge.plus', android: 'person_add', web: 'person_add' }}
                  size={22}
                  tintColor="#FFFFFF"
                  weight="semibold"
                />
              }
            />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.text }]}>¿Ya tienes cuenta? </Text>
            {/* `dismissTo` hace pop en el Stack hasta llegar a /auth/login en lugar de
                apilar una segunda copia de la pantalla de login. */}
            <ThemedLink href="/auth/login" title="Ingresa" dismissTo />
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
    marginTop: 16,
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
});

export default RegisterScreen;
