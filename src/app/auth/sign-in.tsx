import { Photo } from "@/components/ui/photo";
import React from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { banner } from "@/data";
import { useI18n } from "@/i18n";

export default function SignInScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>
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

        {/* Form */}
        <View className="px-6 mt-12">
          <Text className="text-xl font-semibold">{t("auth.greeting")}</Text>
          <Text className="text-muted mb-6">{t("auth.signInText")}</Text>

          {/* Email Input */}
          <TextInput
            placeholder={t("form.email")}
            className="border border-line rounded-none px-4 py-3 mb-4"
            keyboardType="email-address"
          />

          {/* Password Input */}
          <TextInput
            placeholder={t("form.password")}
            className="border border-line rounded-none px-4 py-3 mb-2"
            secureTextEntry
          />

          {/* Forgot Password */}
          <TouchableOpacity className="mb-6">
            <Text className="text-sm text-muted">
              {t("auth.forgot")}{" "}
              <Text
                className="text-ink underline font-medium"
                onPress={() => router.push("/auth/forgot-pass")}
              >{t("auth.clickHere")}</Text>
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity className="bg-ink py-3 items-center mb-8">
            <Text className="text-white text-base">{t("auth.signIn")}</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-8">
            <View className="flex-1 h-[1px] bg-line" />
            <Text className="mx-2 text-muted">{t("auth.or")}</Text>
            <View className="flex-1 h-[1px] bg-line" />
          </View>

          {/* New User */}
          <Text className="text-lg font-semibold text-center mb-2">{t("auth.newUser")}</Text>
          <Text className="text-muted text-center mb-6">
            {t("auth.newUserText")}
          </Text>

          {/* Create Account Button */}
          <TouchableOpacity className="bg-ink py-3 items-center">
            <Text
              className="text-white text-base uppercase"
              onPress={() => router.push("/auth/sign-up")}
            >
              {t("auth.createAccount")}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
