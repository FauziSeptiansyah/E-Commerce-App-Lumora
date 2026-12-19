import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Check, Heart, MessageCircle, Phone, ShoppingBag } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Linking, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { product, site, sizeGuide, type Product } from "@/data";
import { apiSend } from "@/data/api";
import { Price } from "@/features/catalog/price";
import { ProductGrid } from "@/features/catalog/product-card";
import { useCart } from "@/features/cart/store";
import { useWishlist } from "@/features/wishlist/store";
import { useI18n } from "@/i18n";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const item = product.find((p) => String(p.id) === id) ?? product[0];
  // The key resets size and gallery when another product is opened.
  return <Detail key={item.id} item={item} />;
}

function Detail({ item }: { item: Product }) {
  const { t, locale } = useI18n();
  const { width } = useWindowDimensions();
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(item.sizes[0]);
  const [added, setAdded] = useState(false);
  const add = useCart((state) => state.add);
  const count = useCart((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));
  const liked = useWishlist((state) => state.ids.includes(item.id));
  const toggle = useWishlist((state) => state.toggle);

  const images = [item.image, item.image2];
  const addToCart = () => {
    add(item.id, size, item.stock);
    setAdded(true);
  };
  const round = "h-11 w-11 items-center justify-center rounded-full bg-surface/90";

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => setActiveImage(Math.round(e.nativeEvent.contentOffset.x / width))}
          >
            {images.map((source, index) => (
              <Photo key={index} source={source} style={{ width, height: width * 1.25 }} />
            ))}
          </ScrollView>
          <View className="absolute left-4 right-4 top-3 flex-row justify-between">
            <TouchableOpacity className={round} onPress={() => (router.canGoBack() ? router.back() : router.replace("/home"))} accessibilityLabel="Back">
              <ArrowLeft size={20} color="#141414" />
            </TouchableOpacity>
            <TouchableOpacity className={round} onPress={() => router.push("/cart")} accessibilityLabel={t("nav.cart")}>
              <ShoppingBag size={20} color="#141414" />
              {count > 0 && (
                <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1">
                  <Text className="text-[10px] font-bold text-canvas">{count}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          <View className="absolute bottom-3 self-center flex-row gap-2">
            {images.map((_, index) => (
              <View key={index} className={`h-[3px] rounded-full ${index === activeImage ? "w-8 bg-ink" : "w-3 bg-ink/20"}`} />
            ))}
          </View>
        </View>

        <View className="gap-5 p-4">
          <View className="flex-row items-start gap-3">
            <View className="flex-1">
              <Text className="font-serif text-3xl text-ink">{item.name}</Text>
              <Price item={item} />
            </View>
            <TouchableOpacity className="h-11 w-11 items-center justify-center rounded-full border border-line" onPress={() => toggle(item.id)} accessibilityLabel={t(liked ? "wishlist.remove" : "wishlist.add")}>
              <Heart size={18} color="#141414" fill={liked ? "#141414" : "none"} />
            </TouchableOpacity>
          </View>

          <Text className="text-xs font-semibold uppercase tracking-widest text-ink">
            {t("product.color")}: <Text className="text-muted">{item.color}</Text>
          </Text>

          <View className="gap-2">
            <Text className="text-xs font-semibold uppercase tracking-widest text-ink">{t("product.size")}: {size}</Text>
            <View className="flex-row gap-2">
              {item.sizes.map((option) => (
                <TouchableOpacity
                  key={option}
                  className={`h-12 w-12 items-center justify-center rounded-xl border ${option === size ? "border-ink bg-ink" : "border-line bg-surface"}`}
                  onPress={() => {
                    setSize(option);
                    setAdded(false);
                  }}
                >
                  <Text className={`text-xs font-semibold ${option === size ? "text-canvas" : "text-ink"}`}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="gap-3">
            <View className="flex-row items-center gap-3">
              <Check size={16} color="#141414" />
              <Text className="flex-1 text-sm text-muted">{t("product.freeDelivery")}</Text>
            </View>
            {site.phone ? (
              <TouchableOpacity className="flex-row items-center gap-3" onPress={() => void Linking.openURL(`tel:${site.phone.replaceAll(" ", "")}`)} accessibilityRole="link">
                <Phone size={16} color="#141414" />
                <Text className="flex-1 text-sm text-muted">{t("product.call")}</Text>
              </TouchableOpacity>
            ) : null}
            {site.whatsapp ? (
              <TouchableOpacity className="flex-row items-center gap-3" onPress={() => void Linking.openURL(`https://wa.me/${site.whatsapp}`)} accessibilityRole="link">
                <MessageCircle size={16} color="#141414" />
                <Text className="flex-1 text-sm text-muted">{t("product.whatsapp")}</Text>
              </TouchableOpacity>
            ) : null}
            <Text className="text-sm text-muted">{t("product.alteration")}</Text>
          </View>

          <Accordion
            items={[
              { title: t("product.detail"), content: `${item.description[locale]}\n${t("product.weight", { weight: item.weight })}` },
              { title: t("product.sizeChart"), content: [t("product.sizeChartText"), ...sizeGuide.map((g) => `${g.size}: ${t("product.chest")} ${g.chest} cm · ${t("product.length")} ${g.length} cm`)].join("\n") },
              { title: t("product.delivery"), content: t("product.deliveryText") },
            ]}
          />

          <Reviews slug={item.slug} />

          <View>
            <Text className="mb-4 font-serif text-2xl text-ink">{t("product.related")}</Text>
            <ProductGrid items={product.filter((p) => p.id !== item.id && p.category === item.category).slice(0, 4)} />
          </View>
        </View>
      </ScrollView>

      <View className="border-t border-line p-3">
        {added && <Text className="mb-2 text-center text-xs text-success">{t("product.added")}</Text>}
        <View className="flex-row gap-2">
          <Button className="flex-1" label={t("product.addToCart")} disabled={item.stock < 1} onPress={addToCart} />
          <Button
            label={t("product.buyNow")}
            variant="outline"
            disabled={item.stock < 1}
            onPress={() => {
              addToCart();
              router.push("/checkout");
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

type PublicReview = { id: string; rating: number; comment: string | null; reply: string | null; authorName: string };

/** Ulasan yang sudah tayang untuk produk ini (GET /v1/products/{slug}/reviews). */
function Reviews({ slug }: { slug: string }) {
  const { t } = useI18n();
  const [reviews, setReviews] = useState<PublicReview[] | null>(null);
  useEffect(() => {
    let current = true;
    apiSend<PublicReview[]>("GET", `products/${slug}/reviews?limit=20`).then((rows) => current && setReviews(rows), () => current && setReviews([]));
    return () => { current = false; };
  }, [slug]);
  return (
    <View>
      <Text className="mb-3 font-serif text-2xl text-ink">{t("product.reviews")}</Text>
      {reviews && reviews.length === 0 && <Text className="text-sm text-muted">{t("product.noReviews")}</Text>}
      {reviews?.map((r) => (
        <View key={r.id} className="gap-1 border-t border-line py-3">
          <Text className="text-sm font-semibold text-ink">{r.authorName} · {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</Text>
          {r.comment ? <Text className="text-sm text-ink">{r.comment}</Text> : null}
          {r.reply ? <Text className="text-sm text-muted">↳ {r.reply}</Text> : null}
        </View>
      ))}
    </View>
  );
}
