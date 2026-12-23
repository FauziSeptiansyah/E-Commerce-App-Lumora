import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, EmptyState, Rows } from "@/components/ui/card";
import { Choice } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";
import { product } from "@/data";
import { apiSend } from "@/data/api";
import type * as C from "@/types/contract";
import { useAddresses } from "@/features/account/addresses-store";
import { errorMessage, useSession } from "@/features/auth/session";
import { LineItem } from "@/features/cart/line-item";
import { priceLines, useCart } from "@/features/cart/store";
import { useOrders } from "@/features/order/orders-store";
import { VoucherForm } from "@/features/order/voucher-form";
import { ChannelPicker, usePaymentChannels } from "@/features/payment/channels";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";

type Quote = { itemsSubtotal: number; voucherDiscount: number; memberDiscount: number; shippingFee: number; shippingDiscount: number; grandTotal: number; shippingEtdDays?: string; shippingSource?: "biteship" | "store" };

export default function CheckoutScreen() {
  const { t } = useI18n();
  const signInTitle = useSignInTitle();
  const lines = useCart((state) => state.lines);
  const token = useSession((s) => s.token);
  const { addresses, load } = useAddresses();
  const { items, subtotal } = priceLines(lines);

  const [shippingMethods, setShippingMethods] = useState<C.ShippingMethod[]>([]);
  const { channels, error: channelsError } = usePaymentChannels();
  const place = useOrders((s) => s.place);
  const [pickedAddress, setAddressId] = useState("");
  const [shippingMethodId, setShippingMethodId] = useState("");
  const [paymentChannel, setPaymentChannel] = useState("");
  const { voucher } = useLocalSearchParams<{ voucher?: string }>();
  const [voucherCode, setVoucherCode] = useState(voucher ?? "");
  const [note, setNote] = useState("");
  const [quote, setQuote] = useState<Quote | null>(null);
  // Ongkir tiap layanan untuk alamat dan isi keranjang sekarang; "unavailable" bila kurir tidak melayani provinsi itu.
  const [availability, setAvailability] = useState<{ key: string; byMethod: Record<string, Quote | "unavailable" | "unknown"> }>({ key: "", byMethod: {} });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Data pilihan: alamat dan kurir dari backend.
  useEffect(() => {
    if (!token) return;
    void Promise.all([load(), apiSend<C.ShippingMethod[]>("GET", "shipping-methods")])
      .then(([, shipping]) => {
        setShippingMethods(shipping);
        setShippingMethodId((current) => current || shipping[0]?.id || "");
      })
      .catch((e) => setError(errorMessage(e)));
  }, [token, load]);

  // Alamat pilihan; selama belum memilih, pakai alamat utama.
  const addressId = pickedAddress || addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || "";

  /** Id varian di backend untuk (produk, ukuran) di keranjang. */
  const toBody = (methodId = shippingMethodId) => ({
    items: items.map((i) => {
      const variant = product.find((p) => p.id === i.productId)?.variants.find((v) => v.size === i.size);
      return { variantId: variant?.id ?? "", quantity: i.quantity };
    }),
    addressId, shippingMethodId: methodId, voucherCode: voucherCode.trim(), paymentChannel, customerNote: note.trim() || null,
  });

  const key = JSON.stringify([lines, addressId, shippingMethodId, voucherCode]);
  useEffect(() => {
    if (!token || !addressId || !shippingMethodId || lines.length === 0) return;
    let current = true;
    apiSend<Quote>("POST", "me/checkout/quote", { token, body: toBody() }).then(
      (q) => current && (setQuote(q), setError("")),
      (e) => current && (setQuote(null), setError(errorMessage(e))),
    );
    return () => { current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, token]);

  // Periksa tiap layanan ke alamat ini, supaya pembeli tidak memilih kurir yang ternyata tidak melayani provinsinya.
  const availabilityKey = JSON.stringify([lines, addressId, voucherCode, shippingMethods.map((m) => m.id)]);
  useEffect(() => {
    if (!token || !addressId || lines.length === 0 || shippingMethods.length === 0) return;
    let current = true;
    void Promise.all(
      shippingMethods.map(async (m) => {
        try {
          return [m.id, await apiSend<Quote>("POST", "me/checkout/quote", { token, body: toBody(m.id) })] as const;
        } catch (e) {
          // Pesan backend: "layanan kurir tidak tersedia untuk provinsi ...". Galat lain (stok, voucher) bukan soal kurir.
          return [m.id, /kurir/i.test(errorMessage(e)) ? "unavailable" : "unknown"] as const;
        }
      }),
    ).then((entries) => {
      if (!current) return;
      const byMethod = Object.fromEntries(entries);
      setAvailability({ key: availabilityKey, byMethod });
      // Layanan terpilih tidak melayani alamat ini: pindah ke layanan pertama yang bisa.
      const firstOk = shippingMethods.find((m) => byMethod[m.id] !== "unavailable");
      setShippingMethodId((currentId) => (byMethod[currentId] === "unavailable" && firstOk ? firstOk.id : currentId));
    });
    return () => { current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availabilityKey, token]);
  const byMethod = availability.key === availabilityKey ? availability.byMethod : {};
  const province = addresses.find((a) => a.id === addressId)?.province ?? "";

  if (items.length === 0) {
    return (
      <Screen title={t("checkout.title")}>
        <EmptyState title={t("checkout.empty")} action={t("checkout.browse")} onPress={() => router.push("/shop")} />
      </Screen>
    );
  }
  if (!token) {
    return (
      <Screen title={t("checkout.title")}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  const placeOrder = async () => {
    setBusy(true);
    try {
      const order = await place(toBody());
      useCart.setState({ lines: [] });
      router.replace(`/order/detail-order?id=${order.id}`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  };

  const discountRows = (quote
    ? ([[t("session.voucherDiscount"), quote.voucherDiscount], [t("session.memberDiscount"), quote.memberDiscount], [t("session.shippingDiscount"), quote.shippingDiscount]] as [string, number][])
    : []
  ).filter(([, value]) => value > 0).map(([label, value]): [string, string] => [label, `−${formatRupiah(value)}`]);

  return (
    <Screen
      title={t("checkout.title")}
      footer={
        <>
          {error || channelsError ? <Text className="mb-2 text-center text-xs text-danger">{error || channelsError}</Text> : null}
          <Button
            label={busy ? t("session.placing") : `${t("checkout.placeOrder")} · ${quote ? formatRupiah(quote.grandTotal) : formatRupiah(subtotal)}`}
            disabled={busy || !quote || !paymentChannel}
            onPress={placeOrder}
          />
        </>
      }
    >
      <Text className="font-serif text-2xl text-ink">{t("session.address")}</Text>
      {addresses.length === 0 ? (
        <EmptyState title={t("session.noAddress")} action={t("session.addAddress")} onPress={() => router.push("/profile/address-book")} />
      ) : (
        <Choice
          label={t("session.address")}
          value={addressId}
          onChange={setAddressId}
          options={addresses.map((a) => ({ value: a.id, label: `${a.label} — ${a.recipientName}`, hint: [a.street, a.city, a.province].join(", ") }))}
        />
      )}
      <Field label={t("checkout.note")} placeholder={t("checkout.notePlaceholder")} value={note} onChangeText={setNote} />

      <Choice label={t("session.shippingMethod")} value={shippingMethodId} onChange={setShippingMethodId} options={shippingMethods.map((m) => {
        const status = byMethod[m.id];
        return {
          value: m.id,
          label: `${m.courierName} ${m.serviceName}`,
          disabled: status === "unavailable",
          hint: status === "unavailable"
            ? t("session.shipUnavailable", { province })
            : typeof status === "object"
              ? [formatRupiah(status.shippingFee), status.shippingEtdDays && t("session.shipEta", { days: status.shippingEtdDays })].filter(Boolean).join(" · ")
              : undefined,
        };
      })} />
      <Text className="mt-2 font-serif text-2xl text-ink">{t("session.paymentMethod")}</Text>
      <ChannelPicker channels={channels} value={paymentChannel} onChange={setPaymentChannel} />

      <Card className="mt-2 gap-4">
        <Text className="font-serif text-2xl text-ink">{t("checkout.summary")}</Text>
        {items.map((item) => (
          <LineItem key={`${item.productId}-${item.size}`} item={item} />
        ))}
        <VoucherForm initialCode={voucher} onApply={setVoucherCode} message={voucherCode ? (error || t("session.voucherApplied")) : undefined} />
        <Rows
          rows={[
            [t("checkout.subtotal"), formatRupiah(quote?.itemsSubtotal ?? subtotal)],
            ...discountRows,
            [t("checkout.shipping"), quote ? formatRupiah(quote.shippingFee) : t("checkout.shippingPending")],
            [t("checkout.total"), quote ? formatRupiah(quote.grandTotal) : t("session.calculating")],
          ]}
        />
        {quote?.shippingSource === "store" && <Text className="text-xs text-muted">{t("checkout.shipStore")}</Text>}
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
