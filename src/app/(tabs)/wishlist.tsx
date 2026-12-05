import { Photo } from "@/components/ui/photo";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "@/data";
import Header from "@/components/layout/header";
import { useI18n } from "@/i18n";
import { Price } from "@/features/catalog/price";

export default function WishlistScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("wishlist.title")} />

        {/* List Wishlist */}
        <View className="px-4 py-4 mb-16">
          {product.map((item) => (
            <View key={item.id}>
              <View className="flex-row border border-line p-3 mb-4">
                {/* Product Image */}
                <Photo
                  source={item.image}
                  className="w-28 h-36"
                  resizeMode="cover"
                />

                {/* Product Info */}
                <View className="flex-1 ml-3 justify-between">
                  <View>
                    <Text className="text-base font-semibold">{item.name}</Text>

                    <Price item={item} />

                    {/* Status stok */}
                    <Text
                      className={`text-sm mt-1 ${
                        item.stock > 0 ? "text-success" : "text-muted"
                      }`}
                    >
                      {item.stock > 0 ? t("wishlist.available") : t("wishlist.outOfStock")}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row gap-2 mt-2">
                    <TouchableOpacity className="border border-line px-4 py-1">
                      <Text className="text-ink">{t("wishlist.removeShort")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-ink px-4 py-1">
                      <Text className="text-white">{t("product.buyNow")}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
