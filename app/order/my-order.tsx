import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "../../data";
import { router } from "expo-router";
import Header from "@/components/ui/Header";

export default function MyOrdersScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="My Orders" />

        {/* Filter Tabs */}
        <View className="flex-row border-b border-gray-200">
          {["Waiting For Payment", "Packed", "In Delivery", "Finished"].map(
            (tab, index) => (
              <TouchableOpacity
                key={index}
                className={`flex-1 py-3 ${
                  index === 0 ? "border-b-2 border-black" : ""
                }`}
              >
                <Text className="text-center text-sm font-medium">{tab}</Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Order List */}
        <View className="p-4">
          {product.slice(0, 4).map((item) => (
            <View
              key={item.id}
              className="border border-gray-300 mb-4 bg-white"
            >
              {/* Order Header */}
              <View className="p-3 border-b border-gray-200">
                <Text className="text-xs text-gray-500">
                  2 JULY 2025 | Waiting For Payment
                </Text>
                <Text className="text-sm font-medium mt-1">
                  INV-LMA/20250702/249275
                </Text>
              </View>

              {/* Order Body */}
              <View className="flex-row p-3">
                {/* Product Image */}
                <Image
                  source={item.image}
                  className="w-24 h-28"
                  resizeMode="cover"
                />

                {/* Product Info */}
                <View className="flex-1 ml-3 justify-between">
                  <View>
                    <Text className="text-base font-semibold">{item.name}</Text>

                    {/* Harga */}
                    <Text className="text-sm mt-2 font-semibold text-gray-700">
                      Total: Rp.
                      {(
                        item.price -
                        (item.price * item.discount) / 100
                      ).toLocaleString("id-ID")}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row gap-2 mt-3">
                    <TouchableOpacity className="border border-gray-500 px-4 py-1">
                      <Text className="text-gray-700"  onPress={() => router.push("/order/detail-order")}>Detail</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-green-600 px-4 py-1">
                      <Text className="text-white">Pay</Text>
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
