import { Photo } from "@/components/ui/photo";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "@/data";
import { router } from "expo-router";
import Header from "@/components/layout/header";
import { useI18n } from "@/i18n";
import { formatDate, formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export default function MyOrdersScreen() {
  const { t, locale } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("order.title")} />

        {/* Filter Tabs */}
        <View className="flex-row border-b border-line">
          {(["awaitingPayment", "packed", "shipping", "completed"] as const).map(
            (tab, index) => (
              <TouchableOpacity
                key={index}
                className={`flex-1 py-3 ${
                  index === 0 ? "border-b-2 border-ink" : ""
                }`}
              >
                <Text className="text-center text-sm font-medium">{t(`order.status.${tab}`)}</Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Order List */}
        <View className="p-4">
          {product.slice(0, 4).map((item) => (
            <View
              key={item.id}
              className="border border-line mb-4 bg-surface"
            >
              {/* Order Header */}
              <View className="p-3 border-b border-line">
                <Text className="text-xs text-muted">
                  {formatDate("2025-07-02", locale)} | {t("order.status.awaitingPayment")}
                </Text>
                <Text className="text-sm font-medium mt-1">
                  INV-LMA/20250702/249275
                </Text>
              </View>

              {/* Order Body */}
              <View className="flex-row p-3">
                {/* Product Image */}
                <Photo
                  source={item.image}
                  className="w-24 h-28"
                  resizeMode="cover"
                />

                {/* Product Info */}
                <View className="flex-1 ml-3 justify-between">
                  <View>
                    <Text className="text-base font-semibold">{item.name}</Text>

                    {/* Harga */}
                    <Text className="text-sm mt-2 font-semibold text-ink">
                      {t("order.total")}: {formatRupiah(finalPrice(item))}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row gap-2 mt-3">
                    <TouchableOpacity className="border border-line px-4 py-1">
                      <Text className="text-ink"  onPress={() => router.push("/order/detail-order")}>{t("order.detail")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-ink px-4 py-1">
                      <Text className="text-white">{t("order.pay")}</Text>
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
