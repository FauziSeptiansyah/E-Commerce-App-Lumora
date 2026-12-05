import { Photo } from "@/components/ui/photo";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "@/data";
import Header from "@/components/layout/back-header";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export default function DetailOrderScreen() {
  const { t } = useI18n();
  const order = {
    invoice: "INV-LMA/20250702/249275",
    purchaseDate: "2025-07-02 09:49:00",
    courier: "sicepat - REG",
    trackingNumber: "INV-LMA/20250702/249275",
    address: "Jl.Edi Santoso, Rawageni, Depok, Jawabarat, 16467, Indonesia",
    phoneNumber: "082112539215",
    totalItem: 127000,
    shippingCost: 0,
    voucher: 0,
  };

  const productItem = product.find((p) => p.id === 1);
  const itemPrice =
    productItem?.price &&
    finalPrice(productItem);

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("order.detailTitle")} />

        <View className="py-4">
          {/* Status & Invoice */}
          <View className="border border-line mx-4 p-4 mb-4 bg-surface shadow-sm">
            <Text className="text-md font-semibold mb-3">{t("order.status.awaitingPayment")}</Text>

            {/* Row Info */}
            <View className="flex-row mb-1">
              <Text className="w-32 font-semibold text-ink text-sm">{t("order.invoice")}</Text>
              <Text className="flex-1 text-ink text-sm">{order.invoice}</Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-ink text-sm">{t("order.date")}</Text>
              <Text className="flex-1 text-ink text-sm">{order.purchaseDate}</Text>
            </View>
          </View>

          {/* Product Card */}
          {productItem && (
            <View className="border border-line mx-4 p-4 mb-4 bg-surface shadow-sm flex-row">
              <Photo
                source={productItem.image}
                className="w-20 h-24"
                resizeMode="cover"
              />
              <View className="flex-1 ml-4 justify-center">
                <Text className="font-medium text-ink">
                  {productItem.name}
                </Text>
                <Text className="text-sm text-muted">
                  {productItem.color} / {productItem.size}
                </Text>
                <Text className="text-sm text-muted">
                  1 x {formatRupiah(itemPrice ?? 0)} IDR
                </Text>
              </View>
            </View>
          )}

          {/* Courier Info */}
          <View className="border border-line mx-4 p-4 mb-4 bg-surface shadow-sm space-y-1">
            {[
              { label: t("order.courier"), value: order.courier },
              { label: t("order.tracking"), value: order.trackingNumber },
              { label: t("order.address"), value: order.address },
              { label: t("order.phone"), value: order.phoneNumber },
            ].map((item, idx) => (
              <View key={idx} className="flex-row">
                <Text className="w-32 font-semibold text-ink text-sm">
                  {item.label}
                </Text>
                <Text className="flex-1 text-ink text-sm">{item.value}</Text>
              </View>
            ))}
          </View>

          {/* Payment Info */}
          <View className="border border-line mx-4 p-4 mb-4 bg-surface shadow-sm space-y-1">
            <View className="flex-row">
              <Text className="w-32 font-semibold text-ink text-sm">{t("order.items")}</Text>
              <Text className="flex-1 text-ink text-sm">
                Rp.{order.totalItem.toLocaleString("id-ID")} IDR
              </Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-ink text-sm">{t("order.shipping")}</Text>
              <Text className="flex-1 text-ink text-sm">
                Rp.{order.shippingCost.toLocaleString("id-ID")} IDR
              </Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-ink text-sm">{t("order.discount")}</Text>
              <Text className="flex-1 text-ink">-</Text>
            </View>

            <View className="flex-row mt-2">
              <Text className="w-32 font-bold text-ink">{t("order.grand")}</Text>
              <Text className="flex-1 font-bold text-ink">
                Rp.{order.totalItem.toLocaleString("id-ID")} IDR
              </Text>
            </View>
          </View>

          {/* Pay Button */}
          <TouchableOpacity className="bg-ink mx-4 mb-8 py-3 shadow">
            <Text className="text-white text-center font-semibold text-base">{t("order.pay")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
