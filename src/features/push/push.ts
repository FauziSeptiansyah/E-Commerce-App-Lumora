import AsyncStorage from "@react-native-async-storage/async-storage";
import { isRunningInExpoGo } from "expo";
import Constants from "expo-constants";
import { Platform } from "react-native";

import { apiSend } from "@/data/api";

const KEY = "lumora.pushToken";

// Expo Go di Android melempar galat begitu modul ini dimuat (sejak SDK 53), dan web tidak didukung.
// Karena itu dimuat hanya bila bisa dipakai; push diuji dengan development build.
export const Notifications: typeof import("expo-notifications") | null =
  Platform.OS === "web" || (Platform.OS === "android" && isRunningInExpoGo()) ? null : require("expo-notifications");

/** Meminta izin, mengambil ExpoPushToken, lalu mendaftarkannya untuk akun yang sedang masuk. */
export async function registerPush(sessionToken: string) {
  if (!Notifications) return;
  // Android 13+ baru menampilkan permintaan izin setelah ada channel.
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", { name: "Lumora", importance: Notifications.AndroidImportance.HIGH });
  }
  let permission = await Notifications.getPermissionsAsync();
  if (!permission.granted && permission.canAskAgain) permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) return;

  const projectId: string | undefined = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) return console.warn("Push dilewati: projectId belum ada. Jalankan `eas init`.");
  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  await apiSend("PUT", "me/push-tokens", { token: sessionToken, body: { token: data, platform: Platform.OS } });
  await AsyncStorage.setItem(KEY, data);
}

/** Dipanggil saat keluar, supaya notifikasi akun ini tidak lagi masuk ke perangkat. */
export async function unregisterPush(sessionToken: string) {
  const push = await AsyncStorage.getItem(KEY);
  if (push) await apiSend("DELETE", "me/push-tokens", { token: sessionToken, body: { token: push } });
}
