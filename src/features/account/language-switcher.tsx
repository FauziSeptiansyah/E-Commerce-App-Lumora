import { Text, TouchableOpacity, View } from "react-native";

import { LOCALES, useI18n } from "@/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <View className="flex-row border border-line" accessibilityLabel={t("nav.language")}>
      {LOCALES.map((option) => {
        const active = option === locale;
        return (
          <TouchableOpacity
            key={option}
            className={`px-2 py-1 ${active ? "bg-ink" : "bg-surface"}`}
            onPress={() => setLocale(option)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text className={`text-xs font-semibold uppercase ${active ? "text-white" : "text-ink"}`}>
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
