import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { useI18n } from "@/i18n";

export default function SignInScreen() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  return (
    <AuthScreen title={t("auth.signIn")} text={t("auth.signInText")}>
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <Field label={t("form.password")} secureTextEntry autoComplete="current-password" />
      <TouchableOpacity className="self-end" onPress={() => router.push("/auth/forgot-pass")}>
        <Text className="text-xs text-ink underline">{t("auth.forgot")}</Text>
      </TouchableOpacity>
      <Button label={t("auth.signIn")} onPress={() => setSent(true)} />
      {sent && <Text className="text-center text-xs text-muted">{t("form.demo")}</Text>}

      <View className="mt-4 items-center gap-3 border-t border-line pt-6">
        <Text className="font-serif text-2xl text-ink">{t("auth.newUser")}</Text>
        <Text className="text-center text-sm text-muted">{t("auth.newUserText")}</Text>
        <Button className="self-stretch" label={t("auth.createAccount")} variant="outline" onPress={() => router.push("/auth/sign-up")} />
      </View>
    </AuthScreen>
  );
}
