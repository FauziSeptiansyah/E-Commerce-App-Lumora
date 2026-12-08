import { Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Photo } from "@/components/ui/photo";
import { collections } from "@/data";
import { useI18n } from "@/i18n";

export default function CollectionScreen() {
  const { t } = useI18n();

  return (
    <Screen title={t("nav.collection")}>
      {collections.map((item) => (
        <View key={item.id}>
          <Photo source={item.image} className="aspect-[4/5] w-full rounded-3xl bg-sand" />
          <Text className="mt-3 font-serif text-2xl text-ink">{item.title}</Text>
        </View>
      ))}
    </Screen>
  );
}
