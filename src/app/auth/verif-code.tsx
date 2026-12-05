import { Photo } from "@/components/ui/photo";
import React, { useRef, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { banner } from "@/data";
import { router } from "expo-router";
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
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Banner */}
        <View className="relative">
          <Photo
            source={banner[0].image}
            className="w-full h-48"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border border-ink bg-surface items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Content */}
        <View className="px-6 mt-12 items-center">
          <Text className="text-lg font-semibold mb-2">{t("auth.otpTitle")}</Text>
          <Text className="text-center text-muted mb-8">
            {t("auth.otpSent")}{" "}
            <Text className="font-medium">name@gmail.com</Text>
          </Text>

          {/* OTP Inputs */}
          <View className="flex-row justify-between mb-6 w-full">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(el) => {
                  inputsRef.current[index] = el;
                }}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                keyboardType="numeric"
                maxLength={1}
                className="border-b border-line w-10 text-center text-lg"
              />
            ))}
          </View>

          {/* Resend Section */}
          <Text className="text-muted mb-4">
            {t("auth.otpNotReceived")}{" "}
            <Text className="font-medium">{t("auth.resend")}</Text> {t("auth.resendIn", { time: "00:60" })}
          </Text>

          <Text className="text-muted mb-8">
            {t("auth.wrongEmail")} <Text className="font-medium">{t("auth.here")}</Text>
          </Text>

          {/* Continue Button */}
          <TouchableOpacity
            className="bg-ink py-3 w-full items-center"
            onPress={() => router.push("../not-found")}
          >
            <Text className="text-white text-base">{t("auth.continue")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
