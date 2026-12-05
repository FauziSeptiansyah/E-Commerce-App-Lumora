import { Photo } from "@/components/ui/photo";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Trash2 } from "lucide-react-native";
import { product } from "@/data";
import { router } from "expo-router";
import Header from "@/components/layout/header";
import { useI18n } from "@/i18n";
import { ProductCard } from "@/features/catalog/product-card";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export default function CartScreen() {
  const { t } = useI18n();
  // Product
  const productList = product.slice(0, 4);

  // Hitung subtotal
  const subtotal = product.reduce(
    (acc, item) => acc + finalPrice(item),
    0
  );

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("cart.title")} />

        {/* Product Rows */}
        <View className="py-4 px-4">
          {product.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between border-b border-line pb-4 mb-4"
            >
              {/* Gambar */}
              <Photo source={item.image} className="w-20 h-28" />

              {/* Info produk */}
              <View className="flex-1 ml-3">
                <Text className="font-medium">{item.name}</Text>
                <Text className="line-through text-muted text-xs">
                  {formatRupiah(item.price)}
                </Text>
                <Text className="font-semibold text-sm">{formatRupiah(finalPrice(item))}</Text>
                <Text className="text-muted text-xs">
                  {t("product.weight", { weight: item.weight })}
                </Text>
              </View>

              {/* Qty + Delete */}
              <View className="items-center">
                {/* Quantity Controls */}
                <View className="flex-row items-center border border-line">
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
        <View className="border border-line p-4 mb-6 mx-4">
          <View className="flex-row justify-between items-center mb-1">
            <Text className="text-ink font-semibold text-xl">{t("cart.subtotal")}</Text>
            <Text className="font-semibold text-xl">
              {formatRupiah(subtotal)} IDR
            </Text>
          </View>
          <Text className="text-muted text-sm mb-4">{t("cart.shippingNote")}</Text>

          {/* Coupon Code */}
          <Text className="text-ink font-medium text-md mb-2">{t("cart.couponTitle")}</Text>
          <Text className="text-muted text-sm mb-2">{t("cart.couponText")}</Text>
          <TextInput
            placeholder={t("cart.couponPlaceholder")}
            className="border border-line rounded-none px-4 py-3 mb-4"
          />
          <TouchableOpacity className="bg-ink py-3">
            <Text className="text-white text-center font-semibold uppercase">
              {t("cart.checkout")}
            </Text>
          </TouchableOpacity>
        </View>

        {/* You Might Also Like */}
        <View className="px-4 mb-24">
          <Text className="mb-4 font-serif text-2xl text-ink">{t("product.related")}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {productList.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
