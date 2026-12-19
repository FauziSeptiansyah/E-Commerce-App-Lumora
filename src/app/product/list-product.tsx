import { useState } from "react";
import { Check, ChevronDown } from "lucide-react-native";
import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { product, type Product } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { useI18n } from "@/i18n";
import { finalPrice } from "@/lib/pricing";

// Kategori sebagai kontrol segmen, stok sebagai chip, urutan lewat lembar bawah. Web memakai desain yang sama.
const categories = ["all", "men", "women"] as const;
const sorts = ["featured", "nameAsc", "nameDesc", "priceAsc", "priceDesc", "oldest", "newest"] as const;
type Category = (typeof categories)[number];
type Sort = (typeof sorts)[number];

const comparators: Record<Sort, (a: Product, b: Product) => number> = {
  featured: () => 0,
  nameAsc: (a, b) => a.name.localeCompare(b.name),
  nameDesc: (a, b) => b.name.localeCompare(a.name),
  priceAsc: (a, b) => finalPrice(a) - finalPrice(b),
  priceDesc: (a, b) => finalPrice(b) - finalPrice(a),
  oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
};

/** Lembar yang naik dari bawah layar. */
function Sheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <Modal visible={open} transparent animationType="none" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/40" onPress={onClose}>
        <Pressable className="rounded-t-3xl bg-canvas px-5 pb-8 pt-5" onPress={() => undefined}>
          <Text className="mb-2 font-serif text-2xl text-ink">{title}</Text>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Option({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity className="h-14 flex-row items-center justify-between border-t border-line" onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }}>
      <Text className={`text-base ${selected ? "font-semibold text-ink" : "text-ink"}`}>{label}</Text>
      {selected && <Check size={20} color="#141414" />}
    </TouchableOpacity>
  );
}

export function ProductList({ tab }: { tab?: boolean }) {
  const { t } = useI18n();
  const [category, setCategory] = useState<Category>("all");
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");
  const [sortOpen, setSortOpen] = useState(false);

  const items = product.filter((item) => (category === "all" || item.category === category) && (!inStock || item.stock > 0)).sort(comparators[sort]);
  const categoryLabel = (key: Category) => (key === "all" ? t("catalog.all") : t(`nav.${key}`));

  return (
    <Screen tab={tab} title={t("catalog.title")}>
      <View className="flex-row gap-1 rounded-full border border-line bg-surface p-1" accessibilityRole="tablist">
        {categories.map((key) => {
          const active = key === category;
          return (
            <TouchableOpacity
              key={key}
              className={`h-10 flex-1 items-center justify-center rounded-full ${active ? "bg-ink" : ""}`}
              onPress={() => setCategory(key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text className={`text-xs font-semibold uppercase tracking-widest ${active ? "text-canvas" : "text-muted"}`}>{categoryLabel(key)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View className="flex-row items-center gap-2">
        <TouchableOpacity
          className={`h-11 flex-row items-center gap-2 rounded-full border px-4 ${inStock ? "border-ink bg-ink" : "border-line bg-surface"}`}
          onPress={() => setInStock((v) => !v)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: inStock }}
        >
          {inStock && <Check size={16} color="#f4f2ee" />}
          <Text className={`text-sm ${inStock ? "text-canvas" : "text-ink"}`}>{t("catalog.inStockOnly")}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="h-11 flex-1 flex-row items-center justify-between rounded-full border border-line bg-surface px-4"
          onPress={() => setSortOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={t("catalog.sortBy")}
        >
          <Text className="text-sm text-ink" numberOfLines={1}>{t(`catalog.sort.${sort}`)}</Text>
          <ChevronDown size={18} color="#141414" />
        </TouchableOpacity>
      </View>
      <Text className="text-xs text-muted">{t("catalog.count", { count: items.length })}</Text>

      {items.length === 0 ? <EmptyState title={t("catalog.empty")} /> : <ProductGrid items={items} />}

      <Sheet open={sortOpen} title={t("catalog.sortBy")} onClose={() => setSortOpen(false)}>
        {sorts.map((key) => (
          <Option key={key} label={t(`catalog.sort.${key}`)} selected={key === sort} onPress={() => { setSort(key); setSortOpen(false); }} />
        ))}
      </Sheet>
    </Screen>
  );
}

export default function ListProductScreen() {
  return <ProductList />;
}
