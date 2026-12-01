import { useEffect } from 'react';

import { useFonts } from 'expo-font';
import { useColorScheme } from 'react-native';

import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import * as SplashScreen from 'expo-splash-screen';

// import { AnimatedSplashOverlay } from '@/components/animated-icon';
// import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const [loaded, error] = useFonts({
    KanitRegular: require('../../assets/fonts/Kanit-Regular.ttf'),
    KanitThin: require('../../assets/fonts/Kanit-Thin.ttf'),
    KanitBold: require('../../assets/fonts/Kanit-Bold.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}></Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
