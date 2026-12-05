// screens/ProductDetail.tsx
import { Photo } from "@/components/ui/photo";
import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, FlatList, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Heart, ArrowLeft } from "lucide-react-native";
import { Accordion } from "@/components/ui/accordion";
import { product } from "@/data";
import { useRouter } from "expo-router";
import { useI18n } from "@/i18n";
import { Price } from "@/features/catalog/price";
import { ProductCard } from "@/features/catalog/product-card";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export default function ProductDetail() {
  const { t } = useI18n();
  const item = product[0]; // contoh ambil produk pertama
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const productList = product.slice(0, 4);

  // Ambil ukuran layar
  const { width } = Dimensions.get("window");

  // Gabung image utama + image2 jadi array
  const images = [item.image, item.image2].filter(Boolean);

  // State untuk menyimpan ukuran yang dipilih
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Gambar Produk */}
        <View className="relative">
          <FlatList
            data={images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveIndex(index);
            }}
            renderItem={({ item }) => (
              <Photo
                source={item}
                className="w-full h-[500px]"
                resizeMode="cover"
                style={{ width }}
              />
            )}
          />

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute mt-12 left-4 bg-black/50 p-2 rounded-full"
          >
            <ArrowLeft size={22} color="white" />
          </TouchableOpacity>

          {/* Dot Indicator */}
          <View className="absolute bottom-4 self-center flex-row space-x-2">
            {images.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === activeIndex ? "bg-surface" : "bg-gray-400"
                }`}
              />
            ))}
          </View>
        </View>

        {/* Info Produk */}
        <View className="px-4 py-4">
          {/* Label Diskon */}
          <View className="bg-danger px-2 py-1 mb-2 self-start">
            <Text className="text-white text-xs font-bold">{t("catalog.discountOff", { percent: 49 })}</Text>
          </View>

          {/* Nama & Harga */}
          <Text className="text-xl font-bold">{item.name}</Text>
          <View className="flex-row items-center">
            {item.discount > 0 ? (
              <>
                {/* Harga lama dicoret */}
                <Text className="text-lg text-muted line-through mr-2">
                  {formatRupiah(item.price)}
                </Text>

                {/* Harga baru tegas */}
                <Text className="text-lg text-ink font-bold">{formatRupiah(finalPrice(item))}</Text>
              </>
            ) : (
              /* Kalau gak ada diskon, langsung tampil harga normal */
              <Text className="text-lg text-ink font-bold">{formatRupiah(item.price)}</Text>
            )}
          </View>

          <Text className="text-sm text-muted mt-1">{t("cart.shippingNote")}</Text>

          {/* Color */}
          <Text className="mt-4 mb-2 font-semibold uppercase">{t("product.color")} {item.color}</Text>
          <View className="p-2 w-16 border border-line">
            <Photo
              source={item.image2}
              className="w-12 h-12 justify-center items-center"
            />
          </View>

          {/* Size */}
          <Text className="mt-4 mb-2 font-semibold uppercase">{t("product.size")}</Text>
          <View className="flex-row">
            {["XS", "S", "M", "L"].map((size) => {
              const isActive = selectedSize === size;

              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-12 h-12 border mr-2 items-center justify-center 
              ${isActive ? "border-ink bg-line" : "border-line"}`}
                >
                  <Text
                    className={`text-sm ${isActive ? "font-bold text-ink" : "text-ink"}`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tombol */}
          <View className="flex-row mt-4">
            <TouchableOpacity className="flex-1 bg-ink py-3 mr-2">
              <Text className="text-white text-center font-bold uppercase">{t("product.addToCart")}</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 border border-ink py-3">
              <Text className="text-ink text-center font-bold uppercase">{t("product.buyNow")}</Text>
            </TouchableOpacity>
          </View>

          {/* Wishlist */}
          <TouchableOpacity className="flex-row items-center mt-4">
            <Heart size={18} color="black" />
            <Text className="font-medium ml-2 uppercase">{t("product.addToWishlist")}</Text>
          </TouchableOpacity>

          {/* SKU */}
          <Text className="text-xs text-muted mt-2">#SP25BFAB019140L</Text>

          {/* Info Pengiriman */}
          <View className="mt-4">
            <Text className="text-sm">
              • {t("product.freeDelivery")}
            </Text>
            <Text className="text-sm">• {t("product.call")}</Text>
            <Text className="text-sm">• WhatsApp +971 52 679 9878</Text>
          </View>

          {/* Style it with */}
          <Text className="mt-8 mb-4 font-serif text-2xl text-ink">{t("product.styleWith")}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {product.slice(0, 2).map((p) => (
              <View key={p.id} className="mr-4 w-40">
                <Photo
                  source={p.image}
                  className="w-full h-52"
                  resizeMode="cover"
                />
                <Text className="mt-2">{p.name}</Text>
                <Price item={p} />
              </View>
            ))}
          </ScrollView>

          {/* Accordion */}
          <View className="mt-4">
            <Accordion
              items={[
                { title: t("product.detail"), content: `${item.detail}
${t("product.weight", { weight: item.weight })}` },
                { title: t("product.sizeChart"), content: t("product.sizeChartText") },
                { title: t("product.delivery"), content: t("product.deliveryText") },
              ]}
            />
          </View>
        </View>
        
        {/* You Might Also Like */}
        <View className="px-4 mb-24">
          <Text className="mb-4 font-serif text-2xl text-ink">{t("product.related")}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {productList.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
