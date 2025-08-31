import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Heart } from "lucide-react-native";
import { banner, product, campaign, gender } from "../../data";
import { router } from "expo-router";
import Header from "@/components/ui/HeaderHome";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const newIn = product.slice(4, 8);
  const bestSeller = product.slice(0, 4);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >

        {/* Header */}
        <Header />

        {/* Hero Banner */}
        <View className="mb-5">
          {banner?.[0]?.image && (
            <Image
              source={banner[0].image}
              className="w-full h-60"
              resizeMode="cover"
            />
          )}
        </View>

        {/* Product New In */}
        <View className="px-4 mb-5">
          <Text className="text-lg font-bold uppercase">New In</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {newIn.map((item) => (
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

        {/* Campaign */}
        <View className="px-4 mb-5">
          <Text className="mb-5 px-2 text-center text-lg tracking-wide font-medium">
            OUR TECHNICAL INNOVATION AND ELEVATED SILHOUETTES WERE MADE TO
            REDEFINE HOW YOU MOVE THROUGH THE WORLD.
          </Text>

          <View>
            {campaign?.[0]?.image && (
              <Image
                source={campaign[0].image}
                className="w-full h-60"
                resizeMode="cover"
              />
            )}
          </View>

          <View className="flex-row">
            <View className="flex-1">
              {campaign?.[1]?.image && (
                <Image
                  source={campaign[1].image}
                  className="w-full h-60"
                  resizeMode="cover"
                />
              )}
            </View>

            <View className="flex-1">
              {campaign?.[2]?.image ? (
                <Image
                  source={campaign[2].image}
                  className="w-full h-60"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-full h-60 bg-gray-100" />
              )}
            </View>
          </View>
        </View>

        {/* Join Banner */}
        <View className="px-4 mb-5">
          <Text className="mb-5 px-2 text-center text-lg tracking-wide font-medium">
            THE WORLDWIDE COLLECTION IS LIVE
          </Text>

          <View>
            {banner?.[1]?.image && (
              <Image
                source={banner[1].image}
                className="w-full h-60"
                resizeMode="cover"
              />
            )}

            <View className="absolute inset-0 bg-black/15 items-center justify-center px-4">
              <Text className="text-xs text-white">OUR EXCLUSIVE OFFER</Text>
              <Text className="text-2xl font-bold text-white mt-1">
                Early Access
              </Text>
              <Text className="text-center text-sm text-white/90 mt-2">
                Join today for free and get early access to drops, members-only
                benefits & much more.
              </Text>
              <TouchableOpacity className="bg-black px-5 py-2 mt-4">
                <Text className="text-white font-semibold">Join Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Section */}
        <View className="px-4 mb-5 flex-row">
          {/* Menswear */}
          <TouchableOpacity
            className="flex-1 relative"
            activeOpacity={0.8}
            onPress={() => router.push("../product/list-product")}
          >
            {gender?.[0]?.image && (
              <>
                <Image
                  source={gender[0].image}
                  className="w-full h-52"
                  resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/15 p-3 justify-between">
                  <Text className="text-white font-semibold text-lg">
                    MENSWEAR
                  </Text>
                  <Text className="text-white text-sm leading-4">
                    Elevate your confidence with our premium menswear collection
                    that blends masculinity with modern style.
                  </Text>
                </View>
              </>
            )}
          </TouchableOpacity>

          {/* Womenswear */}
          <TouchableOpacity
            className="flex-1 relative"
            activeOpacity={0.8}
            onPress={() => router.push("../product/list-product")}
          >
            {gender?.[1]?.image && (
              <>
                <Image
                  source={gender[1].image}
                  className="w-full h-52"
                  resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/15 p-3 justify-between">
                  <Text className="text-white font-semibold text-lg">
                    WOMENSWEAR
                  </Text>
                  <Text className="text-white text-sm leading-4">
                    Elevate your confidence with our elegant womenswear
                    collection that combines grace with contemporary trends.
                  </Text>
                </View>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Product Best Seller */}
        <View className="px-4 mb-5">
          <Text className="text-lg font-bold uppercase">Best Seller</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {bestSeller.map((item) => (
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

        {/* Collection */}
        <View className="px-4 mb-24">
          <View>
            {banner?.[2]?.image && (
              <Image
                source={banner[2].image}
                className="w-full h-60"
                resizeMode="cover"
              />
            )}

            <View className="absolute inset-0 bg-black/15 items-center justify-center px-4">
              <Text className="text-2xl font-bold text-white mt-1">
                Collections
              </Text>
              <Text className="text-center text-sm text-white/90 mt-2">
                Explore Style with a Touch of Elegance – Discover Our Exclusive
                Collection Today.
              </Text>
              <TouchableOpacity
                className="bg-black px-5 py-2 mt-4"
                onPress={() => router.push("../product/collection")}
              >
                <Text className="text-white font-semibold">Explore Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
