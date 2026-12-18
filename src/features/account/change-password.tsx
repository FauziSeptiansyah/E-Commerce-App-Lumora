import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { ApiError, apiSend } from "@/data/api";
import { errorMessage, useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";

/** Ubah kata sandi saat sudah masuk: PUT /v1/me/password (204 bila berhasil). */
export function ChangePassword() {
  const { t } = useI18n();
  const token = useSession((s) => s.token);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (next.length < 8) return setMessage({ text: t("form.passwordHint"), ok: false });
    if (next !== repeat) return setMessage({ text: t("form.mismatch"), ok: false });
    setBusy(true);
    setMessage(null);
    try {
      await apiSend("PUT", "me/password", { token, body: { currentPassword: current, newPassword: next } });
      setCurrent("");
      setNext("");
      setRepeat("");
      setMessage({ text: t("account.passwordChanged"), ok: true });
    } catch (e) {
      const text =
        e instanceof ApiError && e.status === 422 && e.message.includes("lama") ? t("account.wrongCurrent")
        : e instanceof ApiError && e.status === 429 ? t("auth.tooMany")
        : errorMessage(e);
      setMessage({ text, ok: false });
    }
    setBusy(false);
  };

  return (
    <View className="mt-6 gap-4 border-t border-line pt-6">
      <Text className="font-serif text-2xl text-ink">{t("account.changePassword")}</Text>
      <Field label={t("account.currentPassword")} secureTextEntry autoComplete="current-password" value={current} onChangeText={setCurrent} />
      <Field label={t("account.newPassword")} secureTextEntry hint={t("form.passwordHint")} autoComplete="new-password" value={next} onChangeText={setNext} />
      <Field label={t("form.confirmPassword")} secureTextEntry autoComplete="new-password" value={repeat} onChangeText={setRepeat} />
      <Button label={busy ? t("session.working") : t("account.changePassword")} disabled={busy || !current || !next || !repeat} onPress={submit} />
      {message && <Text className={`text-center text-xs ${message.ok ? "text-accent" : "text-danger"}`}>{message.text}</Text>}
    </View>
  );
}
