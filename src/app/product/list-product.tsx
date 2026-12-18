import { useState } from "react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react-native";
import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { product } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { useI18n } from "@/i18n";
import { finalPrice } from "@/lib/pricing";

const categories = ["all", "men", "women"] as const;
const sorts = ["featured", "priceAsc", "priceDesc", "nameAsc"] as const;

/** Kategori sebagai tab sama lebar dengan garis bawah pada yang aktif. */
function CategoryTabs({ value, label, onChange }: {
  value: (typeof categories)[number];
  label: (option: (typeof categories)[number]) => string;
  onChange: (option: (typeof categories)[number]) => void;
}) {
  return (
    <View className="flex-row border-b border-line">
      {categories.map((option) => {
        const active = option === value;
        return (
          <TouchableOpacity
            key={option}
            className={`h-11 flex-1 items-center justify-center border-b-2 ${active ? "border-ink" : "border-transparent"}`}
            onPress={() => onChange(option)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <Text className={`text-xs font-semibold uppercase tracking-widest ${active ? "text-ink" : "text-muted"}`}>{label(option)}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Urutan dipilih lewat lembar di bawah layar, jadi tidak ada deretan tombol yang terpotong. */
function SortButton({ value, label, title, onChange }: {
  value: (typeof sorts)[number];
  label: (option: (typeof sorts)[number]) => string;
  title: string;
  onChange: (option: (typeof sorts)[number]) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TouchableOpacity
        className="h-9 flex-row items-center gap-1.5 rounded-full border border-line px-3"
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={title}
      >
        <ArrowUpDown size={14} color="#141414" />
        <Text className="text-xs font-semibold text-ink" numberOfLines={1}>{label(value)}</Text>
        <ChevronDown size={14} color="#6f6a62" />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="none" onRequestClose={() => setOpen(false)}>
        <Pressable className="flex-1 justify-end bg-black/40" onPress={() => setOpen(false)}>
          <Pressable className="rounded-t-3xl bg-canvas px-5 pb-8 pt-5" onPress={() => undefined}>
            <Text className="mb-2 font-serif text-2xl text-ink">{title}</Text>
            {sorts.map((option) => (
              <TouchableOpacity
                key={option}
                className="h-14 flex-row items-center justify-between border-t border-line"
                onPress={() => { onChange(option); setOpen(false); }}
                accessibilityRole="radio"
                accessibilityState={{ selected: option === value }}
              >
                <Text className={`text-base ${option === value ? "font-semibold text-ink" : "text-ink"}`}>{label(option)}</Text>
                {option === value && <Check size={20} color="#141414" />}
              </TouchableOpacity>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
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
      <CategoryTabs value={category} onChange={setCategory} label={(key) => (key === "all" ? t("catalog.all") : t(`nav.${key}`))} />
      <View className="flex-row items-center justify-between gap-3">
        <Text className="flex-1 text-xs text-muted">{t("catalog.showing", { shown: items.length, total: product.length })}</Text>
        <SortButton value={sort} onChange={setSort} title={t("catalog.sortBy")} label={(key) => t(`catalog.sort.${key}`)} />
      </View>
      {items.length === 0 ? <EmptyState title={t("catalog.empty")} /> : <ProductGrid items={items} />}
    </Screen>
  );
}

export default function ListProductScreen() {
  return <ProductList />;
}
