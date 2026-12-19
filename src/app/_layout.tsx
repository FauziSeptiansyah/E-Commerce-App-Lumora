// app/_layout.tsx
import { DefaultTheme, ThemeProvider } from 'expo-router';
import { Jost_200ExtraLight } from '@expo-google-fonts/jost/200ExtraLight';
import { Jost_200ExtraLight_Italic } from '@expo-google-fonts/jost/200ExtraLight_Italic';
import { Jost_300Light } from '@expo-google-fonts/jost/300Light';
import { Jost_400Regular } from '@expo-google-fonts/jost/400Regular';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { CatalogGate } from '@/components/layout/catalog-gate';
import { NotificationSync } from '@/features/notifications/sync';
import { SplashIntro } from '@/components/layout/splash-intro';
import { PushBridge } from '@/features/push/push-bridge';
import { I18nProvider } from '@/i18n';
import "@/global.css";

// The design is light only, like the website, so the system dark mode is ignored.
const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: '#f4f2ee', card: '#f4f2ee', text: '#141414', border: '#dedbd5' },
};

export default function RootLayout() {
  const [loaded] = useFonts({
    Jost_200ExtraLight, Jost_200ExtraLight_Italic, Jost_300Light, Jost_400Regular,
  });

  if (!loaded) return null;

  return (
    <I18nProvider>
    <ThemeProvider value={theme}>
      <CatalogGate>
      <NotificationSync />
      <Stack screenOptions={{ headerShown: false, animation: "none" }}>
        {/* Tabs utama */}
        <Stack.Screen name="(tabs)" />

        {/* Standalone pages */}
        <Stack.Screen name="checkout" />
        <Stack.Screen name="gift-card-voucher" />
        <Stack.Screen name="notification" />

        {/* Error page */}
        <Stack.Screen name="+not-found" options={{ headerShown: true, title: "Not Found" }} />
      </Stack>
      <PushBridge />
      </CatalogGate>
      <StatusBar style="dark" />
      <SplashIntro />
    </ThemeProvider>
    </I18nProvider>
  );
}
