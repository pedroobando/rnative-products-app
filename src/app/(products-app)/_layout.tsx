import { useAuthStore } from '@/presentation/auth';
import { ThemedView } from '@/presentation/theme';
import { Redirect, Stack } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator } from 'react-native';

const CheckAuthLayout = () => {
  const { status, checkStatus } = useAuthStore();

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
    <Stack screenOptions={{ headerShadowVisible: false, headerShown: false }}>
      <Stack.Screen name="(home)/index" options={{ title: 'Products' }} />
    </Stack>
  );
};

export default CheckAuthLayout;
