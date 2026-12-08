import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, Rows } from "@/components/ui/card";
import { orders } from "@/data";
import { LineItem } from "@/features/cart/line-item";
import { priceLines } from "@/features/cart/store";
import { useI18n } from "@/i18n";
import { formatDate, formatRupiah } from "@/lib/format";

export default function DetailOrderScreen() {
  const { t, locale } = useI18n();
  const { invoice } = useLocalSearchParams<{ invoice?: string }>();
  const order = orders.find((item) => item.invoice === invoice) ?? orders[0];
  const { items, subtotal } = priceLines(order.lines);

  return (
    <Screen title={t("order.detailTitle")}>
      <Text className="font-serif text-3xl text-ink">{t(`order.status.${order.status}`)}</Text>
      <Card>
        <Rows rows={[[t("order.invoice"), order.invoice], [t("order.date"), formatDate(order.createdAt, locale)]]} />
      </Card>
      <Card className="gap-3">
        {items.map((item) => (
          <LineItem key={`${item.productId}-${item.size}`} item={item} />
        ))}
      </Card>
      <Card>
        <Rows
          rows={[
            [t("order.courier"), order.courier],
            [t("order.tracking"), order.trackingNumber ?? "—"],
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
            [t("order.grand"), formatRupiah(subtotal + order.shippingCost - order.discount)],
          ]}
        />
      </Card>
      {order.status === "awaitingPayment" && (
        <>
          <Button label={t("order.pay")} disabled />
          <Text className="text-center text-xs text-muted">{t("order.payDemo")}</Text>
        </>
      )}
    </Screen>
  );
}
