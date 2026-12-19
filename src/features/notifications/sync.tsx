import { useEffect } from "react";
import { AppState } from "react-native";

import { useSession } from "@/features/auth/session";
import { useNotifications } from "./store";

/** Memuat jumlah notifikasi belum dibaca saat masuk dan setiap app kembali dibuka; mengosongkan saat keluar. */
export function NotificationSync() {
  const token = useSession((s) => s.token);
  const refresh = useNotifications((s) => s.refresh);
  useEffect(() => {
    void refresh();
    const sub = AppState.addEventListener("change", (state) => state === "active" && void refresh());
    return () => sub.remove();
  }, [token, refresh]);
  return null;
}
