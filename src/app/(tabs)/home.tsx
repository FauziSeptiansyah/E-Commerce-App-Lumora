import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/layout/home-header";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { banner, campaign, gender, product } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { useI18n } from "@/i18n";

function SectionTitle({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View className="mb-5 flex-row items-end justify-between">
      <Text className="font-serif text-3xl text-ink">{title}</Text>
      {action && (
        <TouchableOpacity onPress={onPress}>
          <Text className="text-xs text-ink underline">{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function HomeScreen() {
  const { t } = useI18n();
  const toProducts = () => router.push("/product/list-product");

  return (
    <SafeAreaView className="flex-1 bg-canvas" edges={["top"]}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="gap-14 pb-12">
        <Photo source={banner[0].image} className="w-full aspect-[3/4]">
          <View className="absolute inset-0 justify-end bg-black/25 px-5 pb-8">
            <Text className="mb-5 font-serif text-4xl text-white">{t("home.heroTitle")}</Text>
            <Button label={t("home.shopNow")} variant="light" className="self-start" onPress={toProducts} />
          </View>
        </Photo>

        <View className="px-4">
          <SectionTitle title={t("home.bestSeller")} action={t("home.viewAll")} onPress={toProducts} />
          <ProductGrid items={product.slice(0, 4)} />
        </View>

        <View className="px-4">
          <Text className="mb-6 text-center font-serif text-2xl text-ink">{t("home.manifesto")}</Text>
          <Photo source={campaign[0].image} className="mb-3 w-full aspect-[4/3] bg-sand" />
          <View className="flex-row justify-between">
            <Photo source={campaign[1].image} className="w-[48.5%] aspect-[3/4] bg-sand" />
            <Photo source={campaign[2].image} className="w-[48.5%] aspect-[3/4] bg-sand" />
          </View>
        </View>

        <View className="px-4">
          <Text className="mb-6 text-center font-serif text-2xl text-ink">{t("home.worldwide")}</Text>
          <Photo source={banner[1].image} className="w-full aspect-[4/3]" />
          <View className="items-center bg-sand p-6">
            <Text className="text-xs uppercase tracking-widest text-muted">{t("home.offer")}</Text>
            <Text className="my-3 font-serif text-3xl text-ink">{t("home.earlyAccess")}</Text>
            <Text className="mb-5 text-center text-sm text-muted">{t("home.offerText")}</Text>
            <Button label={t("home.join")} onPress={() => router.push("/auth/sign-up")} />
          </View>
        </View>

        <View className="flex-row justify-between px-4">
          {[
            { image: gender[0].image, label: t("home.menswear") },
            { image: gender[1].image, label: t("home.womenswear") },
          ].map((item) => (
            <TouchableOpacity key={item.label} className="w-[48.5%]" activeOpacity={0.85} onPress={toProducts}>
              <Photo source={item.image} className="w-full aspect-[3/4] bg-sand" />
              <Text className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-ink">{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="px-4">
          <SectionTitle title={t("home.newArrivals")} />
          <ProductGrid items={product.slice(4, 8)} />
        </View>

        <View className="px-4">
          <Photo source={banner[2].image} className="w-full aspect-[4/3]">
            <View className="absolute inset-0 items-center justify-center bg-black/25 px-6">
              <Text className="font-serif text-3xl text-white">{t("home.collectionsTitle")}</Text>
              <Text className="mb-5 mt-2 text-center text-sm text-white">{t("home.collectionsText")}</Text>
              <Button label={t("home.explore")} variant="light" onPress={() => router.push("/product/collection")} />
            </View>
          </Photo>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
