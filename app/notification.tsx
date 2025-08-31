// src/screens/NotificationScreen.tsx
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
import Header from "@/components/ui/HeaderOnlyBack";

const notifications = [
  {
    id: "1",
    title: "Promo: Flash Sale up to 45%",
    message: "Flash Sale is live! Up to 45% off today only.",
    icon: Bell,
    time: "3d ago",
  },
  {
    id: "2",
    title: "Your Order is Being Shipped",
    message: "Your order is packed and ready to ship.",
    icon: Truck,
    time: "3d ago",
  },
  {
    id: "3",
    title: "You received a new voucher",
    message: "Congrats! You’ve earned a 20% voucher for your next purchase.",
    icon: Gift,
    time: "3d ago",
  },
  {
    id: "4",
    title: "Items still in cart",
    message: "Still interested? Items in your cart are selling fast!",
    icon: ShoppingCart,
    time: "3d ago",
  },
  {
    id: "5",
    title: "Event & Campaign",
    message: "Only 2 days left until our Anniversary Sale!",
    icon: Megaphone,
    time: "3d ago",
  },
  {
    id: "6",
    title: "New Product & Collections",
    message: "Our latest collection has dropped – explore now!",
    icon: Sparkles,
    time: "3d ago",
  },
];

export default function NotificationScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="NOTIFICATION" />

        {/* List Notif */}
        {notifications.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <View key={item.id}>
              <View className="flex-row items-start gap-3 px-4 py-4">
                {/* Icon with soft background */}
                <View className="w-12 h-12 rounded-full border border-gray-200 items-center justify-center">
                  <IconComponent size={22} color="black" />
                </View>

                {/* Content */}
                <View className="flex-1">
                  <View className="flex-row justify-between items-start mb-1">
                    <Text className="text-md font-semibold text-black flex-1 pr-2">
                      {item.title}
                    </Text>
                    <Text className="text-[11px] text-gray-400">{item.time}</Text>
                  </View>
                  <Text className="text-gray-500 text-sm leading-5">
                    {item.message}
                  </Text>
                </View>
              </View>

              {/* Divider */}
              {index !== notifications.length - 1 && (
                <View className="h-[1px] bg-gray-200 mx-4" />
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
