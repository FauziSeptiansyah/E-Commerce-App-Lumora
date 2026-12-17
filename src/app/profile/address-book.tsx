import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, EmptyState } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { useAddresses, type AddressInput } from "@/features/account/addresses-store";
import { RegionFields } from "@/features/account/region-fields";
import { errorMessage, useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";

const empty: AddressInput = { label: "", recipientName: "", phone: "", street: "", district: "", city: "", province: "", postalCode: "", isDefault: false };

export default function AddressBookScreen() {
  const { t } = useI18n();
  const signInTitle = useSignInTitle();
  const token = useSession((s) => s.token);
  const { addresses, load, save, remove } = useAddresses();
  const [form, setForm] = useState<AddressInput>(empty);
  const [editing, setEditing] = useState<string | undefined>();
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => { void load().catch((e) => setMessage({ text: errorMessage(e), ok: false })); }, [load, token]);

  if (!token) {
    return (
      <Screen title={t("account.addresses")}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  const set = (key: keyof AddressInput) => (value: string) => setForm((f) => ({ ...f, [key]: value }));
  const submit = async () => {
    try {
      await save(form, editing);
      setForm(empty);
      setEditing(undefined);
      setMessage({ text: t("session.saved"), ok: true });
    } catch (e) {
      setMessage({ text: errorMessage(e), ok: false });
    }
  };

  return (
    <Screen title={t("account.addresses")}>
      {addresses.length === 0 && <Text className="text-sm text-muted">{t("session.noAddress")}</Text>}
      {addresses.map((a) => (
        <Card key={a.id} className="gap-1">
          <Text className="text-sm font-semibold text-ink">{a.label}{a.isDefault ? ` · ${t("account.defaultAddress")}` : ""}</Text>
          <Text className="text-sm text-ink">{a.recipientName} · {a.phone}</Text>
          <Text className="text-xs text-muted">{[a.street, a.district, a.city, a.province, a.postalCode].join(", ")}</Text>
          <View className="mt-2 flex-row gap-5">
            <TouchableOpacity onPress={() => { setEditing(a.id); setForm({ label: a.label, recipientName: a.recipientName, phone: a.phone, street: a.street, district: a.district, city: a.city, province: a.province, postalCode: a.postalCode, isDefault: a.isDefault }); }}>
              <Text className="text-xs text-ink underline">{t("account.update")}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => void remove(a.id).catch((e) => setMessage({ text: errorMessage(e), ok: false }))}>
              <Text className="text-xs text-danger underline">{t("session.delete")}</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ))}

      <Text className="mt-2 font-serif text-2xl text-ink">{editing ? t("account.update") : t("session.addAddress")}</Text>
      <Field label={t("session.label")} value={form.label} onChangeText={set("label")} />
      <Field label={t("session.recipient")} autoComplete="name" value={form.recipientName} onChangeText={set("recipientName")} />
      <Field label={t("form.phone")} keyboardType="phone-pad" autoComplete="tel" value={form.phone} onChangeText={set("phone")} />
      <Field label={t("form.address")} autoComplete="street-address" value={form.street} onChangeText={set("street")} />
      <RegionFields
        value={{ province: form.province, city: form.city, district: form.district }}
        onChange={(region) => setForm((f) => ({ ...f, ...region }))}
      />
      <Field label={t("form.postalCode")} keyboardType="number-pad" maxLength={5} value={form.postalCode} onChangeText={set("postalCode")} />
      <TouchableOpacity onPress={() => setForm((f) => ({ ...f, isDefault: !f.isDefault }))}>
        <Text className="text-sm text-ink">{form.isDefault ? "☑" : "☐"} {t("session.makeDefault")}</Text>
      </TouchableOpacity>
      <Button label={editing ? t("account.update") : t("session.addAddress")} onPress={submit} />
      {message && <Text className={`text-center text-xs ${message.ok ? "text-accent" : "text-danger"}`}>{message.text}</Text>}
    </Screen>
  );
}
