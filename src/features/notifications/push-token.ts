import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { apiSend } from "@/data/api";

const KEY = "lumora.push-token";

/** Mendaftarkan token push perangkat ini ke server (idempoten). */
export async function registerPushToken(sessionToken: string, pushToken: string) {
  await apiSend("PUT", "me/push-tokens", { token: sessionToken, body: { token: pushToken, platform: Platform.OS } });
  await SecureStore.setItemAsync(KEY, pushToken);
}

/** Melepas token perangkat ini dari akun; dipanggil sebelum sesi dihapus. Galat diabaikan agar keluar tetap berjalan. */
export async function unregisterPushToken(sessionToken: string | null) {
  if (Platform.OS === "web") return;
  try {
    const pushToken = await SecureStore.getItemAsync(KEY);
    if (!pushToken || !sessionToken) return;
    await apiSend("DELETE", "me/push-tokens", { token: sessionToken, body: { token: pushToken, platform: Platform.OS } });
    await SecureStore.deleteItemAsync(KEY);
  } catch {
    /* abaikan */
  }
}
