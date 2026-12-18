import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "none",
      }}
    >
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="verif-code" />
      <Stack.Screen name="forgot-pass" />
      <Stack.Screen name="new-pass" />
    </Stack>
  );
}
