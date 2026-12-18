// app/product/_layout.tsx
import { Stack } from "expo-router";

export default function ProductLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "none",
      }}
    >
      <Stack.Screen name="collections" />
      <Stack.Screen name="list-product" />
      <Stack.Screen name="detail-product" />
    </Stack>
  );
}
