import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronDown } from "lucide-react-native";
import { product } from "@/data";
import Header from "@/components/layout/header";
import { useI18n } from "@/i18n";
import { ProductGrid } from "@/features/catalog/product-card";

export default function ListProductScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("catalog.title")} />

        {/* Filter & Sort */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-line bg-surface">
          {/* Filter */}
          <View className="flex-row items-center border border-line px-3 py-2">
            <Text className="text-ink mr-2">{t("catalog.filter")}</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* Info */}
          <Text className="text-xs text-muted">
            {t("catalog.showing", { shown: 50, total: 168 })}
          </Text>

          {/* Sort / Features */}
          <View className="flex-row items-center border border-line px-3 py-2">
            <Text className="text-ink mr-2">{t("catalog.featured")}</Text>
            <ChevronDown size={18} color="black" />
          </View>
        </View>

        {/* Product Grid */}
        <View className="px-4 py-4">
          <ProductGrid items={product} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
