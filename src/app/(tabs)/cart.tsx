import { router } from "expo-router";
import { Minus, Plus, Trash2 } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card, EmptyState } from "@/components/ui/card";
import { Photo } from "@/components/ui/photo";
import { priceLines, useCart } from "@/features/cart/store";
import { VoucherForm } from "@/features/order/voucher-form";
import { useI18n } from "@/i18n";
import { formatRupiah } from "@/lib/format";

export default function CartScreen() {
  const { t } = useI18n();
  const { lines, setQuantity, remove } = useCart();
  const { items, subtotal } = priceLines(lines);

  if (items.length === 0) {
    return (
      <Screen tab title={t("cart.title")}>
        <EmptyState title={t("cart.empty")} action={t("cart.browse")} onPress={() => router.push("/shop")} />
      </Screen>
    );
  }

  return (
    <Screen tab title={t("cart.title")}>
      {items.map((item) => {
        const { product, size, quantity } = item;
        const step = (by: number) => setQuantity(product.id, size, quantity + by, product.stock);
        return (
          <Card key={`${product.id}-${size}`} className="flex-row gap-3">
            <TouchableOpacity onPress={() => router.push(`/product/detail-product?id=${product.id}`)}>
              <Photo source={product.image} className="h-28 w-[88px] rounded-xl bg-sand" />
            </TouchableOpacity>
            <View className="flex-1 justify-between">
              <View className="flex-row items-start gap-2">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-ink" numberOfLines={1}>{product.name}</Text>
                  <Text className="text-xs text-muted">{product.color} / {size}</Text>
                </View>
                <TouchableOpacity onPress={() => remove(product.id, size)} accessibilityLabel={t("cart.removeItem", { name: product.name })}>
                  <Trash2 size={18} color="#6f6a62" />
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center rounded-full border border-line">
                  <TouchableOpacity className={`p-2.5 ${quantity <= 1 ? "opacity-30" : ""}`} disabled={quantity <= 1} onPress={() => step(-1)} accessibilityLabel={t("cart.decrease")}>
                    <Minus size={14} color="#141414" />
                  </TouchableOpacity>
                  <Text className="w-6 text-center text-sm text-ink">{quantity}</Text>
                  <TouchableOpacity className={`p-2.5 ${quantity >= product.stock ? "opacity-30" : ""}`} disabled={quantity >= product.stock} onPress={() => step(1)} accessibilityLabel={t("cart.increase")}>
                    <Plus size={14} color="#141414" />
                  </TouchableOpacity>
                </View>
                <Text className="text-sm font-semibold text-ink">{formatRupiah(item.total)}</Text>
              </View>
            </View>
          </Card>
        );
      })}

      <Card className="gap-4">
        <View className="flex-row justify-between">
          <Text className="text-lg font-semibold text-ink">{t("cart.subtotal")}</Text>
          <Text className="text-lg font-semibold text-ink">{formatRupiah(subtotal)}</Text>
        </View>
        <Text className="text-xs text-muted">{t("cart.shippingNote")}</Text>
        <VoucherForm />
        <Button label={t("cart.checkout")} onPress={() => router.push("/checkout")} />
      </Card>
    </Screen>
  );
}
