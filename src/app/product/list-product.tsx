import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { product } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { useI18n } from "@/i18n";
import { finalPrice } from "@/lib/pricing";

const categories = ["all", "men", "women"] as const;
const sorts = ["featured", "priceAsc", "priceDesc", "nameAsc"] as const;

function Chips<T extends string>({ options, value, label, onChange }: {
  options: readonly T[];
  value: T;
  label: (option: T) => string;
  onChange: (option: T) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          className={`h-10 justify-center rounded-full border px-4 ${option === value ? "border-ink bg-ink" : "border-line"}`}
          onPress={() => onChange(option)}
          accessibilityState={{ selected: option === value }}
        >
          <Text className={`text-xs font-semibold ${option === value ? "text-canvas" : "text-ink"}`}>{label(option)}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export function ProductList({ tab }: { tab?: boolean }) {
  const { t } = useI18n();
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const [sort, setSort] = useState<(typeof sorts)[number]>("featured");

  const items = product.filter((item) => category === "all" || item.category === category);
  if (sort === "priceAsc") items.sort((a, b) => finalPrice(a) - finalPrice(b));
  if (sort === "priceDesc") items.sort((a, b) => finalPrice(b) - finalPrice(a));
  if (sort === "nameAsc") items.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Screen tab={tab} title={t("catalog.title")}>
      <View className="gap-2">
        <Chips options={categories} value={category} onChange={setCategory} label={(key) => (key === "all" ? t("catalog.all") : t(`nav.${key}`))} />
        <Chips options={sorts} value={sort} onChange={setSort} label={(key) => t(`catalog.sort.${key}`)} />
      </View>
      <Text className="text-xs text-muted">{t("catalog.showing", { shown: items.length, total: product.length })}</Text>
      {items.length === 0 ? <EmptyState title={t("catalog.empty")} /> : <ProductGrid items={items} />}
    </Screen>
  );
}

export default function ListProductScreen() {
  return <ProductList />;
}
