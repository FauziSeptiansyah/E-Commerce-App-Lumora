import { Photo } from "@/components/ui/photo";
import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import { product } from "@/data";
import { useI18n } from "@/i18n";

export default function DetailOrderScreen() {
  const { t } = useI18n();
  const item = product[0]; // contoh ambil product pertama

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]} // header tetap di atas
      >
        {/* Header */}
        <View className="flex-row items-center px-4 py-3 bg-surface border-b border-line">
          <TouchableOpacity>
            <ArrowLeft size={22} color="black" />
          </TouchableOpacity>
          <Text className="ml-3 text-base font-semibold uppercase">{t("order.detailTitle")}</Text>
        </View>

        <View className="p-4 space-y-4">
          {/* Box 1: Invoice Info */}
          <View className="border border-line p-3">
            <Text className="font-semibold mb-2">{t("order.status.awaitingPayment")}</Text>
            <View className="flex-row justify-between">
              <Text>{t("order.invoice")}</Text>
              <Text>INV-LMA/20250702/249275</Text>
            </View>
            <View className="flex-row justify-between mt-1">
              <Text>{t("order.date")}</Text>
              <Text>2025-07-02 09:49:00</Text>
            </View>
          </View>

          {/* Box 2: Product Info */}
          <View className="border border-line p-3 flex-row items-center space-x-3">
            <Photo
              source={item.image}
              className="w-16 h-20"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="font-semibold">{item.name}</Text>
              <Text className="text-muted text-sm">
                {item.color} / {item.size}
              </Text>
              <Text className="mt-1">
                1 x Rp.{item.price.toLocaleString("id-ID")} IDR
              </Text>
            </View>
          </View>

          {/* Box 3: Delivery Info */}
          <View className="border border-line p-3 space-y-1">
            <Text>{t("order.courier")} : siCepat - REG</Text>
            <Text>{t("order.tracking")} : INV-LMA/20250702/249275</Text>
            <Text>
              {t("order.address")} : Jl. Edi Santoso, Rawageni, Depok, Jawabarat, 16467,
              Indonesia
            </Text>
            <Text>{t("order.phone")} : 082112539215</Text>
          </View>

          {/* Box 4: Payment Info */}
          <View className="border border-line p-3 space-y-1">
            <View className="flex-row justify-between">
              <Text>{t("order.items")}</Text>
              <Text>Rp.{item.price.toLocaleString("id-ID")} IDR</Text>
            </View>
            <View className="flex-row justify-between">
              <Text>{t("order.shipping")}</Text>
              <Text>Rp.0 IDR</Text>
            </View>
            <View className="flex-row justify-between">
              <Text>{t("order.discount")}</Text>
              <Text>-</Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="font-semibold">{t("order.grand")}</Text>
              <Text className="font-semibold">
                Rp.{item.price.toLocaleString("id-ID")} IDR
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
