import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthScreen } from "@/features/auth/auth-screen";
import { errorMessage, useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";

export default function SignInScreen() {
  const { t } = useI18n();
  const signIn = useSession((s) => s.signIn);
  const expired = useSession((s) => s.expired);
  const { reset } = useLocalSearchParams<{ reset?: string }>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await signIn(email, password);
      // Kembali ke layar yang meminta masuk (mis. checkout); tanpa riwayat, ke akun.
      if (router.canGoBack()) router.back();
      else router.replace("/account");
    } catch (e) {
      setError(errorMessage(e));
    }
    setBusy(false);
  };

  return (
    <AuthScreen title={t("auth.signIn")} text={reset === "1" ? t("auth.resetDone") : expired ? t("session.expired") : t("auth.signInText")}>
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" value={email} onChangeText={setEmail} />
      <Field label={t("form.password")} secureTextEntry autoComplete="current-password" value={password} onChangeText={setPassword} />
      <Button label={busy ? t("session.working") : t("auth.signIn")} disabled={busy || !email || !password} onPress={submit} />
      {error ? <Text className="text-center text-xs text-danger">{error}</Text> : null}
      <TouchableOpacity className="self-start" onPress={() => router.push("/auth/forgot-pass")}>
        <Text className="text-sm text-ink underline">{t("auth.forgot")}</Text>
      </TouchableOpacity>

      <View className="mt-4 items-center gap-3 border-t border-line pt-6">
        <Text className="font-serif text-2xl text-ink">{t("auth.newUser")}</Text>
        <Text className="text-center text-sm text-muted">{t("auth.newUserText")}</Text>
        <Button className="self-stretch" label={t("auth.createAccount")} variant="outline" onPress={() => router.push("/auth/sign-up")} />
      </View>
    </AuthScreen>
  );
}
