import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

import { LanguageSwitcher } from "@/features/account/language-switcher";
import { SearchButton } from "@/features/search/search-button";

export default function Header({ divider = true }: { divider?: boolean }) {
  const router = useRouter();

  return (
    <View
      className={`h-14 flex-row items-center justify-between border-b px-4 ${divider ? "border-line" : "border-transparent"}`}
    >
      <Text className="font-brand text-xl tracking-[6px] text-ink">LUMORA</Text>

      <View className="flex-row items-center gap-4">
        <LanguageSwitcher />
        <SearchButton />
        <TouchableOpacity onPress={() => router.push("/notification")}>
          <Bell size={22} color="#141414" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
