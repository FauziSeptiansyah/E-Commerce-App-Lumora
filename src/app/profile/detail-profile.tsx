import { router } from "expo-router";
import { useState } from "react";
import { Switch, Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { ChangePassword } from "@/features/account/change-password";
import { BirthDateFields, birthFromIso, birthToIso, NameFields, type Birth } from "@/features/account/profile-fields";
import { errorMessage, useSession } from "@/features/auth/session";
import { useSignInTitle } from "@/features/auth/use-sign-in-title";
import { useI18n } from "@/i18n";

export default function DetailProfileScreen() {
  const { t } = useI18n();
  const signInTitle = useSignInTitle();
  const { profile, updateProfile } = useSession();
  const [name, setName] = useState({ first: profile?.firstName ?? "", last: profile?.lastName ?? "" });
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [birth, setBirth] = useState<Birth>(birthFromIso(profile?.birthDate));
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!profile) {
    return (
      <Screen title={t("account.detailProfile")}>
        <EmptyState title={signInTitle} action={t("session.signIn")} onPress={() => router.push("/auth/sign-in")} />
      </Screen>
    );
  }

  const save = async () => {
    const birthDate = birthToIso(birth);
    if (birthDate === undefined) return setMessage({ text: t("session.badBirth"), ok: false });
    setBusy(true);
    try {
      await updateProfile({ firstName: name.first.trim(), lastName: name.last.trim(), phone: phone.trim(), birthDate });
      setMessage({ text: t("session.saved"), ok: true });
    } catch (e) {
      setMessage({ text: errorMessage(e), ok: false });
    }
    setBusy(false);
  };

  return (
    <Screen title={t("account.detailProfile")}>
      <NameFields values={{ ...name, onChange: (key, value) => setName((n) => ({ ...n, [key]: value })) }} />
      {/* Email tidak bisa diubah dari sini. */}
      <Field label={t("form.email")} value={profile.email} editable={false} />
      <Field label={t("form.phone")} keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} />
      <BirthDateFields values={birth} onChange={(key, value) => setBirth((b) => ({ ...b, [key]: value }))} />
      <View className="flex-row items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4">
        <View className="flex-1">
          <Text className="text-sm font-semibold text-ink">{t("account.promoTitle")}</Text>
          <Text className="text-xs text-muted">{t("account.promoText")}</Text>
        </View>
        <Switch
          value={profile.marketingOptIn}
          onValueChange={(value) => void updateProfile({ marketingOptIn: value }).catch((e) => setMessage({ text: errorMessage(e), ok: false }))}
          trackColor={{ true: "#141414" }}
        />
      </View>
      <Button className="mt-2" label={busy ? t("session.working") : t("account.update")} disabled={busy} onPress={save} />
      {message && <Text className={`text-center text-xs ${message.ok ? "text-accent" : "text-danger"}`}>{message.text}</Text>}
      <ChangePassword />
    </Screen>
  );
}
