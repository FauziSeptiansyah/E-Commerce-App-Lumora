import { Phone } from "lucide-react-native";
import { Linking, Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { stores } from "@/data";
import { useI18n } from "@/i18n";

/** Daftar toko lengkap: foto, alamat, telepon, jam buka, dan petunjuk arah (sama dengan halaman Toko di web). */
export default function StoresScreen() {
  const { t } = useI18n();
  return (
    <Screen title={t("stores.title")}>
      {stores.map((store) => (
        <View key={store.id} className="gap-3 pb-6">
          <Photo source={store.image} className="aspect-[4/5] rounded-2xl bg-sand" />
          <Text className="font-serif text-3xl text-ink">{store.name}</Text>
          <View>
            <Text className="text-sm font-semibold text-ink">{store.venue}</Text>
            <Text className="text-sm text-muted">{store.address}</Text>
          </View>
          <TouchableOpacity className="flex-row items-center gap-2" onPress={() => void Linking.openURL(`tel:${store.phone.replaceAll(" ", "")}`)} accessibilityRole="link">
            <Phone size={16} color="#141414" />
            <Text className="text-sm text-muted">{store.phone}</Text>
          </TouchableOpacity>
          <View>
            <Text className="text-sm font-semibold text-ink">{t("stores.hours")}</Text>
            {store.hours.map((h) => (
              <Text key={h.days} className="text-sm text-muted">{t(h.days === "sunday" ? "stores.sunday" : "stores.weekdays")} · {h.open}–{h.close}</Text>
            ))}
          </View>
          <Button
            variant="outline"
            className="self-start"
            label={t("stores.directions")}
            onPress={() => void Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.venue}, ${store.address}`)}`)}
          />
        </View>
      ))}
    </Screen>
  );
}
