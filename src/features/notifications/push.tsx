import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";

import { useSession } from "@/features/auth/session";
import { registerPushToken } from "./push-token";
import { useNotifications } from "./store";

const supported = Platform.OS === "android" || Platform.OS === "ios";

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

/** Meminta izin lalu mengambil token Expo Push; null bila tidak bisa (emulator, izin ditolak, projectId/Firebase belum disiapkan). */
async function getPushToken() {
  if (!Device.isDevice) return null;
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) return null;
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", { name: "Lumora", importance: 3 });
  }
  let { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") status = (await Notifications.requestPermissionsAsync()).status;
  if (status !== "granted") return null;
  return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
}

type Data = { type?: string; orderId?: string };

/** Mendaftarkan token push saat masuk, menyegarkan kotak masuk saat notifikasi tiba, dan membuka layar yang sesuai saat ditekan. */
export function PushSync() {
  const router = useRouter();
  const token = useSession((s) => s.token);
  const refresh = useNotifications((s) => s.refresh);

  useEffect(() => {
    if (!supported || !token) return;
    let live = true;
    (async () => {
      try {
        const pushToken = await getPushToken();
        if (live && pushToken) await registerPushToken(token, pushToken);
      } catch {
        /* push opsional: jangan ganggu pemakaian app */
      }
    })();
    return () => {
      live = false;
    };
  }, [token]);

  useEffect(() => {
    if (!supported) return;
    const received = Notifications.addNotificationReceivedListener(() => void refresh());
    const tapped = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = (response.notification.request.content.data ?? {}) as Data;
      void refresh();
      if (data.type === "order" && data.orderId) router.push({ pathname: "/order/detail-order", params: { id: data.orderId } });
      else router.push("/notification");
    });
    return () => {
      received.remove();
      tapped.remove();
    };
  }, [refresh, router]);

  return null;
}
