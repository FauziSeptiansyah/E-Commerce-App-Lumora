import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bell,
  Truck,
  Gift,
  ShoppingCart,
  Megaphone,
  Sparkles,
} from "lucide-react-native";
import Header from "@/components/layout/back-header";
import { useI18n } from "@/i18n";

const notifications = [
  {
    id: "1",
    key: "flashSale" as const,
    icon: Bell,
    days: 3,
  },
  {
    id: "2",
    key: "shipped" as const,
    icon: Truck,
    days: 3,
  },
  {
    id: "3",
    key: "voucher" as const,
    icon: Gift,
    days: 3,
  },
  {
    id: "4",
    key: "cart" as const,
    icon: ShoppingCart,
    days: 3,
  },
  {
    id: "5",
    key: "event" as const,
    icon: Megaphone,
    days: 3,
  },
  {
    id: "6",
    key: "collection" as const,
    icon: Sparkles,
    days: 3,
  },
];

export default function NotificationScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("notification.title")} />

        {/* List Notif */}
        {notifications.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <View key={item.id}>
              <View className="flex-row items-start gap-3 px-4 py-4">
                {/* Icon with soft background */}
                <View className="w-12 h-12 rounded-full border border-line items-center justify-center">
                  <IconComponent size={22} color="black" />
                </View>

                {/* Content */}
                <View className="flex-1">
                  <View className="flex-row justify-between items-start mb-1">
                    <Text className="text-md font-semibold text-ink flex-1 pr-2">
                      {t(`notification.${item.key}.title`)}
                    </Text>
                    <Text className="text-[11px] text-muted">{t("notification.ago", { days: item.days })}</Text>
                  </View>
                  <Text className="text-muted text-sm leading-5">
                    {t(`notification.${item.key}.message`)}
                  </Text>
                </View>
              </View>

              {/* Divider */}
              {index !== notifications.length - 1 && (
                <View className="h-[1px] bg-line mx-4" />
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
