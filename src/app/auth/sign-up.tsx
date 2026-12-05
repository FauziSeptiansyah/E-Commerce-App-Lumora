import { Photo } from "@/components/ui/photo";
import Checkbox from "expo-checkbox";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ChevronDown } from "lucide-react-native";
import { banner } from "@/data";
import { useI18n } from "@/i18n";

export default function CreateAccountScreen() {
  const { t } = useI18n();
  const [isChecked, setChecked] = useState(false);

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
          {/* Logo Circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-ink bg-surface items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6 mt-12">
          <Text className="text-xl font-semibold mb-6">{t("auth.welcome")}</Text>

          {/* Inputs */}
          <TextInput
            placeholder={t("form.email")}
            className="border border-line px-4 py-3 mb-4"
            keyboardType="email-address"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder={t("form.firstName")}
            className="border border-line px-4 py-3 mb-4"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder={t("form.lastName")}
            className="border border-line px-4 py-3 mb-4"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder={t("form.password")}
            className="border border-line px-4 py-3 mb-6"
            secureTextEntry
            placeholderTextColor="#666"
          />

          {/* Date of Birth */}
          <Text className="uppercase font-semibold text-sm">{t("form.birthDate")}</Text>
          <Text className="text-xs text-muted mb-2">
            {t("form.ageHint", { age: 17 })}
          </Text>

          <View className="flex-row gap-2 mb-4">
            {/* Day */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-line rounded-none px-4 py-3">
              <Text className="text-muted">{t("form.day")}</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>

            {/* Month */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-line rounded-none px-4 py-3">
              <Text className="text-muted">{t("form.month")}</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>

            {/* Year */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-line rounded-none px-4 py-3">
              <Text className="text-muted">{t("form.year")}</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>
          </View>

          {/* Privacy Policy */}
          <View className="flex-row items-start mb-8 mt-5">
            <Checkbox
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? "#000" : undefined}
              style={{ marginTop: 4 }}
            />
            <Text className="ml-3 text-muted text-sm flex-1">
              {t("auth.agree")}{" "}
              <Text className="underline">{t("auth.privacy")}</Text>
            </Text>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            className="bg-ink py-3 items-center"
            onPress={() => router.push("/auth/verif-code")}
          >
            <Text className="text-white text-base">{t("auth.signUp")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
