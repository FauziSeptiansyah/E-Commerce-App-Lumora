import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, EmptyState, Rows } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { AddressFields } from "@/features/account/profile-fields";
import { LineItem } from "@/features/cart/line-item";
import { priceLines, useCart } from "@/features/cart/store";
import { VoucherForm } from "@/features/order/voucher-form";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";

export default function CheckoutScreen() {
  const { t } = useI18n();
  const lines = useCart((state) => state.lines);
  const { items, subtotal } = priceLines(lines);
  const [submitted, setSubmitted] = useState(false);

  if (items.length === 0) {
    return (
      <Screen title={t("checkout.title")}>
        <EmptyState title={t("checkout.empty")} action={t("checkout.browse")} onPress={() => router.push("/shop")} />
      </Screen>
    );
  }

  return (
    <Screen
      title={t("checkout.title")}
      footer={
        <>
          {submitted && <Text className="mb-2 text-center text-xs text-accent">{t("checkout.demo")}</Text>}
          <Button label={`${t("checkout.placeOrder")} · ${formatRupiah(subtotal)}`} onPress={() => setSubmitted(true)} />
        </>
      }
    >
      <Text className="font-serif text-2xl text-ink">{t("checkout.contact")}</Text>
      <Field label={t("checkout.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />

      <Text className="mt-2 font-serif text-2xl text-ink">{t("checkout.delivery")}</Text>
      <AddressFields />
      <Field label={t("checkout.note")} placeholder={t("checkout.notePlaceholder")} />

      <Card className="mt-2 gap-4">
        <Text className="font-serif text-2xl text-ink">{t("checkout.summary")}</Text>
        {items.map((item) => (
          <LineItem key={`${item.productId}-${item.size}`} item={item} />
        ))}
        <VoucherForm />
        <Rows
          rows={[
            [t("checkout.subtotal"), formatRupiah(subtotal)],
            [t("checkout.shipping"), t("checkout.shippingPending")],
            [t("checkout.total"), formatRupiah(subtotal)],
          ]}
        />
      </Card>

      <Accordion
        items={[
          { title: t("checkout.help.shippingTitle"), content: t("checkout.help.shipping") },
          { title: t("checkout.help.assistTitle"), content: t("checkout.help.assist") },
          { title: t("checkout.help.secureTitle"), content: t("checkout.help.secure") },
        ]}
      />
    </Screen>
  );
}
