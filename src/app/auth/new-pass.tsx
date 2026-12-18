import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { resetErrorKey, resetPassword } from "@/features/auth/password-reset";
import { useI18n } from "@/i18n";

export default function NewPasswordScreen() {
  const { t } = useI18n();
  const { email = "", code = "" } = useLocalSearchParams<{ email?: string; code?: string }>();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (password.length < 8) return setError(t("form.passwordHint"));
    if (password !== repeat) return setError(t("form.mismatch"));
    setBusy(true);
    setError("");
    try {
      await resetPassword(email, code, password);
      // Kembali ke layar masuk yang sudah ada di tumpukan, dengan pemberitahuan berhasil.
      router.dismissTo({ pathname: "/auth/sign-in", params: { reset: "1" } });
    } catch (e) {
      setError(t(resetErrorKey(e)));
    }
    setBusy(false);
  };

  return (
    <AuthScreen title={t("auth.newPassword")} text={t("auth.newPasswordText")}>
      <Field label={t("form.password")} secureTextEntry hint={t("form.passwordHint")} autoComplete="new-password" value={password} onChangeText={setPassword} />
      <Field label={t("form.confirmPassword")} secureTextEntry autoComplete="new-password" value={repeat} onChangeText={setRepeat} />
      <Button label={busy ? t("session.working") : t("auth.continue")} disabled={busy || !password || !repeat} onPress={submit} />
      {error ? <Text className="text-center text-xs text-danger">{error}</Text> : null}
    </AuthScreen>
  );
}
