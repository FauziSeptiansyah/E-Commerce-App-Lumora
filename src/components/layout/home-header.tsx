import { Text, View } from "react-native";

import { LanguageSwitcher } from "@/features/account/language-switcher";
import { NotificationBell } from "@/features/notifications/bell";
import { SearchButton } from "@/features/search/search-button";

export default function Header({ divider = true }: { divider?: boolean }) {
  return (
    <View
      className={`h-14 flex-row items-center justify-between border-b px-4 ${divider ? "border-line" : "border-transparent"}`}
    >
      <Text className="font-brand text-xl tracking-[6px] text-ink">LUMORA</Text>

      <View className="flex-row items-center gap-4">
        <LanguageSwitcher />
        <SearchButton />
        <NotificationBell />
      </View>
    </View>
  );
}
