import { Photo } from "@/components/ui/photo";
import React from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Truck, HelpCircle, CheckCircle } from "lucide-react-native";
import { product } from "@/data";
import Header from "@/components/layout/back-header";
import { formatRupiah } from "@/lib/format";
import { useI18n } from "@/i18n";

export default function CheckoutScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("checkout.title")} />

        {/* Shipping Detail */}
        <TouchableOpacity className="border border-line mx-4 p-4 flex-row justify-between items-center">
          <View>
            <Text className="font-semibold">{t("checkout.shippingDetail")}</Text>
            <Text className="text-muted text-sm">{t("checkout.shippingDetailText")}</Text>
          </View>
          <Text className="text-xl">⌄</Text>
        </TouchableOpacity>

        {/* Product Section */}
        <View className="mt-6 px-4">
          <Text className="font-semibold text-lg mb-3">{t("checkout.products")}</Text>

          {product.map((item, index) => (
            <View
              key={index}
              className="flex-row items-center justify-between mb-4"
            >
              <View className="flex-row gap-3">
                <Photo
                  source={item.image}
                  className="w-16 h-20"
                />
                <View>
                  <Text className="font-semibold">{item.name}</Text>
                  <Text className="text-xs text-muted">
                    {item.color} / {item.size}
                  </Text>
                  <Text className="text-xs text-muted">{t("checkout.quantity", { count: 1 })}</Text>
                  <Text className="text-xs text-muted">
                    {t("checkout.weight", { weight: item.weight })}
                  </Text>
                </View>
              </View>
              <Text className="font-semibold">{formatRupiah(item.price)}</Text>
            </View>
          ))}
        </View>

        {/* Note for Seller */}
        <View className="mt-6 px-4">
          <Text className="font-semibold mb-2">{t("checkout.note")}</Text>
          <TextInput
            placeholder={t("checkout.notePlaceholder")}
            className="border border-line px-3 py-2"
          />
        </View>

        {/* Price Summary */}
        <View className="mt-6 px-4 gap-1">
          <View className="flex-row justify-between">
            <Text>{t("checkout.subtotal")}</Text>
            <Text>
              {formatRupiah(product.reduce((total, item) => total + item.price, 0))}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text>{t("checkout.shipping")}</Text>
            <Text>{formatRupiah(0)}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text>{t("checkout.discount")}</Text>
            <Text>{formatRupiah(0)}</Text>
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="font-semibold">{t("checkout.total")}</Text>
            <Text className="font-semibold">
              {formatRupiah(product.reduce((total, item) => total + item.price, 0))}
            </Text>
          </View>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity className="bg-ink mx-4 py-3 mt-6">
          <Text className="text-white text-center font-semibold">{t("checkout.placeOrder")}</Text>
        </TouchableOpacity>

        {/* Help and Services */}
        <View className="mt-8 px-4">
          <Text className="font-semibold text-lg mb-4">{t("checkout.helpTitle")}</Text>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-line">
            <View className="flex-row items-center gap-2">
              <Truck size={18} color="black" />
              <Text className="text-sm">{t("checkout.freeReturns")}</Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-line">
            <View className="flex-row items-center gap-2">
              <HelpCircle size={18} color="black" />
              <Text className="text-sm">{t("checkout.assist")}</Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-b border-line">
            <View className="flex-row items-center gap-2">
              <CheckCircle size={18} color="black" />
              <Text className="text-sm">{t("checkout.secure")}</Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
