import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell, ChevronDown, Filter, Heart } from "lucide-react-native";
import { product } from "../../data";
import { useRouter } from "expo-router";
import Header from "@/components/ui/Header";

export default function ListProductScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="PRODUCTS" />

        {/* Filter & Sort */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
          {/* Filter */}
          <View className="flex-row items-center border border-gray-400 px-3 py-2">
            <Text className="text-gray-800 mr-2">Filter</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* Info */}
          <Text className="text-xs text-gray-500">
            Showing 50 of 168 products
          </Text>

          {/* Sort / Features */}
          <View className="flex-row items-center border border-gray-400 px-3 py-2">
            <Text className="text-gray-800 mr-2">Features</Text>
            <ChevronDown size={18} color="black" />
          </View>
        </View>

        {/* Product Grid */}
        <View className="flex-row flex-wrap">
          {product.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="w-1/2 p-1"
              onPress={() =>
                router.push(`/product/detail-product?id=${item.id}`)
              }
            >
              <View className="relative">
                <Image
                  source={item.image}
                  className="w-full h-64"
                  resizeMode="cover"
                />

                {/* Discount */}
                {item.discount > 0 && (
                  <View className="absolute top-2 left-2 bg-red-500 px-2 py-1">
                    <Text className="text-white text-xs font-bold">
                      {item.discount}% OFF
                    </Text>
                  </View>
                )}

                {/* Wishlist */}
                <TouchableOpacity className="absolute top-2 right-2 bg-white rounded-full p-1">
                  <Heart size={18} color="#000" />
                </TouchableOpacity>
              </View>

              <Text className="text-sm font-semibold">{item.name}</Text>

              {/* Harga */}
              {item.discount > 0 ? (
                <>
                  <Text className="text-xs text-gray-400 line-through">
                    Rp. {item.price.toLocaleString("id-ID")}
                  </Text>
                  <Text className="text-sm font-semibold">
                    Rp.{" "}
                    {(
                      item.price -
                      (item.price * item.discount) / 100
                    ).toLocaleString("id-ID")}
                  </Text>
                </>
              ) : (
                <Text className="text-sm font-semibold">
                  Rp. {item.price.toLocaleString("id-ID")}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
