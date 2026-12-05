import { Text, View } from "react-native";

import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export function Price({ item }: { item: { price: number; discount: number } }) {
  return (
    <View className="mt-1 flex-row flex-wrap items-baseline gap-x-2">
      <Text className="text-sm font-semibold text-ink">{formatRupiah(finalPrice(item))}</Text>
      {item.discount > 0 && (
        <Text className="text-xs text-muted line-through">{formatRupiah(item.price)}</Text>
      )}
    </View>
  );
}
