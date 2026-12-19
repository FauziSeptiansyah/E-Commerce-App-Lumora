import { useEffect } from "react";

import { useSession } from "@/features/auth/session";

import { openNotification } from "./open";
import { Notifications, registerPush } from "./push";

// Notifikasi tetap tampil saat aplikasi sedang dibuka.
Notifications?.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

/** Tanpa tampilan: mendaftarkan perangkat setelah masuk dan membuka layar saat notifikasi ditekan. */
export function PushBridge() {
  const token = useSession((s) => s.token);

  useEffect(() => {
    if (token) registerPush(token).catch((error) => console.warn("Pendaftaran push gagal:", error));
  }, [token]);

  useEffect(() => {
    if (!Notifications) return;
    const open = (response: import("expo-notifications").NotificationResponse) => {
      openNotification(response.notification.request.content.data);
      Notifications?.clearLastNotificationResponse();
    };
    // Aplikasi dibuka dari keadaan tertutup dengan menekan notifikasi.
    const last = Notifications.getLastNotificationResponse();
    const timer = last ? setTimeout(() => open(last), 0) : undefined;
    const subscription = Notifications.addNotificationResponseReceivedListener(open);
    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []);

  return null;
}
