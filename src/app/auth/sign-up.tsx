import Checkbox from "expo-checkbox";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { BirthDateFields, NameFields } from "@/features/account/profile-fields";
import { AuthScreen } from "@/features/auth/auth-screen";
import { useI18n } from "@/i18n";

export default function CreateAccountScreen() {
  const { t } = useI18n();
  const [agreed, setAgreed] = useState(false);

  return (
    <AuthScreen title={t("auth.createAccount")} text={t("auth.welcome")}>
      <NameFields />
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <Field label={t("form.password")} secureTextEntry hint={t("form.passwordHint")} autoComplete="new-password" />
      <BirthDateFields />
      <View className="flex-row items-start gap-3">
        <Checkbox value={agreed} onValueChange={setAgreed} color={agreed ? "#141414" : undefined} />
        <Text className="flex-1 text-sm text-muted">
          {t("auth.agree")} <Text className="underline">{t("auth.privacy")}</Text>
        </Text>
      </View>
      <Button label={t("auth.signUp")} disabled={!agreed} onPress={() => router.push("/auth/verif-code")} />
      <TouchableOpacity className="py-2" onPress={() => router.push("/auth/sign-in")}>
        <Text className="text-center text-xs text-ink underline">{t("auth.haveAccount")}</Text>
      </TouchableOpacity>
    </AuthScreen>
  );
}
