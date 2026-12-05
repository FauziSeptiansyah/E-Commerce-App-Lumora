import { Photo } from "@/components/ui/photo";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router"; 
import { banner } from "@/data";
import { useI18n } from "@/i18n";

export default function ForgotPasswordScreen() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");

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
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-ink bg-surface items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Content */}
        <View className="px-6 mt-12">
          <Text className="text-lg font-semibold mb-4">{t("auth.recovery")}</Text>

          {/* Email Input */}
          <TextInput
            placeholder={t("auth.emailPlaceholder")}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            className="border border-line px-4 py-3 mb-8"
          />

          {/* Continue Button */}
          <TouchableOpacity className="bg-ink py-3 items-center" onPress={() => router.push("/auth/new-pass")}>
            <Text className="text-white text-base">{t("auth.continue")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

