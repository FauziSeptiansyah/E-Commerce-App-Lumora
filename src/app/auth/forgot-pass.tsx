import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { requestReset, resetErrorKey } from "@/features/auth/password-reset";
import { useI18n } from "@/i18n";

export default function ForgotPasswordScreen() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await requestReset(email);
      router.push({ pathname: "/auth/verif-code", params: { email: email.trim() } });
    } catch (e) {
      setError(t(resetErrorKey(e)));
    }
    setBusy(false);
  };

  return (
    <AuthScreen title={t("auth.recovery")} text={t("auth.recoveryText")}>
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" value={email} onChangeText={setEmail} />
      <Button label={busy ? t("session.working") : t("auth.sendCode")} disabled={busy || !email.includes("@")} onPress={submit} />
      {error ? <Text className="text-center text-xs text-danger">{error}</Text> : null}
    </AuthScreen>
  );
}
