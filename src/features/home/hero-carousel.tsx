import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { PanResponder, Platform, Pressable, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { heroSlides, product } from "@/data";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

const total = heroSlides.length;
// Web only: the browser keeps vertical scrolling and leaves horizontal swipes to the hero.
const webPanY = Platform.OS === "web" ? ({ touchAction: "pan-y", userSelect: "none" } as object) : null;
const wrap = (value: number) => ((value % total) + total) % total;

/** Hero models without animation: only the shown model is rendered, swipe or tap switches at once. */
export function HeroCarousel({ onTintChange }: { onTintChange: (tint: string) => void }) {
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const [active, setActive] = useState(0);

  const modelWidth = Math.round(width * 0.72);
  const modelHeight = Math.round((modelWidth * 980) / 760);
  const slide = heroSlides[active];
  const current = product.find((item) => item.id === slide.productId)!;

  const show = (index: number) => setActive(wrap(index));
  // The page background follows the shown model.
  useEffect(() => onTintChange(heroSlides[active].tint), [active, onTintChange]);

  const [pan] = useState(() =>
    PanResponder.create({
      // Only horizontal drags switch the model, so the page still scrolls vertically.
      onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderRelease: (_, g) => {
        if (Math.abs(g.dx) >= 40) setActive((now) => wrap(now + (g.dx < 0 ? 1 : -1)));
      },
    })
  );

  const openProduct = (id: number) => router.push(`/product/detail-product?id=${id}`);

  return (
    <View style={{ backgroundColor: slide.tint }} className="overflow-hidden">
      <Text
        className="absolute w-full text-center font-display text-ink opacity-5"
        style={{ top: "40%", fontSize: width * 0.26 }}
        numberOfLines={1}
      >
        LUMORA
      </Text>

      <View className="z-10 px-5 pt-6">
        <Text className="text-xs font-medium uppercase tracking-widest text-ink">{t("home.heroEyebrow")}</Text>
        <Text className="mt-3 font-display-italic text-5xl uppercase text-ink">{t("home.heroTitle")}</Text>
        <Button label={t("home.shopNow")} className="mt-4 self-start" onPress={() => router.push("/shop")} />
      </View>

      <View {...pan.panHandlers} style={[{ height: modelHeight, marginTop: -16, alignItems: "center", justifyContent: "flex-end" }, webPanY]}>
        <Pressable onPress={() => openProduct(slide.productId)}>
          <Photo source={slide.model} resizeMode="contain" style={{ width: modelWidth, height: modelHeight }} />
        </Pressable>
      </View>

      {/* Fades the cut-off legs into the background. */}
      <View style={{ marginTop: -92 }} pointerEvents="box-none">
        <LinearGradient colors={[`${slide.tint}00`, slide.tint]} style={{ height: 76 }} pointerEvents="none" />
        <View style={{ backgroundColor: slide.tint }} className="pb-3">
          <View className="mx-3 flex-row items-center gap-3 rounded-2xl bg-surface/80 p-3">
            <Photo source={current.image} className="h-14 w-12 rounded-lg" />
            <View className="flex-1">
              <Text className="text-sm font-medium text-ink" numberOfLines={1}>{current.name}</Text>
              <Text className="text-sm font-semibold text-ink">{formatRupiah(finalPrice(current))}</Text>
            </View>
            <TouchableOpacity className="rounded-full border border-line px-4 py-3" onPress={() => openProduct(current.id)}>
              <Text className="text-[10px] font-semibold uppercase tracking-widest text-ink">{t("home.viewProduct")}</Text>
            </TouchableOpacity>
          </View>

          <View className="mt-2 flex-row justify-center">
            {heroSlides.map((item, index) => (
              <TouchableOpacity key={item.productId} className="px-0.5 py-3" onPress={() => show(index)}>
                <View className={`h-[3px] rounded-full ${index === active ? "w-8 bg-ink" : "w-3 bg-ink/20"}`} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
