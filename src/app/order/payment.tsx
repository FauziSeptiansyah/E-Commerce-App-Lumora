import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Choice } from "@/components/ui/choice";
import { Photo } from "@/components/ui/photo";
import { apiSend } from "@/data/api";
import { useSession, errorMessage } from "@/features/auth/session";
import { useOrders } from "@/features/order/orders-store";
import { paymentErrorKey } from "@/features/payment/channel-error";
import type { PaymentChannel, PaymentInstruction } from "@/features/payment/types";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";
import type * as C from "@/types/contract";

type PayOrder = C.Order & { paymentInstruction?: PaymentInstruction | null };

/** Sisa waktu bayar sebagai "HH:MM:SS". */
function useCountdown(expiresAt?: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!expiresAt) return null;
  const left = Math.max(0, Math.floor((Date.parse(expiresAt) - now) / 1000));
  const p = (n: number) => String(n).padStart(2, "0");
  return { left, text: `${p(Math.floor(left / 3600))}:${p(Math.floor((left % 3600) / 60))}:${p(left % 60)}` };
}

function Value({ label, value }: { label: string; value: string }) {
  return (
    <View className="gap-1">
      <Text className="text-xs text-muted">{label}</Text>
      {/* Tekan lama untuk menyalin. */}
      <Text selectable className="font-serif text-3xl tracking-wider text-ink">{value}</Text>
    </View>
  );
}

/** Layar pembayaran milik Lumora: nomor VA, kode bayar, atau QRIS. Menggantikan halaman Snap Midtrans di app. */
export default function PaymentScreen() {
  const { t } = useI18n();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const token = useSession((s) => s.token);
  const reloadOrders = useOrders((s) => s.load);
  const [order, setOrder] = useState<PayOrder | null>(null);
  const [channels, setChannels] = useState<PaymentChannel[]>([]);
  const [picked, setPicked] = useState("");
  const [changing, setChanging] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!token || !id) return;
    try {
      setOrder(await apiSend<PayOrder>("GET", `me/orders/${id}`, { token }));
    } catch (e) {
      setMessage(errorMessage(e));
    }
  }, [token, id]);

  // Status berubah lewat notifikasi dari penyedia bayar; cek ringan tiap 10 detik selama layar terbuka.
  useFocusEffect(
    useCallback(() => {
      void load();
      const timer = setInterval(() => void load(), 10000);
      return () => clearInterval(timer);
    }, [load]),
  );
  useEffect(() => {
    apiSend<PaymentChannel[]>("GET", "payment-channels").then(setChannels, () => undefined);
  }, []);

  const paid = order && order.status !== "pending_payment";
  useEffect(() => {
    if (!paid || !order) return;
    void reloadOrders();
    router.replace({ pathname: "/order/detail-order", params: { id: order.id } });
  }, [paid, order, reloadOrders]);

  const instruction = order?.paymentInstruction ?? null;
  const countdown = useCountdown(instruction?.expiresAt);

  const run = async (action: () => Promise<PayOrder | void>) => {
    setBusy(true);
    setMessage("");
    try {
      const next = await action();
      if (next) setOrder(next);
    } catch (e) {
      const key = paymentErrorKey(e);
      setMessage(key ? t(key) : errorMessage(e));
    }
    setBusy(false);
  };

  const sync = () => run(() => apiSend<PayOrder>("POST", `me/orders/${id}/sync-payment`, { token }).then((o) => { if (o.status === "pending_payment") setMessage(t("payment.notYet")); return o; }));
  const change = () =>
    run(async () => {
      const next = await apiSend<PayOrder>("POST", `me/orders/${id}/payments`, { token, body: { paymentChannel: picked } });
      setChanging(false);
      return next;
    });

  if (!order) {
    return (
      <Screen title={t("payment.title")} right={<View />}>
        {message ? <Text className="text-sm text-danger">{message}</Text> : <ActivityIndicator color="#141414" className="py-10" />}
      </Screen>
    );
  }

  const expired = countdown !== null && countdown.left === 0;

  return (
    <Screen title={t("payment.title")} right={<View />}>
      <View className="gap-1">
        <Text className="text-xs text-muted">{t("order.invoice")} {order.orderNumber}</Text>
        <Text className="font-serif text-4xl text-ink">{formatRupiah(order.grandTotal)}</Text>
        {countdown && (
          <Text className={`text-sm ${expired ? "text-danger" : "text-muted"}`}>
            {expired ? t("payment.expired") : t("payment.payWithin", { time: countdown.text })}
          </Text>
        )}
      </View>

      {!instruction ? (
        <Card className="gap-3">
          <Text className="text-sm text-ink">{t("payment.noInstruction")}</Text>
          <Button label={t("payment.chooseMethod")} onPress={() => setChanging(true)} />
        </Card>
      ) : (
        <Card className="gap-4">
          <Text className="text-sm font-semibold text-ink">{instruction.name}</Text>
          {instruction.type === "qris" && (
            instruction.qrImageUrl
              ? <Photo source={{ uri: instruction.qrImageUrl }} resizeMode="contain" className="aspect-square w-full rounded-2xl bg-white" />
              : <Value label={t("payment.qrCode")} value={instruction.qrString ?? "-"} />
          )}
          {instruction.vaNumber && <Value label={t("payment.vaNumber")} value={instruction.vaNumber} />}
          {instruction.billerCode && <Value label={t("payment.billerCode")} value={instruction.billerCode} />}
          {instruction.billKey && <Value label={t("payment.billKey")} value={instruction.billKey} />}
          {instruction.paymentCode && <Value label={t("payment.paymentCode")} value={instruction.paymentCode} />}
          <Text className="text-xs leading-5 text-muted">{t(`payment.how.${instruction.type}` as const)}</Text>
          <Text className="text-xs text-muted">{t("payment.copyHint")}</Text>
        </Card>
      )}

      {message ? <Text className="text-center text-xs text-danger">{message}</Text> : null}
      {instruction && (
        <>
          <Button label={busy ? t("session.working") : t("payment.paid")} disabled={busy || expired} onPress={sync} />
          <Button variant="outline" label={t("payment.changeMethod")} disabled={busy} onPress={() => setChanging((v) => !v)} />
        </>
      )}

      {changing && (
        <View className="gap-3">
          <Choice
            label={t("session.paymentMethod")}
            value={picked}
            onChange={setPicked}
            options={channels.map((c) => ({ value: c.code, label: c.name, hint: t(`payment.type.${c.type}` as const) }))}
          />
          <Button label={busy ? t("session.working") : t("payment.useMethod")} disabled={busy || !picked} onPress={change} />
        </View>
      )}
    </Screen>
  );
}
