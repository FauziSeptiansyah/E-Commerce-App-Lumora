import { useEffect, useState } from "react";
import { Linking, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ApiError, apiSend } from "@/data/api";
import { errorMessage, useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";
import { formatDate, formatDateTime } from "@/lib/format";

import type { AppOrder } from "./orders-store";
import { TrackingMap } from "./tracking-map";
import { trackingMapHtml, type MapPoint } from "./tracking-map-html";

type City = { name: string; lat: number; lng: number };

/** Jawaban GET /v1/me/orders/{id}/tracking. */
type Tracking = {
  status: string;
  link?: string;
  origin: City | null;
  destination: City | null;
  history: { description: string; status?: string; date: string; time: string; city: string; lat?: number; lng?: number }[];
};

const STEPS = ["packed", "pickup", "transit", "delivering", "delivered"] as const;
const PROBLEMS = ["cancelled", "rejected", "couriernotfound", "disposed", "returned", "returnintransit", "onhold"];

/** Status Biteship yang punya judul di i18n (tracking.events). */
const EVENTS = ["confirmed", "scheduled", "allocated", "pickingup", "picked", "intransit", "droppingoff", "delivered", "onhold", "rejected", "couriernotfound", "cancelled", "returnintransit", "returned", "disposed"] as const;
/** Tanggal dan jam kurir (WIB) menjadi "22 Desember 2026 pukul 22.12 WIB"; bila bentuknya tidak dikenal, ditampilkan apa adanya. */
function eventTime(date: string, time: string, locale: "id" | "en") {
  const at = new Date(`${date}T${time.slice(0, 8)}+07:00`);
  return Number.isNaN(at.getTime()) ? [date, time.slice(0, 5)].filter(Boolean).join(" ") : formatDateTime(at.toISOString(), locale);
}
const plain = (status = "") => status.toLowerCase().replace(/[^a-z]/g, "");

/** Tahap yang sedang berjalan. Status kurir ditulis "dropping_off" atau "droppingOff", jadi disamakan dulu. */
function stepOf(orderStatus: AppOrder["status"], courierStatus: string) {
  if (orderStatus === "packed") return 0;
  if (orderStatus !== "shipping") return 4; // selesai, retur, refund: paket sudah sampai
  if (courierStatus === "delivered") return 4;
  if (courierStatus === "droppingoff") return 3;
  if (courierStatus === "picked" || courierStatus === "intransit") return 2;
  return 1;
}

/** Peta, tahapan, dan riwayat perjalanan satu pesanan. */
export function TrackingSection({ order }: { order: AppOrder }) {
  const { t, locale } = useI18n();
  const token = useSession((s) => s.token);
  const [tracking, setTracking] = useState<Tracking>();
  const [error, setError] = useState<{ message: string; retry: boolean }>();
  const [attempt, setAttempt] = useState(0);
  const shipped = !!order.trackingNumber;

  useEffect(() => {
    if (!token || !shipped) return;
    let current = true;
    apiSend<Tracking>("GET", `me/orders/${order.id}/tracking`, { token }).then(
      (data) => current && setTracking(data),
      // 422: kurirnya tidak bisa dilacak, jadi mencoba lagi percuma.
      (e) => current && setError({ message: errorMessage(e), retry: !(e instanceof ApiError && e.status === 422) }),
    );
    return () => { current = false; };
  }, [order.id, shipped, token, attempt]);

  const courierStatus = plain(tracking?.status);
  const step = stepOf(order.status, courierStatus);

  // Jalur di peta: toko, lalu kota yang disebut kurir (dari yang terlama). Titik terakhir = posisi paket.
  const path: MapPoint[] = [];
  const visit = (lat: number, lng: number, title: string) => {
    const last = path[path.length - 1];
    if (last?.lat !== lat || last.lng !== lng) path.push({ lat, lng, title });
  };
  if (tracking?.origin) visit(tracking.origin.lat, tracking.origin.lng, `${t("tracking.origin")}: ${tracking.origin.name}`);
  for (const event of [...(tracking?.history ?? [])].reverse()) {
    if (event.lat !== undefined && event.lng !== undefined) visit(event.lat, event.lng, event.city || event.description);
  }
  const target = tracking?.destination;
  const destination = target ? { lat: target.lat, lng: target.lng, title: `${t("tracking.destination")}: ${target.name}` } : null;
  if (step === 4 && destination) visit(destination.lat, destination.lng, destination.title);

  const records = [
    ...(tracking?.history ?? []).map((e) => {
      const event = EVENTS.find((name) => name === plain(e.status));
      return {
        title: event ? t(`tracking.events.${event}`) : e.description,
        note: event ? e.description : "",
        detail: [eventTime(e.date, e.time, locale), e.city].filter(Boolean).join(" · "),
      };
    }),
    { title: t("tracking.created"), note: "", detail: formatDate(order.createdAt, locale) },
  ];

  return (
    <View className="gap-3">
      {(path.length > 0 || destination) && (
        <>
          <TrackingMap html={trackingMapHtml(path, destination)} />
          <View className="flex-row flex-wrap items-center gap-x-4 gap-y-1">
            {([["bg-ink", "legendLast"], ["bg-[#8a8680]", "legendPassed"], ["bg-[#2f7d4f]", "legendDestination"]] as const).map(([color, key]) => (
              <View key={key} className="flex-row items-center gap-1.5">
                <View className={`h-2.5 w-2.5 rounded-full ${color}`} />
                <Text className="text-xs text-muted">{t(`tracking.${key}`)}</Text>
              </View>
            ))}
          </View>
          <Text className="text-xs text-muted">{t("tracking.approx")}</Text>
        </>
      )}
      <Card className="gap-4">
        <View className="flex-row items-center justify-between gap-3">
          <Text className="font-serif text-2xl text-ink">{t("tracking.title")}</Text>
          <Text className="flex-1 text-right text-xs text-muted">{[order.courier, order.trackingNumber].filter(Boolean).join(" · ")}</Text>
        </View>

        <View className="flex-row">
          {STEPS.map((name, index) => (
            <View key={name} className="flex-1 items-center gap-1">
              <View className="w-full flex-row items-center">
                <View className={`h-0.5 flex-1 ${index === 0 ? "" : index <= step ? "bg-ink" : "bg-line"}`} />
                <View className={`h-3 w-3 rounded-full ${index <= step ? "bg-ink" : "bg-line"}`} />
                <View className={`h-0.5 flex-1 ${index === STEPS.length - 1 ? "" : index < step ? "bg-ink" : "bg-line"}`} />
              </View>
              <Text className={`text-center text-[10px] ${index === step ? "font-semibold text-ink" : "text-muted"}`}>{t(`tracking.steps.${name}`)}</Text>
            </View>
          ))}
        </View>

        {PROBLEMS.includes(courierStatus) && <Text className="text-sm text-danger">{t("tracking.problem")}</Text>}
        {!shipped && <Text className="text-sm text-muted">{t("tracking.waiting")}</Text>}
        {shipped && !tracking && !error && <Text className="text-sm text-muted">{t("session.working")}</Text>}
        {error && (
          <>
            <Text className="text-sm text-muted">{error.message}</Text>
            {error.retry && <Button label={t("tracking.retry")} onPress={() => { setError(undefined); setAttempt((n) => n + 1); }} />}
          </>
        )}
        {tracking && tracking.history.length === 0 && <Text className="text-sm text-muted">{t("tracking.empty")}</Text>}

        <View>
          {records.map((record, index) => (
            <View key={index} className="flex-row gap-3">
              <View className="items-center">
                <View className={`mt-1.5 h-2.5 w-2.5 rounded-full ${index === 0 ? "bg-ink" : "bg-line"}`} />
                {index < records.length - 1 && <View className="w-px flex-1 bg-line" />}
              </View>
              <View className="flex-1 pb-3">
                <Text className={index === 0 ? "text-sm font-semibold text-ink" : "text-sm text-muted"}>{record.title}</Text>
                {record.note ? <Text className="text-xs text-muted" numberOfLines={3}>{record.note}</Text> : null}
                <Text className="text-xs text-muted">{record.detail}</Text>
              </View>
            </View>
          ))}
        </View>
        {tracking?.link?.startsWith("https://track.biteship.com/") && (
          <Button variant="outline" label={t("tracking.openBiteship")} onPress={() => void Linking.openURL(tracking.link!)} />
        )}
      </Card>
    </View>
  );
}
