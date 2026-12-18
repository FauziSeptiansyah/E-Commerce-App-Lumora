import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/button";
import { AuthScreen } from "@/features/auth/auth-screen";
import { requestReset, resetErrorKey } from "@/features/auth/password-reset";
import { useI18n } from "@/i18n";

// Server menunggu 1 menit antar pengiriman kode.
const COOLDOWN = 60;

export default function VerificationCodeScreen() {
  const { t } = useI18n();
  const { email = "" } = useLocalSearchParams<{ email?: string }>();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [wait, setWait] = useState(COOLDOWN);
  const [note, setNote] = useState<{ text: string; error: boolean } | null>(null);
  const inputsRef = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const handleChange = (text: string, index: number) => {
    // Menempel kode lengkap mengisi semua kotak sekaligus.
    const digits = text.replace(/\D/g, "");
    if (digits.length > 1) {
      setOtp(digits.slice(0, 6).padEnd(6, " ").split("").map((d) => d.trim()));
      inputsRef.current[Math.min(digits.length, 6) - 1]?.focus();
      return;
    }
    if (text !== "" && digits === "") return;
    const next = [...otp];
    next[index] = digits;
    setOtp(next);
    if (digits && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKey = (key: string, index: number) => {
    if (key === "Backspace" && !otp[index] && index > 0) inputsRef.current[index - 1]?.focus();
  };

  const resend = async () => {
    if (wait > 0) return;
    setNote(null);
    try {
      await requestReset(email);
      setWait(COOLDOWN);
      setNote({ text: t("auth.resent"), error: false });
    } catch (e) {
      setNote({ text: t(resetErrorKey(e)), error: true });
    }
  };

  return (
    <AuthScreen title={t("auth.otpTitle")} text={t("auth.otpSentTo", { email })}>
      <View className="flex-row justify-between">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKey(e.nativeEvent.key, index)}
            keyboardType="number-pad"
            autoComplete={index === 0 ? "sms-otp" : "off"}
            textContentType={index === 0 ? "oneTimeCode" : "none"}
            className="h-14 w-12 rounded-xl border border-line bg-surface text-center text-xl text-ink"
            accessibilityLabel={`${t("auth.otpTitle")} ${index + 1}`}
          />
        ))}
      </View>
      <View className="flex-row flex-wrap items-center justify-center gap-1">
        <Text className="text-sm text-muted">{t("auth.otpNotReceived")}</Text>
        <TouchableOpacity disabled={wait > 0} onPress={resend} accessibilityRole="button">
          <Text className={`text-sm font-semibold ${wait > 0 ? "text-muted" : "text-ink underline"}`}>
            {wait > 0 ? `${t("auth.resend")} ${t("auth.resendIn", { time: `${wait} ${t("auth.seconds")}` })}` : t("auth.resend")}
          </Text>
        </TouchableOpacity>
      </View>
      {note ? <Text className={`text-center text-xs ${note.error ? "text-danger" : "text-accent"}`}>{note.text}</Text> : null}
      <Button
        label={t("auth.continue")}
        disabled={otp.some((digit) => !digit)}
        onPress={() => router.push({ pathname: "/auth/new-pass", params: { email, code: otp.join("") } })}
      />
    </AuthScreen>
  );
}
