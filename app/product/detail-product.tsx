// screens/ProductDetail.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Dimensions,
} from "react-native";
import { Heart, ChevronRight, ArrowLeft } from "lucide-react-native";
import { product } from "../../data";
import { useRouter } from "expo-router";

export default function ProductDetail() {
  const item = product[0]; // contoh ambil produk pertama
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const productList = product.slice(0, 4);

  // Ambil ukuran layar
  const { width } = Dimensions.get("window");

  // Gabung image utama + image2 jadi array
  const images = [item.image, item.image2].filter(Boolean);

  // State untuk menyimpan ukuran yang dipilih
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Gambar Produk */}
        <View className="relative">
          <FlatList
            data={images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveIndex(index);
            }}
            renderItem={({ item }) => (
              <Image
                source={item}
                className="w-full h-[500px]"
                resizeMode="cover"
                style={{ width }}
              />
            )}
          />

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute mt-12 left-4 bg-black/50 p-2 rounded-full"
          >
            <ArrowLeft size={22} color="white" />
          </TouchableOpacity>

          {/* Dot Indicator */}
          <View className="absolute bottom-4 self-center flex-row space-x-2">
            {images.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === activeIndex ? "bg-white" : "bg-gray-400"
                }`}
              />
            ))}
          </View>
        </View>

        {/* Info Produk */}
        <View className="px-4 py-4">
          {/* Label Diskon */}
          <View className="bg-red-500 px-2 py-1 mb-2 self-start">
            <Text className="text-white text-xs font-bold">49% OFF</Text>
          </View>

          {/* Nama & Harga */}
          <Text className="text-xl font-bold">{item.name}</Text>
          <View className="flex-row items-center">
            {item.discount > 0 ? (
              <>
                {/* Harga lama dicoret */}
                <Text className="text-lg text-gray-400 line-through mr-2">
                  Rp. {item.price.toLocaleString("id-ID")}
                </Text>

                {/* Harga baru tegas */}
                <Text className="text-lg text-black font-bold">
                  Rp.{" "}
                  {(
                    item.price -
                    (item.price * item.discount) / 100
                  ).toLocaleString("id-ID")}
                </Text>
              </>
            ) : (
              /* Kalau gak ada diskon, langsung tampil harga normal */
              <Text className="text-lg text-black font-bold">
                Rp. {item.price.toLocaleString("id-ID")}
              </Text>
            )}
          </View>

          <Text className="text-sm text-gray-500 mt-1">
            Shipping calculated at checkout.
          </Text>

          {/* Color */}
          <Text className="mt-4 mb-2 font-semibold">COLOR BLACK</Text>
          <View className="p-2 w-16 border border-gray-300">
            <Image
              source={item.image2}
              className="w-12 h-12 justify-center items-center"
            />
          </View>

          {/* Size */}
          <Text className="mt-4 mb-2 font-semibold">SIZE</Text>
          <View className="flex-row">
            {["XS", "S", "M", "L"].map((size) => {
              const isActive = selectedSize === size;

              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-12 h-12 border mr-2 items-center justify-center 
              ${isActive ? "border-black bg-gray-100" : "border-gray-400"}`}
                >
                  <Text
                    className={`text-sm ${isActive ? "font-bold text-black" : "text-gray-700"}`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tombol */}
          <View className="flex-row mt-4">
            <TouchableOpacity className="flex-1 bg-black py-3 mr-2">
              <Text className="text-white text-center font-bold">
                ADD TO CART
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 border border-black py-3">
              <Text className="text-black text-center font-bold">
                BUY IT NOW
              </Text>
            </TouchableOpacity>
          </View>

          {/* Wishlist */}
          <TouchableOpacity className="flex-row items-center mt-4">
            <Heart size={18} color="black" />
            <Text className="font-medium ml-2">ADD TO WISHLIST</Text>
          </TouchableOpacity>

          {/* SKU */}
          <Text className="text-xs text-gray-500 mt-2">#SP25BFAB019140L</Text>

          {/* Info Pengiriman */}
          <View className="mt-4">
            <Text className="text-sm">
              • Free delivery and shipping over Rp.10.000.000
            </Text>
            <Text className="text-sm">• Need help or advice? Call us</Text>
            <Text className="text-sm">• WhatsApp +971 52 679 9878</Text>
          </View>

          {/* Style it with */}
          <Text className="mt-6 mb-2 font-bold text-lg">Style it with</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {product.slice(0, 2).map((p) => (
              <View key={p.id} className="mr-4 w-40">
                <Image
                  source={p.image}
                  className="w-full h-52"
                  resizeMode="cover"
                />
                <Text className="mt-2">{p.name}</Text>
                <Text className="font-bold">Rp {p.price}</Text>
              </View>
            ))}
          </ScrollView>

          {/* Accordion */}
          <View className="mt-4">
            {["Detail", "Size Chart", "Delivery & Returns"].map((title) => (
              <View key={title}>
                <View className="flex-row justify-between items-center py-4">
                  <Text className="text-md font-semibold">{title}</Text>
                  <ChevronRight size={20} color="black" strokeWidth={1.25} />
                </View>
                <View className="w-full h-px bg-zinc-400" />
              </View>
            ))}
          </View>
        </View>
        
        {/* You Might Also Like */}
        <View className="px-4 mb-24">
          <Text className="text-lg font-bold uppercase">
            You might also like
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {productList.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="w-40 mr-4"
                onPress={() =>
                  router.push(`/product/detail-product?id=${item.id}`)
                }
              >
                <View className="relative">
                  <Image
                    source={item.image}
                    className="w-full h-56"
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
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
