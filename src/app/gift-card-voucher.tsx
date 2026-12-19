import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, EmptyState } from "@/components/ui/card";
import { router } from "expo-router";
import { apiSend } from "@/data/api";
import type * as C from "@/types/contract";
import { useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";
import { formatDate, formatRupiah } from "@/lib/format";

// Saldo dan riwayat kredit toko (/v1/me/store-credit). Kode voucher dimasukkan saat checkout dan diperiksa server.
export default function GiftCardVoucherScreen() {
  const { t, locale } = useI18n();
  const signInTitle = useSignInTitle();
  const { token, profile } = useSession();
  const [history, setHistory] = useState<C.StoreCreditTransaction[]>([]);
  const [vouchers, setVouchers] = useState<C.Voucher[]>([]);

  useEffect(() => {
    if (!token) return;
    let current = true;
    apiSend<C.StoreCreditTransaction[]>("GET", "me/store-credit?limit=50", { token }).then((rows) => current && setHistory(rows), () => undefined);
    apiSend<C.Voucher[]>("GET", "me/vouchers", { token }).then((rows) => current && setVouchers(rows), () => undefined);
    return () => { current = false; };
  }, [token]);

  if (!token) {
    return (
      <Screen title={t("voucher.title")}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  return (
    <Screen title={t("voucher.title")}>
      <Text className="font-serif text-2xl text-ink">{t("voucher.available")}</Text>
      {vouchers.length === 0 ? <Text className="text-sm text-muted">{t("voucher.noneAvailable")}</Text> : vouchers.map((v) => (
        <Card key={v.id} className="gap-1">
          <Text className="text-base font-semibold text-ink" selectable>{v.code}</Text>
          {v.audience !== "all" && <Text className="text-xs font-semibold uppercase tracking-widest text-muted">{t(`voucher.audience.${v.audience}`)}</Text>}
          <Text className="text-sm text-ink">{v.title[locale]}</Text>
          <Text className="text-sm text-accent">
            {v.discountType === "percent" ? t("voucher.percentOff", { value: v.value }) : v.discountType === "amount" ? t("voucher.amountOff", { amount: formatRupiah(v.value) }) : t("voucher.shippingOff", { amount: formatRupiah(v.value) })}
          </Text>
          {v.minSpend > 0 && <Text className="text-xs text-muted">{t("voucher.minSpend", { amount: formatRupiah(v.minSpend) })}</Text>}
          <Text className="text-xs text-muted">{t("voucher.useBy", { date: formatDate(v.endsAt, locale) })}</Text>
          <Button className="mt-2 self-start" variant="outline" label={t("voucher.useNow")} onPress={() => router.push({ pathname: "/checkout", params: { voucher: v.code } })} />
        </Card>
      ))}
      <Card className="gap-1">
        <Text className="text-xs text-muted">{t("voucher.creditBalance")}</Text>
        <Text className="font-serif text-4xl text-ink">{formatRupiah(profile?.storeCreditBalance ?? 0)}</Text>
        <Text className="text-xs text-muted">{t("voucher.codeAtCheckout")}</Text>
      </Card>
      {history.length === 0 ? <Text className="text-sm text-muted">{t("voucher.noCredit")}</Text> : (
        <View>
          {history.map((row) => (
            <View key={row.id} className="flex-row justify-between gap-4 border-t border-line py-3">
              <Text className="flex-1 text-sm text-ink">{t(`voucher.reason.${row.reason}` as never)} · <Text className="text-muted">{formatDate(row.createdAt, locale)}</Text></Text>
              <Text className={`text-sm ${row.amount < 0 ? "text-danger" : "text-ink"}`}>{row.amount > 0 ? "+" : "−"}{formatRupiah(Math.abs(row.amount))}</Text>
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}
