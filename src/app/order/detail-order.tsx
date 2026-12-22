import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, Rows } from "@/components/ui/card";
import { LineItem } from "@/features/cart/line-item";
import { apiSend } from "@/data/api";
import { ReviewForm } from "@/features/order/review-form";
import type * as C from "@/types/contract";
import { priceLines } from "@/features/cart/store";
import { errorMessage, useSession } from "@/features/auth/session";
import { useOrders } from "@/features/order/orders-store";
import { TrackingSection } from "@/features/order/tracking";
import { PaymentCard } from "@/features/payment/payment-card";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";
import { formatDate, formatRupiah } from "@/lib/format";

export default function DetailOrderScreen() {
  const { t, locale } = useI18n();
  const signInTitle = useSignInTitle();
  // Dari daftar pesanan datang `invoice`; dari checkout dan notifikasi datang `id`.
  const { invoice, id } = useLocalSearchParams<{ invoice?: string; id?: string }>();
  const token = useSession((s) => s.token);
  const { orders, load, refresh } = useOrders();
  const order = orders.find((item) => (id ? item.id === id : item.invoice === invoice));
  const [failed, setFailed] = useState("");
  useEffect(() => {
    if (!token) return;
    if (id) refresh(id).catch((e) => setFailed(errorMessage(e)));
    else if (!useOrders.getState().orders.some((o) => o.invoice === invoice)) void load();
  }, [id, invoice, token, load, refresh]);

  const [reviewed, setReviewed] = useState<string[]>([]);
  const completed = order?.status === "completed";
  useEffect(() => {
    if (!token || !completed) return;
    apiSend<C.Review[]>("GET", "me/reviews?limit=200", { token }).then((rows) => setReviewed(rows.map((r) => r.orderItemId).filter((id): id is string => !!id)), () => undefined);
  }, [token, completed]);
  if (!order) {
    return (
      <Screen title={t("order.detailTitle")}>
        <Text className="text-sm text-muted">{token ? failed || t("session.working") : signInTitle}</Text>
        {!token && <Button label={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />}
      </Screen>
    );
  }
  const { items, subtotal } = priceLines(order.lines);

  return (
    <Screen title={t("order.detailTitle")}>
      {(order.status === "packed" || order.trackingNumber) && order.status !== "cancelled" && (
        <TrackingSection key={`${order.id}-${order.status}-${order.trackingNumber}`} order={order} />
      )}
      <Text className="font-serif text-3xl text-ink">{t(`order.status.${order.status}`)}</Text>
      <Card>
        <Rows rows={[[t("order.invoice"), order.invoice], [t("order.date"), formatDate(order.createdAt, locale)]]} />
      </Card>
      {order.status === "awaitingPayment" && <PaymentCard key={order.id} order={order} />}
      <Card className="gap-3">
        {items.map((item) => (
          <LineItem key={`${item.productId}-${item.size}`} item={item} />
        ))}
      </Card>
      {completed && items.map((item) => {
        const itemId = order.itemIds[`${item.productId}-${item.size}`];
        if (!itemId) return null;
        return (
          <Card key={`review-${itemId}`} className="gap-3">
            <Text className="text-sm font-semibold text-ink">{item.product.name}</Text>
            {reviewed.includes(itemId) ? <Text className="text-xs text-accent">{t("review.done")}</Text>
              : <ReviewForm orderItemId={itemId} onDone={() => setReviewed((ids) => [...ids, itemId])} />}
          </Card>
        );
      })}
      <Card>
        <Rows
          rows={[
            [t("order.courier"), order.courier || "—"],
            [t("order.tracking"), order.trackingNumber ?? t(`order.trackingEmpty.${order.status}` as never)],
            [t("order.address"), order.recipient.address],
            [t("order.phone"), order.recipient.phone],
          ]}
        />
      </Card>
      <Card>
        <Rows
          rows={[
            [t("order.items"), formatRupiah(subtotal)],
            [t("order.shipping"), formatRupiah(order.shippingCost)],
            [t("order.discount"), formatRupiah(order.discount)],
            [t("order.grand"), formatRupiah(order.grandTotal)],
          ]}
        />
      </Card>
    </Screen>
  );
}
