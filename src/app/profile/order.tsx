import { Photo } from "@/components/ui/photo";
import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell } from "lucide-react-native";
import { product } from "@/data";
import { router } from "expo-router";
import { useI18n } from "@/i18n";
import { formatDate } from "@/lib/format";

type OrderStatus = "awaitingPayment" | "packed" | "shipping" | "completed";

export default function OrderScreen() {
  const { t, locale } = useI18n();
  const [activeTab, setActiveTab] = useState<OrderStatus>("awaitingPayment");

  // data tab
  const tabs = ["awaitingPayment", "packed", "shipping", "completed"] as const;

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-line">
        <TouchableOpacity>
          <Text className="text-lg">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold uppercase">{t("order.title")}</Text>
        <TouchableOpacity>
          <Bell size={22} color="black" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View className="flex-row px-4 border-b border-line">
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className="mr-6 py-3"
          >
            <Text
              className={`${
                activeTab === tab
                  ? "border-b-2 border-ink pb-1 font-medium text-ink"
                  : "text-muted"
              }`}
            >
              {t(`order.status.${tab}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        {activeTab === "awaitingPayment" && (
          <View className="border border-line p-3 flex-row">
            {/* Product image */}
            <Photo
              source={product[0].image}
              className="w-20 h-24 mr-3"
              resizeMode="cover"
            />

            {/* Order Info */}
            <View className="flex-1">
              <Text className="text-xs text-muted mb-1">
                {formatDate("2025-07-02", locale)} | {t("order.status.awaitingPayment")}
              </Text>
              <Text className="text-sm font-semibold mb-1">
                INV-LMA/20250702/249275
              </Text>
              <Text className="text-sm mb-3">{t("order.total")} : Rp.127.000 IDR</Text>

              {/* Buttons */}
              <View className="flex-row gap-2">
                {/* Button Detail */}
                <TouchableOpacity
                  className="border border-line px-4 py-1"
                  onPress={() => router.push("./detail-order")}
                >
                  <Text className="text-ink text-sm">{t("order.detail")}</Text>
                </TouchableOpacity>

                {/* Button Pay */}
                <TouchableOpacity
                  className="bg-ink px-6 py-1"
                  onPress={() => router.push("../checkout")}
                >
                  <Text className="text-white text-sm">{t("order.pay")}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab !== "awaitingPayment" && (
          <Text className="text-center text-muted mt-10">{t("order.emptyTab")}</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
