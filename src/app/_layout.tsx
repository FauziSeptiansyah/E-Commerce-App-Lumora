// app/_layout.tsx
import { DefaultTheme, ThemeProvider } from 'expo-router';
import { Cormorant_500Medium } from '@expo-google-fonts/cormorant/500Medium';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { I18nProvider } from '@/i18n';
import "@/global.css";

// The design is light only, like the website, so the system dark mode is ignored.
const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: '#faf9f7', card: '#ffffff', text: '#1c1a17', border: '#e5e1da' },
};

export default function RootLayout() {
  const [loaded] = useFonts({
    Cormorant_500Medium,
    SpaceMono: require('../../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  return (
    <I18nProvider>
    <ThemeProvider value={theme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Tabs utama */}
        <Stack.Screen name="(tabs)" />

        {/* Standalone pages */}
        <Stack.Screen name="checkout" />
        <Stack.Screen name="gift-card-voucher" />
        <Stack.Screen name="notification" />

        {/* Error page */}
        <Stack.Screen name="+not-found" options={{ headerShown: true, title: "Not Found" }} />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
    </I18nProvider>
  );
}
