// src/screens/DetailOrderScreen.tsx
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "../../data";
import Header from "@/components/ui/HeaderOnlyBack";

export default function DetailOrderScreen() {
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
  const finalPrice =
    productItem?.price &&
    productItem.price - (productItem.price * (productItem.discount || 0)) / 100;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="Detail Order" />

        <View className="py-4">
          {/* Status & Invoice */}
          <View className="border border-gray-200 mx-4 p-4 mb-4 bg-white shadow-sm">
            <Text className="text-md font-semibold mb-3">
              Waiting For Payment
            </Text>

            {/* Row Info */}
            <View className="flex-row mb-1">
              <Text className="w-32 font-semibold text-gray-700 text-sm">
                No. Invoice
              </Text>
              <Text className="flex-1 text-gray-700 text-sm">{order.invoice}</Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-gray-700 text-sm">
                Purchase Date
              </Text>
              <Text className="flex-1 text-gray-700 text-sm">{order.purchaseDate}</Text>
            </View>
          </View>

          {/* Product Card */}
          {productItem && (
            <View className="border border-gray-200 mx-4 p-4 mb-4 bg-white shadow-sm flex-row">
              <Image
                source={productItem.image}
                className="w-20 h-24"
                resizeMode="cover"
              />
              <View className="flex-1 ml-4 justify-center">
                <Text className="font-medium text-gray-900">
                  {productItem.name}
                </Text>
                <Text className="text-sm text-gray-500">
                  {productItem.color} / {productItem.size}
                </Text>
                <Text className="text-sm text-gray-600">
                  1 x Rp.{finalPrice?.toLocaleString("id-ID")} IDR
                </Text>
              </View>
            </View>
          )}

          {/* Courier Info */}
          <View className="border border-gray-200 mx-4 p-4 mb-4 bg-white shadow-sm space-y-1">
            {[
              { label: "Courier", value: order.courier },
              { label: "Tracking Number", value: order.trackingNumber },
              { label: "Address", value: order.address },
              { label: "Phone Number", value: order.phoneNumber },
            ].map((item, idx) => (
              <View key={idx} className="flex-row">
                <Text className="w-32 font-semibold text-gray-700 text-sm">
                  {item.label}
                </Text>
                <Text className="flex-1 text-gray-700 text-sm">{item.value}</Text>
              </View>
            ))}
          </View>

          {/* Payment Info */}
          <View className="border border-gray-200 mx-4 p-4 mb-4 bg-white shadow-sm space-y-1">
            <View className="flex-row">
              <Text className="w-32 font-semibold text-gray-700 text-sm">
                Total Item
              </Text>
              <Text className="flex-1 text-gray-700 text-sm">
                Rp.{order.totalItem.toLocaleString("id-ID")} IDR
              </Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-gray-700 text-sm">
                Shipping Cost
              </Text>
              <Text className="flex-1 text-gray-700 text-sm">
                Rp.{order.shippingCost.toLocaleString("id-ID")} IDR
              </Text>
            </View>
            <View className="flex-row">
              <Text className="w-32 font-semibold text-gray-700 text-sm">Voucher</Text>
              <Text className="flex-1 text-gray-700">-</Text>
            </View>

            <View className="flex-row mt-2">
              <Text className="w-32 font-bold text-black">Grand Total</Text>
              <Text className="flex-1 font-bold text-black">
                Rp.{order.totalItem.toLocaleString("id-ID")} IDR
              </Text>
            </View>
          </View>

          {/* Pay Button */}
          <TouchableOpacity className="bg-green-600 mx-4 mb-8 py-3 shadow">
            <Text className="text-white text-center font-semibold text-base">
              Pay
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
