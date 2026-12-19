import { router, useFocusEffect } from "expo-router";
import { Megaphone, Package } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Card, EmptyState } from "@/components/ui/card";
import { apiSend } from "@/data/api";
import { errorMessage, useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { openNotification } from "@/features/push/open";
import { Notifications } from "@/features/push/push";
import { useNotifications } from "@/features/notifications/store";
import { useI18n } from "@/i18n";
import { formatDateTime } from "@/lib/format";

type Item = { id: string; title: string; body: string; data: { type?: string; orderId?: string }; createdAt: string; readAt: string | null };

export default function NotificationScreen() {
  const { t, locale } = useI18n();
  const signInTitle = useSignInTitle();
  const token = useSession((s) => s.token);
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState("");

  useFocusEffect(useCallback(() => {
    if (!token) return;
    let current = true;
    const load = async () => {
      try {
        const rows = await apiSend<Item[]>("GET", "me/notifications?limit=50", { token });
        if (!current) return;
        setItems(rows);
        setError("");
        // Penanda "belum dibaca" tetap terlihat di layar ini sampai dibuka lagi.
        if (rows.some((n) => !n.readAt)) { await apiSend("POST", "me/notifications/read", { token }); void useNotifications.getState().refresh(); }
      } catch (e) {
        if (current) setError(errorMessage(e));
      }
    };
    void load();
    const received = Notifications?.addNotificationReceivedListener(() => void load());
    return () => { current = false; received?.remove(); };
  }, [token]));

  return (
    <Screen title={t("notification.title")} right={<View />}>
      {!token ? (
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      ) : (
        <>
          {error ? <Text className="text-sm text-danger">{error}</Text> : null}
          {!items && !error ? <Text className="text-sm text-muted">{t("session.working")}</Text> : null}
          {items?.length === 0 ? <EmptyState title={t("notification.empty")} /> : null}
          {items?.map((item) => (
            // Kampanye tidak punya layar tujuan selain daftar ini.
            <TouchableOpacity key={item.id} disabled={item.data.type !== "order"} onPress={() => openNotification(item.data)}>
              <Card className="flex-row gap-3">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-sand">
                  {item.data.type === "order" ? <Package size={18} color="#141414" /> : <Megaphone size={18} color="#141414" />}
                </View>
                <View className="flex-1 gap-1">
                  <View className="flex-row items-center gap-2">
                    {!item.readAt && <View className="h-2 w-2 rounded-full bg-accent" />}
                    <Text className="flex-1 text-sm font-semibold text-ink">{item.title}</Text>
                  </View>
                  <Text className="text-sm text-muted">{item.body}</Text>
                  <Text className="text-[11px] text-muted">{formatDateTime(item.createdAt, locale)}</Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </>
      )}
    </Screen>
  );
}
