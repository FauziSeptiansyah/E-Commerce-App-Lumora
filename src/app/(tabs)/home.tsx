import { router } from "expo-router";
import { ArrowRight } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/layout/home-header";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { banners, campaigns, collections, heroSlides, product, stores } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { HeroCarousel } from "@/features/home/hero-carousel";
import { Ticker } from "@/features/home/ticker";
import { useI18n } from "@/i18n";

const categories = ["all", "men", "women"] as const;

export default function HomeScreen() {
  const { t } = useI18n();
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const shown = category === "all" ? product : product.filter((item) => item.category === category);
  const [tint, setTint] = useState(heroSlides[0].tint);
  const [scrolled, setScrolled] = useState(false);
  const toShop = () => router.push("/shop");

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: scrolled ? "#f4f2ee" : tint }} edges={["top"]}>
      <Header divider={scrolled} />
      <ScrollView
        className="bg-canvas"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(event) => setScrolled(event.nativeEvent.contentOffset.y > 24)}
      >
        <HeroCarousel onTintChange={setTint} />
        <Ticker items={(["0", "1", "2", "3", "4"] as const).map((key) => t(`home.ticker.${key}`))} />

        <View className="px-4 py-14">
          <View className="mb-5 flex-row items-end justify-between">
            <Text className="font-serif text-4xl text-ink">{t("home.shopTitle")}</Text>
            <TouchableOpacity onPress={toShop}>
              <Text className="text-xs text-ink underline">{t("home.viewAll")}</Text>
            </TouchableOpacity>
          </View>
          <View className="mb-6 flex-row gap-2">
            {categories.map((key) => (
              <Button
                key={key}
                label={key === "all" ? t("home.all") : t(`nav.${key}`)}
                variant={category === key ? "primary" : "subtle"}
                onPress={() => setCategory(key)}
              />
            ))}
          </View>
          <ProductGrid items={shown} />
          <Text className="mt-6 text-xs text-muted">{t("home.sample")}</Text>
        </View>

        <Text className="px-6 pb-14 text-center font-serif text-3xl text-ink">{t("home.manifesto")}</Text>

        <Photo source={banners.journal} className="mx-3 aspect-[3/4] rounded-3xl">
          <View className="absolute inset-0 justify-end bg-black/30 p-6">
            <Text className="text-xs font-medium uppercase tracking-widest text-white">{t("home.journalLabel")}</Text>
            <Text className="mt-2 font-display text-4xl uppercase text-white">{t("home.journalTitle")}</Text>
            <Text className="mb-5 mt-3 text-sm text-white">{t("home.journalText")}</Text>
            <Button label={t("home.journalCta")} variant="light" className="self-start" onPress={() => router.push("/product/collection")} />
          </View>
        </Photo>

        <View className="gap-3 p-3">
          {(
            [
              { key: "menswear", image: banners.menswear },
              { key: "womenswear", image: banners.womenswear },
            ] as const
          ).map((pane) => (
            <TouchableOpacity key={pane.key} activeOpacity={0.9} onPress={toShop}>
              <Photo source={pane.image} className="aspect-[4/5] rounded-3xl">
                <View className="absolute inset-0 flex-row items-end justify-between bg-black/20 p-6">
                  <Text className="font-display text-4xl uppercase text-white">{t(`home.${pane.key}`)}</Text>
                  <View className="h-12 w-12 items-center justify-center rounded-full bg-surface">
                    <ArrowRight size={20} color="#141414" />
                  </View>
                </View>
              </Photo>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mt-10 bg-ink py-12">
          <View className="mb-5 flex-row items-end justify-between px-4">
            <Text className="font-serif text-4xl text-canvas">{t("home.collections")}</Text>
            <TouchableOpacity onPress={() => router.push("/product/collection")}>
              <Text className="text-xs text-canvas underline">{t("home.viewAll")}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-4">
            {collections.map((item) => (
              <TouchableOpacity key={item.id} className="w-64" onPress={() => router.push("/product/collection")}>
                <Photo source={item.image} className="aspect-[4/5] rounded-2xl bg-sand" />
                <Text className="mt-3 text-sm text-canvas">{item.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View className="px-4 pb-10 pt-14">
          <Text className="font-display text-6xl uppercase text-ink">{t("home.lookbook")}</Text>
          <Text className="mt-3 text-sm text-muted">{t("home.lookbookText")}</Text>
          <View className="mt-8 flex-row gap-3">
            {[0, 1].map((column) => (
              <View key={column} className={`flex-1 gap-5 ${column ? "mt-12" : ""}`}>
                {campaigns
                  .filter((_, index) => index % 2 === column)
                  .map((story) => (
                    <View key={story.id}>
                      <Photo source={story.image} className="aspect-[929/1300] rounded-2xl bg-sand" />
                      <Text className="mt-3 text-sm text-ink">{String(story.id).padStart(2, "0")} — {story.title}</Text>
                    </View>
                  ))}
              </View>
            ))}
          </View>
        </View>

        <Photo source={banners.quote} className="aspect-[3/4]">
          <View className="absolute inset-0 justify-end bg-black/40 px-5 pb-10">
            <Text className="text-xs font-medium uppercase tracking-widest text-white">{t("home.madeIn")}</Text>
            <Text className="mt-4 font-display text-4xl uppercase text-white">{t("home.quote")}</Text>
          </View>
        </Photo>

        <View className="px-4 py-14">
          <Text className="mb-5 font-serif text-4xl text-ink">{t("home.storesTitle")}</Text>
          {stores.map((store) => (
            <View key={store.id} className="flex-row items-center gap-4 border-t border-line py-4">
              <Photo source={store.image} className="h-24 w-20 rounded-xl" />
              <View className="flex-1">
                <Text className="font-serif text-3xl text-ink">{store.name}</Text>
                <Text className="text-sm text-muted">{store.address}</Text>
              </View>
            </View>
          ))}
        </View>

        <Photo source={banners.join} className="aspect-[3/4]">
          <View className="absolute inset-0 justify-end p-4">
            <View className="rounded-3xl bg-canvas/90 p-7">
              <Text className="text-xs font-medium uppercase tracking-widest text-ink">{t("home.offer")}</Text>
              <Text className="my-3 font-serif text-4xl text-ink">{t("home.earlyAccess")}</Text>
              <Text className="mb-6 text-sm text-muted">{t("home.offerText")}</Text>
              <Button label={t("home.join")} className="self-start" onPress={() => router.push("/auth/sign-up")} />
            </View>
          </View>
        </Photo>
      </ScrollView>
    </SafeAreaView>
  );
}
