// app/order/_layout.tsx
import { Stack } from "expo-router";

export default function OrderLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "none",
      }}
    >
      <Stack.Screen name="list-order" />
      <Stack.Screen name="detail-order" />
      <Stack.Screen name="payment" />
    </Stack>
  );
}
