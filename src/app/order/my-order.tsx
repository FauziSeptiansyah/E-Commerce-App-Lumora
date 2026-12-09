import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, EmptyState } from "@/components/ui/card";
import { Photo } from "@/components/ui/photo";
import { orders, type OrderStatus } from "@/data";
import { priceLines } from "@/features/cart/store";
import { useI18n } from "@/i18n";
import { formatDate, formatRupiah } from "@/lib/format";

type Tab = OrderStatus | "closed";
const statuses: Tab[] = ["awaitingPayment", "packed", "shipping", "completed", "closed"];
const CLOSED: OrderStatus[] = ["cancelled", "returnRequested", "refunded"];

export default function MyOrdersScreen() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState<Tab>("awaitingPayment");
  const visible = orders.filter((order) => (active === "closed" ? CLOSED.includes(order.status) : order.status === active));

  return (
    <Screen title={t("order.title")}>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
          {statuses.map((status) => (
            <TouchableOpacity
              key={status}
              className={`h-10 justify-center rounded-full border px-4 ${status === active ? "border-ink bg-ink" : "border-line"}`}
              onPress={() => setActive(status)}
              accessibilityState={{ selected: status === active }}
            >
              <Text className={`text-xs font-semibold ${status === active ? "text-canvas" : "text-ink"}`}>{t(`order.status.${status}`)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {visible.length === 0 && <EmptyState title={t("order.empty")} />}

      {visible.map((order) => {
        const { items, subtotal } = priceLines(order.lines);
        return (
          <Card key={order.invoice} className="gap-3">
            <View>
              <Text className="text-xs text-muted">{formatDate(order.createdAt, locale)} · {t(`order.status.${order.status}`)}</Text>
              <Text className="mt-1 text-sm font-semibold text-ink">{order.invoice}</Text>
            </View>
            <View className="flex-row items-center gap-3 border-t border-line pt-3">
              <Photo source={items[0].product.image} className="h-20 w-16 rounded-xl bg-sand" />
              <View className="flex-1">
                <Text className="text-sm text-ink" numberOfLines={1}>{items[0].product.name}</Text>
                <Text className="mt-1 text-sm font-semibold text-ink">
                  {t("order.total")}: {formatRupiah(subtotal + order.shippingCost - order.discount)}
                </Text>
              </View>
            </View>
            <Button label={t("order.detail")} variant="outline" onPress={() => router.push(`/order/detail-order?invoice=${order.invoice}`)} />
          </Card>
        );
      })}
    </Screen>
  );
}
