import { Text, View } from "react-native";

import { Photo } from "@/components/ui/photo";
import { formatRupiah } from "@/lib/format";
import type { priceLines } from "./store";

/** Read-only product row for checkout and order details. */
export function LineItem({ item }: { item: ReturnType<typeof priceLines>["items"][number] }) {
  return (
    <View className="flex-row gap-3">
      <Photo source={item.product.image} className="h-20 w-16 rounded-xl bg-sand" />
      <View className="flex-1 justify-center gap-0.5">
        <Text className="text-sm font-semibold text-ink" numberOfLines={1}>{item.product.name}</Text>
        <Text className="text-xs text-muted">{item.product.color} / {item.size} × {item.quantity}</Text>
        <Text className="text-sm text-ink">{formatRupiah(item.total)}</Text>
      </View>
    </View>
  );
}
