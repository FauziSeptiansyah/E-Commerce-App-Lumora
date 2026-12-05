import { Photo } from "@/components/ui/photo";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import { banner } from "@/data";
import { useI18n } from "@/i18n";

export default function NewPasswordScreen() {
  const { t } = useI18n();
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View className="relative">
          <Photo
            source={banner[0].image}
            className="w-full h-48"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-ink bg-surface items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Content */}
        <View className="px-6 mt-12">
          <Text className="text-lg font-semibold mb-1">{t("auth.newPassword")}</Text>
          <Text className="text-sm text-muted mb-6">{t("auth.newPasswordText")}</Text>

          {/* Password Input */}
          <TextInput
            placeholder={t("form.password")}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            className="border border-line px-4 py-3 mb-4"
          />

          {/* Repassword Input */}
          <TextInput
            placeholder={t("form.confirmPassword")}
            secureTextEntry
            value={repassword}
            onChangeText={setRepassword}
            className="border border-line px-4 py-3 mb-8"
          />

          {/* Continue Button */}
          <TouchableOpacity className="bg-ink py-3 items-center">
            <Text className="text-white text-base">{t("auth.continue")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
