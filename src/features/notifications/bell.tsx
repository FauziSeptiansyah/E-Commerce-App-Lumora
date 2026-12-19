import { router } from "expo-router";
import { Bell } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

import { useI18n } from "@/i18n";
import { useNotifications } from "./store";

/** Lonceng di header dengan jumlah notifikasi yang belum dibaca. */
export function NotificationBell() {
  const { t } = useI18n();
  const unread = useNotifications((s) => s.unread);
  return (
    <TouchableOpacity onPress={() => router.push("/notification")} accessibilityRole="button" accessibilityLabel={t("notification.title")}>
      <Bell size={22} color="#141414" />
      {unread > 0 && (
        <View className="absolute -right-1.5 -top-1.5 h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1">
          <Text className="text-[9px] font-bold text-white">{unread > 9 ? "9+" : unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
