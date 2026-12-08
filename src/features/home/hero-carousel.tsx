import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { Animated, Dimensions, PanResponder, Platform, Pressable, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { heroSlides, product } from "@/data";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

const total = heroSlides.length;
// Web only: the browser keeps vertical scrolling and leaves horizontal swipes to the turntable.
const webPanY = Platform.OS === "web" ? ({ touchAction: "pan-y", userSelect: "none" } as object) : null;
const wrap = (value: number) => ((value % total) + total) % total;
// The table position stays within [0, total); the extra steps cover a drag past either end.
const steps = Array.from({ length: total * 3 }, (_, i) => i - total);

/** Where a model stands when the table is at `position` (0 = front, negative = left). */
function place(index: number, position: number, radius: number) {
  let offset = wrap(index - position);
  if (offset > total / 2) offset -= total;
  const angle = (offset * Math.PI * 2) / total;
  const depth = Math.cos(angle);
  const near = (depth + 1) / 2;
  return {
    x: Math.sin(angle) * radius,
    y: -(1 - near) * 28,
    scale: 0.4 + 0.6 * near ** 1.5,
    opacity: Math.min(1, Math.max(0, (depth + 0.4) / 1.4)),
  };
}

/** Holds the table's position between renders and turns it from swipes or taps. */
function createTurntable(position: Animated.Value, onTurn: (index: number) => void) {
  let current = 0;
  let start = 0;

  const turnTo = (target: number) => {
    current = target;
    onTurn(wrap(target));
    Animated.timing(position, { toValue: target, duration: 450, useNativeDriver: false }).start(({ finished }) => {
      if (!finished) return;
      current = wrap(target);
      position.setValue(current);
    });
  };

  // About half a screen of travel turns the table by one model.
  const travel = () => Dimensions.get("window").width * 0.5;

  const pan = PanResponder.create({
    // Only horizontal drags turn the table, so the page still scrolls vertically.
    onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: () => {
      position.stopAnimation();
      start = wrap(current);
      position.setValue(start);
    },
    onPanResponderMove: (_, g) => position.setValue(start - g.dx / travel()),
    onPanResponderRelease: (_, g) => {
      // A quick flick carries on to the next model.
      const fling = Math.max(-1, Math.min(1, -g.vx));
      turnTo(Math.round(start - g.dx / travel() + fling * 0.5));
    },
    onPanResponderTerminate: () => turnTo(Math.round(start)),
  });

  return {
    panHandlers: pan.panHandlers,
    /** Turns the shortest way to the given model. */
    show(index: number) {
      let by = wrap(index - current);
      if (by > total / 2) by -= total;
      turnTo(Math.round(current) + by);
    },
  };
}

/** Models on a turntable, as on the website: swipe to turn it, it has no end. */
export function HeroCarousel({ onTintChange }: { onTintChange: (tint: string) => void }) {
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const [active, setActive] = useState(0);
  const [position] = useState(() => new Animated.Value(0));

  const radius = width * 0.42;
  const modelWidth = Math.round(width * 0.72);
  const modelHeight = Math.round((modelWidth * 980) / 760);
  const slide = heroSlides[active];
  const current = product.find((item) => item.id === slide.productId)!;

  const [turntable] = useState(() =>
    createTurntable(position, (index) => {
      setActive(index);
      onTintChange(heroSlides[index].tint);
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

      <View {...turntable.panHandlers} style={[{ height: modelHeight, marginTop: -16 }, webPanY]}>
        {heroSlides.map((item, index) => {
          const points = steps.map((step) => place(index, step, radius));
          const animate = (key: keyof (typeof points)[number]) =>
            position.interpolate({ inputRange: steps, outputRange: points.map((point) => point[key]) });
          const distance = Math.min(wrap(index - active), wrap(active - index));

          return (
            <Animated.View
              key={item.productId}
              style={{
                position: "absolute",
                bottom: 0,
                left: (width - modelWidth) / 2,
                width: modelWidth,
                height: modelHeight,
                zIndex: total - distance,
                opacity: animate("opacity"),
                transform: [{ translateX: animate("x") }, { translateY: animate("y") }, { scale: animate("scale") }],
              }}
            >
              <Pressable onPress={() => (index === active ? openProduct(item.productId) : turntable.show(index))}>
                <Photo source={item.model} resizeMode="contain" style={{ height: modelHeight }} />
              </Pressable>
            </Animated.View>
          );
        })}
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
              <TouchableOpacity key={item.productId} className="px-0.5 py-3" onPress={() => turntable.show(index)}>
                <View className={`h-[3px] rounded-full ${index === active ? "w-8 bg-ink" : "w-3 bg-ink/20"}`} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
