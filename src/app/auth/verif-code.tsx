import { router } from "expo-router";
import React, { useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/button";
import { AuthScreen } from "@/features/auth/auth-screen";
import { useI18n } from "@/i18n";

export default function VerificationCodeScreen() {
  const { t } = useI18n();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < 5) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  return (
    <AuthScreen title={t("auth.otpTitle")} text={t("auth.otpSent")}>
      <View className="flex-row justify-between">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            keyboardType="number-pad"
            maxLength={1}
            className="h-14 w-12 rounded-xl border border-line bg-surface text-center text-xl text-ink"
          />
        ))}
      </View>
      <Text className="text-center text-sm text-muted">
        {t("auth.otpNotReceived")} <Text className="font-semibold text-ink">{t("auth.resend")}</Text>
      </Text>
      <Button label={t("auth.continue")} disabled={otp.some((digit) => !digit)} onPress={() => router.replace("/account")} />
    </AuthScreen>
  );
}
