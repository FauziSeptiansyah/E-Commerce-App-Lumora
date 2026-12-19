import { Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";

/** Shared frame for the account forms: wordmark, title, then the fields. */
export function AuthScreen({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <Screen title="" right={<View />}>
      <View className="items-center gap-3 py-6">
        <Text className="font-brand text-xl tracking-[6px] text-ink">LUMORA</Text>
        <Text className="text-center font-serif text-3xl uppercase text-ink">{title}</Text>
        {text && <Text className="text-center text-sm text-muted">{text}</Text>}
      </View>
      {children}
    </Screen>
  );
}
