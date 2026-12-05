import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ChevronLeft, ChevronDown } from "lucide-react-native";
import Header from "@/components/layout/back-header";
import { useI18n } from "@/i18n";

export default function DetailProfileScreen() {
  const { t } = useI18n();
  const router = useRouter();

  // State form
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("account.detailProfile")} />

        {/* Form */}
        <View className="px-6 mt-4">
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

          {/* Sign Up Button */}
          <TouchableOpacity className="bg-ink py-3 items-center">
            <Text className="text-white text-base">{t("account.update")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
