import Checkbox from "expo-checkbox";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { BirthDateFields, birthToIso, NameFields, type Birth } from "@/features/account/profile-fields";
import { AuthScreen } from "@/features/auth/auth-screen";
import { errorMessage, useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";

export default function CreateAccountScreen() {
  const { t } = useI18n();
  const signUp = useSession((s) => s.signUp);
  const [agreed, setAgreed] = useState(false);
  const [promo, setPromo] = useState(false);
  const [name, setName] = useState({ first: "", last: "" });
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birth, setBirth] = useState<Birth>({ day: "", month: "", year: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const birthDate = birthToIso(birth);
    if (birthDate === undefined) return setError(t("session.badBirth"));
    setBusy(true);
    setError("");
    try {
      await signUp({ email, password, firstName: name.first.trim(), lastName: name.last.trim(), phone: phone.trim(), birthDate, marketingOptIn: promo });
      router.replace("/account");
    } catch (e) {
      setError(errorMessage(e));
    }
    setBusy(false);
  };

  return (
    <AuthScreen title={t("auth.createAccount")} text={t("auth.welcome")}>
      <NameFields values={{ ...name, onChange: (key, value) => setName((n) => ({ ...n, [key]: value })) }} />
      <Field label={t("form.phone")} keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} />
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" value={email} onChangeText={setEmail} />
      <Field label={t("form.password")} secureTextEntry hint={t("form.passwordHint")} autoComplete="new-password" value={password} onChangeText={setPassword} />
      <BirthDateFields values={birth} onChange={(key, value) => setBirth((b) => ({ ...b, [key]: value }))} />
      <View className="flex-row items-start gap-3">
        <Checkbox value={agreed} onValueChange={setAgreed} color={agreed ? "#141414" : undefined} />
        <Text className="flex-1 text-sm text-muted">
          {t("auth.agree")} <Text className="underline">{t("auth.privacy")}</Text>
        </Text>
      </View>
      <View className="flex-row items-start gap-3">
        <Checkbox value={promo} onValueChange={setPromo} color={promo ? "#141414" : undefined} />
        <Text className="flex-1 text-sm text-muted">{t("form.promoOptIn")}</Text>
      </View>
      <Button label={busy ? t("session.working") : t("auth.signUp")} disabled={!agreed || busy || !email || !password || !name.first || !phone} onPress={submit} />
      {error ? <Text className="text-center text-xs text-danger">{error}</Text> : null}
      <TouchableOpacity className="py-2" onPress={() => router.push("/auth/sign-in")}>
        <Text className="text-center text-xs text-ink underline">{t("auth.haveAccount")}</Text>
      </TouchableOpacity>
    </AuthScreen>
  );
}
