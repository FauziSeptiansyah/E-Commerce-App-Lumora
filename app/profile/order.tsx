import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Bell } from "lucide-react-native";
import { product } from "../../data"; // ambil data product
import { router } from "expo-router";

export default function OrderScreen() {
  const [activeTab, setActiveTab] = useState("Waiting For Payment");

  // data tab
  const tabs = ["Waiting For Payment", "Packed", "In Delivery", "Finished"];

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200">
        <TouchableOpacity>
          <Text className="text-lg">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold">MY ORDERS</Text>
        <TouchableOpacity>
          <Bell size={22} color="black" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View className="flex-row px-4 border-b border-gray-200">
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className="mr-6 py-3"
          >
            <Text
              className={`${
                activeTab === tab
                  ? "border-b-2 border-black pb-1 font-medium text-black"
                  : "text-gray-400"
              }`}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        {activeTab === "Waiting For Payment" && (
          <View className="border border-gray-300 rounded-md p-3 flex-row">
            {/* Product image */}
            <Image
              source={product[0].image}
              className="w-20 h-24 mr-3 rounded"
              resizeMode="cover"
            />

            {/* Order Info */}
            <View className="flex-1">
              <Text className="text-xs text-gray-400 mb-1">
                2 JULY 2025 | Waiting For Payment
              </Text>
              <Text className="text-sm font-semibold mb-1">
                INV-LMA/20250702/249275
              </Text>
              <Text className="text-sm mb-3">Total : Rp.127.000 IDR</Text>

              {/* Buttons */}
              <View className="flex-row gap-2">
                {/* Button Detail */}
                <TouchableOpacity
                  className="border border-gray-400 px-4 py-1 rounded"
                  onPress={() => router.push("./detail-order")}
                >
                  <Text className="text-gray-700 text-sm">Detail</Text>
                </TouchableOpacity>

                {/* Button Pay */}
                <TouchableOpacity
                  className="bg-green-600 px-6 py-1 rounded"
                  onPress={() => router.push("../checkout")}
                >
                  <Text className="text-white text-sm">Pay</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab !== "Waiting For Payment" && (
          <Text className="text-center text-gray-400 mt-10">
            No orders in this tab
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
