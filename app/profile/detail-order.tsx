import React from "react";
import { View, Text, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import { product } from "../../data"; // ambil data product

export default function DetailOrderScreen() {
  const item = product[0]; // contoh ambil product pertama

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]} // header tetap di atas
      >
        {/* Header */}
        <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
          <TouchableOpacity>
            <ArrowLeft size={22} color="black" />
          </TouchableOpacity>
          <Text className="ml-3 text-base font-semibold">DETAIL ORDERS</Text>
        </View>

        <View className="p-4 space-y-4">
          {/* Box 1: Invoice Info */}
          <View className="border border-gray-300 rounded-md p-3">
            <Text className="font-semibold mb-2">Waiting For Payment</Text>
            <View className="flex-row justify-between">
              <Text>No. Invoice</Text>
              <Text>INV-LMA/20250702/249275</Text>
            </View>
            <View className="flex-row justify-between mt-1">
              <Text>Purchase Date</Text>
              <Text>2025-07-02 09:49:00</Text>
            </View>
          </View>

          {/* Box 2: Product Info */}
          <View className="border border-gray-300 rounded-md p-3 flex-row items-center space-x-3">
            <Image
              source={item.image}
              className="w-16 h-20 rounded-md"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="font-semibold">{item.name}</Text>
              <Text className="text-gray-600 text-sm">
                {item.color} / {item.size}
              </Text>
              <Text className="mt-1">
                1 x Rp.{item.price.toLocaleString("id-ID")} IDR
              </Text>
            </View>
          </View>

          {/* Box 3: Delivery Info */}
          <View className="border border-gray-300 rounded-md p-3 space-y-1">
            <Text>Courier : siCepat - REG</Text>
            <Text>Tracking Number : INV-LMA/20250702/249275</Text>
            <Text>
              Address : Jl. Edi Santoso, Rawageni, Depok, Jawabarat, 16467,
              Indonesia
            </Text>
            <Text>Phone Number : 082112539215</Text>
          </View>

          {/* Box 4: Payment Info */}
          <View className="border border-gray-300 rounded-md p-3 space-y-1">
            <View className="flex-row justify-between">
              <Text>Total item</Text>
              <Text>Rp.{item.price.toLocaleString("id-ID")} IDR</Text>
            </View>
            <View className="flex-row justify-between">
              <Text>Shipping cost</Text>
              <Text>Rp.0 IDR</Text>
            </View>
            <View className="flex-row justify-between">
              <Text>Voucher</Text>
              <Text>-</Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="font-semibold">Grand Total</Text>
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
