import { router } from "expo-router";
import { Heart } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

import { Photo } from "@/components/ui/photo";
import type { Product } from "@/data";
import { useI18n } from "@/i18n";
import { Price } from "./price";

export function ProductCard({ item, className = "w-40 mr-3" }: { item: Product; className?: string }) {
  const { t } = useI18n();

  return (
    <TouchableOpacity
      className={className}
      activeOpacity={0.85}
      onPress={() => router.push(`/product/detail-product?id=${item.id}`)}
    >
      <Photo source={item.image} className="w-full aspect-[3/4] bg-sand">
        {item.discount > 0 && (
          <View className="absolute left-2 top-2 bg-surface px-2 py-1">
            <Text className="text-[10px] font-semibold text-danger">-{item.discount}%</Text>
          </View>
        )}
        <TouchableOpacity className="absolute right-1 top-1 p-2" accessibilityLabel={t("product.addToWishlist")}>
          <Heart size={18} color="#1c1a17" />
        </TouchableOpacity>
      </Photo>

      <Text className="mt-3 text-sm text-ink" numberOfLines={1}>{item.name}</Text>
      <Price item={item} />
    </TouchableOpacity>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-6">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} className="w-[48.5%]" />
      ))}
    </View>
  );
}
