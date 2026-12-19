import * as Clipboard from "expo-clipboard";
import { Image } from "expo-image";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { AppState, Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { errorMessage } from "@/features/auth/session";
import { type AppOrder, useOrders } from "@/features/order/orders-store";
import { useI18n } from "@/i18n";
import { formatDateTime, formatRupiah } from "@/lib/format";

import { ChannelPicker, usePaymentChannels } from "./channels";
import { ChannelLogo } from "./logo";

/** Satu nilai yang perlu disalin pembeli ke aplikasi bank atau ditunjukkan ke kasir. */
function CopyRow({ label, value, shown = value }: { label: string; value: string; shown?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <View className="flex-row items-center gap-3 rounded-xl bg-sand px-4 py-3">
      <View className="flex-1">
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="mt-0.5 text-lg font-semibold text-ink" selectable>{shown}</Text>
      </View>
      <TouchableOpacity className="rounded-full border border-ink px-3 py-2" onPress={() => void copy()} accessibilityRole="button">
        <Text className="text-xs font-semibold text-ink">{copied ? t("payment.copied") : t("payment.copy")}</Text>
      </TouchableOpacity>
    </View>
  );
}

/** Instruksi bayar pesanan yang belum lunas, atau pilihan kanal bila belum ada. */
export function PaymentCard({ order }: { order: AppOrder }) {
  const { t, locale } = useI18n();
  const { channels, error: channelsError } = usePaymentChannels();
  const { pay, sync, refresh } = useOrders();
  const [changing, setChanging] = useState(false);
  const [picked, setPicked] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const instruction = order.payment;
  const orderId = order.id;

  // Kartu ini hanya tampil selama menunggu pembayaran: status diambil ulang berkala dan saat kembali dari aplikasi bank.
  useFocusEffect(useCallback(() => {
    const update = () => void refresh(orderId).catch(() => undefined);
    update();
    const timer = setInterval(update, 10_000);
    const resumed = AppState.addEventListener("change", (state) => { if (state === "active") update(); });
    return () => { clearInterval(timer); resumed.remove(); };
  }, [orderId, refresh]));

  const run = async (action: () => Promise<string>) => {
    setBusy(true);
    setMessage("");
    try {
      setMessage(await action());
    } catch (e) {
      setMessage(errorMessage(e));
    }
    setBusy(false);
  };

  if (!instruction || changing) {
    return (
      <Card className="gap-4">
        <Text className="font-serif text-2xl text-ink">{t("payment.choose")}</Text>
        <ChannelPicker channels={channels} value={picked} onChange={setPicked} />
        {message || channelsError ? <Text className="text-center text-xs text-danger">{message || channelsError}</Text> : null}
        <Button
          label={busy ? t("session.working") : t("order.pay")}
          disabled={busy || !picked}
          onPress={() => void run(async () => {
            const paid = await pay(order.id, picked);
            // Tanpa instruksi dan masih belum lunas: gerbang pembayaran di server belum aktif.
            if (!paid.payment && paid.status === "awaitingPayment") return t("payment.unavailable");
            setChanging(false);
            return "";
          })}
        />
        {instruction && <Button label={t("payment.cancel")} variant="outline" onPress={() => { setChanging(false); setMessage(""); }} />}
      </Card>
    );
  }

  const how = instruction.type === "qris" ? "payment.howQris"
    : instruction.type === "retail" ? "payment.howRetail"
    : instruction.billKey ? "payment.howMandiri" : "payment.howVa";

  return (
    <Card className="gap-3">
      <View className="flex-row items-center gap-3">
        <Text className="flex-1 font-serif text-2xl text-ink">{instruction.name}</Text>
        <ChannelLogo code={instruction.channel} />
      </View>
      {instruction.qrImageUrl ? (
        <View className="items-center rounded-xl bg-surface">
          <Image source={{ uri: instruction.qrImageUrl }} style={{ width: 260, height: 260 }} contentFit="contain" accessibilityLabel="QRIS" />
        </View>
      ) : null}
      {instruction.vaNumber ? <CopyRow label={t("payment.vaNumber")} value={instruction.vaNumber} /> : null}
      {instruction.billerCode ? <CopyRow label={t("payment.billerCode")} value={instruction.billerCode} /> : null}
      {instruction.billKey ? <CopyRow label={t("payment.billKey")} value={instruction.billKey} /> : null}
      {instruction.paymentCode ? <CopyRow label={t("payment.paymentCode")} value={instruction.paymentCode} /> : null}
      <CopyRow label={t("payment.amount")} value={String(instruction.amount)} shown={formatRupiah(instruction.amount)} />
      <Text className="text-center text-xs text-accent">{t("payment.expires", { time: formatDateTime(instruction.expiresAt, locale) })}</Text>
      <Text className="text-xs leading-5 text-muted">{t(how, { name: instruction.name })}</Text>
      {message ? <Text className="text-center text-xs text-danger">{message}</Text> : null}
      <Button
        label={busy ? t("session.working") : t("payment.check")}
        disabled={busy}
        onPress={() => void run(async () => ((await sync(order.id)).status === "awaitingPayment" ? t("payment.notYet") : ""))}
      />
      <Button label={t("payment.change")} variant="outline" disabled={busy} onPress={() => { setPicked(instruction.channel); setMessage(""); setChanging(true); }} />
    </Card>
  );
}
