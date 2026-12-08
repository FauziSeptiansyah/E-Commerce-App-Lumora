import { useState } from "react";
import { Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { useI18n } from "@/i18n";

export default function NewPasswordScreen() {
  const { t } = useI18n();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [message, setMessage] = useState<"form.demo" | "form.mismatch" | null>(null);

  return (
    <AuthScreen title={t("auth.newPassword")} text={t("auth.newPasswordText")}>
      <Field label={t("form.password")} secureTextEntry hint={t("form.passwordHint")} value={password} onChangeText={setPassword} />
      <Field label={t("form.confirmPassword")} secureTextEntry value={repeat} onChangeText={setRepeat} />
      <Button label={t("auth.continue")} onPress={() => setMessage(password === repeat ? "form.demo" : "form.mismatch")} />
      {message && <Text className="text-center text-xs text-muted">{t(message)}</Text>}
    </AuthScreen>
  );
}
