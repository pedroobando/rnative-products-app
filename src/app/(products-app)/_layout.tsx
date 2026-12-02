import { LogoutIconButton, useAuthStore } from '@/presentation/auth';
import { ThemedView, useTheme } from '@/presentation/theme';
import { useColorScheme } from '@/presentation/theme/hooks/use-color-scheme';
import { Redirect, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator } from 'react-native';

const CheckAuthLayout = () => {
  const { status, checkStatus } = useAuthStore();

  const { background } = useTheme();
  const scheme = useColorScheme();

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  if (status === 'checking') {
    return (
      <ThemedView
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 5 }}
      >
        <ActivityIndicator />
      </ThemedView>
    );
  }

  if (status === 'unauthenticated') {
    return <Redirect href={`/auth/login`} />;
  }

  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: background,
          },
          contentStyle: {
            backgroundColor: background,
          },
        }}
      >
        <Stack.Screen
          name="(home)/index"
          options={{ title: 'Productos', headerLeft: () => <LogoutIconButton /> }}
        />
      </Stack>
    </>
  );
};

export default CheckAuthLayout;
