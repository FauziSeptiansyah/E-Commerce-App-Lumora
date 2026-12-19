import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/card";
import { useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useNotifications, type AppNotification } from "@/features/notifications/store";
import { useI18n } from "@/i18n";
import { formatDate } from "@/lib/format";

/** Buka layar yang sesuai dengan isi `data` notifikasi (order, kampanye, promo). */
function open(n: AppNotification) {
  const { type, orderId, voucherId } = n.data;
  if (type === "order" && orderId) return router.push({ pathname: "/order/detail-order", params: { id: orderId } });
  if (type === "promo" && voucherId) return router.push("/gift-card-voucher");
  if (type === "promo") return router.push("/shop");
}

/** Kotak masuk notifikasi dari backend (GET /v1/me/notifications). Dibuka = semua ditandai terbaca. */
export default function NotificationScreen() {
  const { t, locale } = useI18n();
  const signInTitle = useSignInTitle();
  const token = useSession((s) => s.token);
  const { items, refresh, markAllRead } = useNotifications();

  // Muat lalu tandai terbaca di server; daftar yang tampil tetap menyorot yang tadinya belum dibaca.
  useFocusEffect(
    useCallback(() => {
      void refresh().then(markAllRead);
    }, [refresh, markAllRead]),
  );

  if (!token) {
    return (
      <Screen title={t("notification.title")} right={<View />}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  return (
    <Screen title={t("notification.title")} right={<View />}>
      {items.length === 0 ? (
        <EmptyState title={t("notification.empty")} />
      ) : (
        items.map((n) => {
          const unread = n.readAt === null;
          const target = n.data.type === "order" || n.data.type === "promo";
          return (
            <TouchableOpacity
              key={n.id}
              activeOpacity={target ? 0.7 : 1}
              disabled={!target}
              onPress={() => open(n)}
              className={`gap-1 rounded-2xl border p-4 ${unread ? "border-ink bg-surface" : "border-line"}`}
            >
              <View className="flex-row items-center justify-between gap-3">
                <Text className="flex-1 text-sm font-semibold text-ink">{n.title}</Text>
                {unread && <View className="h-2 w-2 rounded-full bg-danger" />}
              </View>
              <Text className="text-sm text-muted">{n.body}</Text>
              <Text className="text-xs text-muted">{formatDate(n.createdAt, locale)}</Text>
            </TouchableOpacity>
          );
        })
      )}
      {items.length > 0 && <Button variant="outline" label={t("notification.refresh")} onPress={() => void refresh()} />}
    </Screen>
  );
}
