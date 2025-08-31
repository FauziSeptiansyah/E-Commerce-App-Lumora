// src/screens/CheckoutScreen.tsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { ArrowLeft, Truck, HelpCircle, CheckCircle } from "lucide-react-native";
import { product } from "../data"; // ambil data product dari folder data

export default function CheckoutScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <View className="flex-row items-center gap-3 px-4 pt-12 pb-4">
          <ArrowLeft size={20} color="black" />
          <Text className="text-lg font-semibold">CHECKOUT</Text>
        </View>

        {/* Shipping Detail */}
        <TouchableOpacity className="border border-gray-300 mx-4 p-4 rounded-md flex-row justify-between items-center">
          <View>
            <Text className="font-semibold">Shipping Detail</Text>
            <Text className="text-gray-500 text-sm">
              Click here to more detail your shipping information.
            </Text>
          </View>
          <Text className="text-xl">⌄</Text>
        </TouchableOpacity>

        {/* Product Section */}
        <View className="mt-6 px-4">
          <Text className="font-semibold text-lg mb-3">Products</Text>

          {product.map((item, index) => (
            <View
              key={index}
              className="flex-row items-center justify-between mb-4"
            >
              <View className="flex-row gap-3">
                <Image
                  source={{ uri: item.image }}
                  className="w-16 h-20 rounded-md"
                />
                <View>
                  <Text className="font-semibold">{item.name}</Text>
                  <Text className="text-xs text-gray-500">
                    {item.color} / {item.size}
                  </Text>
                  <Text className="text-xs text-gray-500">Quantity 1</Text>
                  <Text className="text-xs text-gray-500">
                    Weight {item.weight} gram
                  </Text>
                </View>
              </View>
              <Text className="font-semibold">Rp. {item.price}</Text>
            </View>
          ))}
        </View>

        {/* Note for Seller */}
        <View className="mt-6 px-4">
          <Text className="font-semibold mb-2">Note for seller</Text>
          <TextInput
            placeholder="Enter note here (optional)"
            className="border border-gray-300 rounded-md px-3 py-2"
          />
        </View>

        {/* Price Summary */}
        <View className="mt-6 px-4 gap-1">
          <View className="flex-row justify-between">
            <Text>Subtotal</Text>
            <Text>
              Rp. {product.reduce((total, item) => total + item.price, 0)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text>Shipping</Text>
            <Text>Rp. 0</Text>
          </View>
          <View className="flex-row justify-between">
            <Text>Discount</Text>
            <Text>Rp. 0</Text>
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="font-semibold">Total</Text>
            <Text className="font-semibold">
              IDR Rp. {product.reduce((total, item) => total + item.price, 0)}
            </Text>
          </View>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity className="bg-black mx-4 py-3 rounded-md mt-6">
          <Text className="text-white text-center font-semibold">
            Place Order
          </Text>
        </TouchableOpacity>

        {/* Help and Services */}
        <View className="mt-8 px-4">
          <Text className="font-semibold text-lg mb-4">Help and services</Text>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-300">
            <View className="flex-row items-center gap-2">
              <Truck size={18} color="black" />
              <Text className="text-sm">
                Free standard shipping + 30 days returns
              </Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-300">
            <View className="flex-row items-center gap-2">
              <HelpCircle size={18} color="black" />
              <Text className="text-sm">Need Assistance</Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-b border-gray-300">
            <View className="flex-row items-center gap-2">
              <CheckCircle size={18} color="black" />
              <Text className="text-sm">100% secure payment</Text>
            </View>
            <Text className="text-xl">⌄</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
