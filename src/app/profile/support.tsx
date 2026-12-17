import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, EmptyState } from "@/components/ui/card";
import { Choice } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";
import { apiSend } from "@/data/api";
import { errorMessage, useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";
import { formatDate } from "@/lib/format";
import type * as C from "@/types/contract";

// Tiket bantuan pelanggan: daftar (me/tickets) dan formulir tiket baru.
export default function SupportScreen() {
  const { t, locale } = useI18n();
  const signInTitle = useSignInTitle();
  const token = useSession((s) => s.token);
  const [tickets, setTickets] = useState<C.SupportTicket[]>([]);
  const [orders, setOrders] = useState<C.Order[]>([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState("");
  const [notice, setNotice] = useState<{ text: string; ok: boolean } | null>(null);

  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!token) return;
    let current = true;
    Promise.all([apiSend<C.SupportTicket[]>("GET", "me/tickets?limit=50", { token }), apiSend<C.Order[]>("GET", "me/orders?limit=100", { token })])
      .then(([rows, mine]) => { if (current) { setTickets(rows); setOrders(mine); } }, () => undefined);
    return () => { current = false; };
  }, [token, version]);

  if (!token) {
    return (
      <Screen title={t("support.title")}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  const submit = async () => {
    try {
      await apiSend("POST", "me/tickets", { token, body: { subject: subject.trim(), message: message.trim(), ...(orderId ? { orderId } : {}) } });
      setSubject(""); setMessage(""); setOrderId("");
      setNotice({ text: t("support.sent"), ok: true });
      setVersion((v) => v + 1);
    } catch (e) {
      setNotice({ text: errorMessage(e), ok: false });
    }
  };

  return (
    <Screen title={t("support.title")}>
      {tickets.length === 0 && <Text className="text-sm text-muted">{t("support.empty")}</Text>}
      {tickets.map((k) => (
        <Card key={k.id} className="gap-1">
          <Text className="text-sm font-semibold text-ink">{k.ticketNumber} · {k.subject}</Text>
          <Text className="text-xs text-muted">{t(`support.status.${k.status}` as never)} · {formatDate(k.createdAt, locale)}</Text>
          <Text className="text-sm text-ink">{k.message}</Text>
          {k.reply && <Text className="border-l-2 border-ink pl-3 text-sm text-ink">{k.reply}</Text>}
        </Card>
      ))}
      <Text className="mt-2 font-serif text-2xl text-ink">{t("support.new")}</Text>
      <Field label={t("support.subject")} value={subject} onChangeText={setSubject} maxLength={150} />
      <Choice label={t("support.order")} value={orderId} onChange={setOrderId}
        options={[{ value: "", label: t("support.noOrder") }, ...orders.slice(0, 5).map((o) => ({ value: o.id, label: o.orderNumber }))]} />
      <Field label={t("support.message")} value={message} onChangeText={setMessage} multiline numberOfLines={4} maxLength={2000} className="min-h-24" />
      <Button label={t("support.submit")} onPress={submit} disabled={!subject.trim() || !message.trim()} />
      {notice && <Text className={`text-center text-xs ${notice.ok ? "text-accent" : "text-danger"}`}>{notice.text}</Text>}
    </Screen>
  );
}
