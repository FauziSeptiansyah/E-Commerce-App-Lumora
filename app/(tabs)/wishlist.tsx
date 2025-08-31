import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { product } from "../../data";
import Header from "@/components/ui/Header";

export default function WishlistScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="MY WISHLIST" />

        {/* List Wishlist */}
        <View className="px-4 py-4 mb-16">
          {product.map((item) => (
            <View key={item.id}>
              <View className="flex-row border border-gray-300 p-3 mb-4">
                {/* Product Image */}
                <Image
                  source={item.image}
                  className="w-28 h-36"
                  resizeMode="cover"
                />

                {/* Product Info */}
                <View className="flex-1 ml-3 justify-between">
                  <View>
                    <Text className="text-base font-semibold">{item.name}</Text>

                    {/* Harga */}
                    <View>
                      {item.discount > 0 ? (
                        <View>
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
                        </View>
                      ) : (
                        <View>
                          <Text className="text-sm font-semibold">
                            Rp. {item.price.toLocaleString("id-ID")}
                          </Text>
                        </View>
                      )}
                    </View>

                    {/* Status stok */}
                    <Text
                      className={`text-sm mt-1 ${
                        item.stock > 0 ? "text-green-600" : "text-gray-500"
                      }`}
                    >
                      {item.stock > 0 ? "Available" : "Out of stock"}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row gap-2 mt-2">
                    <TouchableOpacity className="border border-red-500 px-4 py-1">
                      <Text className="text-red-500">Remove</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-green-600 px-4 py-1">
                      <Text className="text-white">Buy Now</Text>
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
