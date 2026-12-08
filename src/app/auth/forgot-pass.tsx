import { router } from "expo-router";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { useI18n } from "@/i18n";

export default function ForgotPasswordScreen() {
  const { t } = useI18n();

  return (
    <AuthScreen title={t("auth.recovery")}>
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <Button label={t("auth.continue")} onPress={() => router.push("/auth/new-pass")} />
    </AuthScreen>
  );
}
