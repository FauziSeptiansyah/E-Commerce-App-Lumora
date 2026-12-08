import { router } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TriangleAlert } from "lucide-react-native";
import { useI18n } from "@/i18n";

export default function NotFoundScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <View className="flex-1 items-center justify-center px-6">
        {/* Icon */}
        <TriangleAlert size={80} color="black" />

        {/* Title */}
        <Text className="mt-6 text-2xl font-bold text-center text-ink">{t("notFound.title")}</Text>

        {/* Subtitle */}
        <Text className="mt-2 text-center text-muted">
          {t("notFound.text")}
        </Text>

        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/home")}
          className="rounded-full mt-6 px-6 py-3 bg-ink active:opacity-80"
        >
          <Text className="text-white font-medium">{t("notFound.home")}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
