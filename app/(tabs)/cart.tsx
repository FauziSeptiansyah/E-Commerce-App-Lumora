import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Trash2, Heart } from "lucide-react-native";
import { product } from "../../data";
import { router } from "expo-router";
import Header from "@/components/ui/Header";

export default function CartScreen() {
  // Product
  const productList = product.slice(0, 4);

  // Hitung subtotal
  const subtotal = product.reduce(
    (acc, item) => acc + (item.price - (item.price * item.discount) / 100),
    0
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="MY CART" />

        {/* Product Rows */}
        <View className="py-4 px-4">
          {product.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between border-b border-gray-200 pb-4 mb-4"
            >
              {/* Gambar */}
              <Image source={item.image} className="w-20 h-28" />

              {/* Info produk */}
              <View className="flex-1 ml-3">
                <Text className="font-medium">{item.name}</Text>
                <Text className="line-through text-gray-400 text-xs">
                  Rp. {item.price.toLocaleString("id-ID")}
                </Text>
                <Text className="font-semibold text-sm">
                  Rp.{" "}
                  {(
                    item.price -
                    (item.price * item.discount) / 100
                  ).toLocaleString("id-ID")}
                </Text>
                <Text className="text-gray-400 text-xs">
                  {item.weight} gram
                </Text>
              </View>

              {/* Qty + Delete */}
              <View className="items-center">
                {/* Quantity Controls */}
                <View className="flex-row items-center border border-gray-300">
                  <TouchableOpacity className="px-3 py-1">
                    <Text className="text-lg">-</Text>
                  </TouchableOpacity>
                  <Text className="px-3">1</Text>
                  <TouchableOpacity className="px-3 py-1">
                    <Text className="text-lg">+</Text>
                  </TouchableOpacity>
                </View>
                {/* Delete Button */}
                <TouchableOpacity className="mt-2">
                  <Trash2 size={18} color="red" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Subtotal */}
        <View className="border border-gray-300 p-4 mb-6 mx-4">
          <View className="flex-row justify-between items-center mb-1">
            <Text className="text-black font-semibold text-xl">Subtotal</Text>
            <Text className="font-semibold text-xl">
              Rp. {subtotal.toLocaleString("id-ID")} IDR
            </Text>
          </View>
          <Text className="text-gray-400 text-sm mb-4">
            Shipping calculated at checkout.
          </Text>

          {/* Coupon Code */}
          <Text className="text-black font-medium text-md mb-2">
            Coupon Code
          </Text>
          <Text className="text-gray-400 text-sm mb-2">
            If you have a coupon code, enter it below
          </Text>
          <TextInput
            placeholder="Enter your coupon code"
            className="border border-gray-400 rounded-none px-4 py-3 mb-4"
          />
          <TouchableOpacity className="bg-black py-3">
            <Text className="text-white text-center font-semibold">
              CHECKOUT
            </Text>
          </TouchableOpacity>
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
