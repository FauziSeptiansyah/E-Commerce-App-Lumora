import { router } from "expo-router";
import { ArrowRight, Search, X } from "lucide-react-native";
import { useState } from "react";
import { Modal, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { product } from "@/data";
import { Price } from "@/features/catalog/price";
import { useI18n } from "@/i18n";

/** Words that match the catalogue; picking one fills the field. */
const popular = ["Hoodie", "Polo", "Jacket", "Tee", "Set"];
const MAX_SUGGESTIONS = 4;

// The pill's border already shows focus, so the browser's outline is removed on web.
const noOutline = Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : null;

/** Header icon that opens the full-screen product search, as on the website. */
export function SearchButton() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const term = query.trim();
  const needle = term.toLowerCase();
  const results = needle
    ? product.filter((item) => `${item.name} ${item.color} ${item.sku}`.toLowerCase().includes(needle))
    : [];
  const shown = needle ? results : product.slice(0, MAX_SUGGESTIONS);

  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const go = (href: Parameters<typeof router.push>[0]) => {
    close();
    router.push(href);
  };

  const heading = "mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted";

  return (
    <>
      <TouchableOpacity onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={t("search.open")}>
        <Search size={22} color="#141414" />
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" onRequestClose={close}>
        <SafeAreaProvider>
          <SafeAreaView className="flex-1 bg-canvas">
            <View className="flex-row items-center gap-3 p-3">
              <View className="h-14 flex-1 flex-row items-center rounded-full border border-line bg-surface pl-5 pr-2">
                <Search size={20} color="#6f6a62" />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder={t("search.placeholder")}
                  placeholderTextColor="#6f6a62"
                  autoFocus
                  autoCorrect={false}
                  returnKeyType="search"
                  className="h-full flex-1 px-3 text-base text-ink"
                  style={noOutline}
                />
                {query !== "" && (
                  <TouchableOpacity className="p-2" onPress={() => setQuery("")} accessibilityLabel={t("search.clear")}>
                    <X size={16} color="#6f6a62" />
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity className="py-3" onPress={close}>
                <Text className="text-xs font-medium uppercase tracking-widest text-muted">{t("search.close")}</Text>
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="gap-7 px-4 pb-10 pt-3">
              <View>
                <Text className={heading}>{t("search.popular")}</Text>
                <View className="flex-row flex-wrap gap-2">
                  {popular.map((word) => {
                    const active = term === word;
                    return (
                      <TouchableOpacity
                        key={word}
                        className={`h-10 justify-center rounded-full border px-4 ${active ? "border-ink bg-ink" : "border-line"}`}
                        onPress={() => setQuery(word)}
                      >
                        <Text className={`text-sm ${active ? "text-canvas" : "text-ink"}`}>{word}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View>
                <Text className={heading}>
                  {needle ? t("search.results", { count: results.length }) : t("search.suggested")}
                </Text>
                {needle && results.length === 0 ? (
                  <Text className="py-12 text-center font-serif text-2xl text-muted">{t("search.none", { query: term })}</Text>
                ) : (
                  <View className="flex-row flex-wrap justify-between gap-y-5">
                    {shown.map((item) => (
                      <TouchableOpacity
                        key={item.id}
                        className="w-[48.5%]"
                        onPress={() => go(`/product/detail-product?id=${item.id}`)}
                      >
                        <Photo source={item.image} className="aspect-[4/5] w-full rounded-2xl bg-sand" />
                        <Text className="mt-2 text-sm text-ink" numberOfLines={1}>{item.name}</Text>
                        <Price item={item} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View>
                <Text className={heading}>{t("search.quick")}</Text>
                {(
                  [
                    { label: t("nav.shop"), href: "/shop" },
                    { label: t("nav.collection"), href: "/product/collection" },
                    { label: t("nav.wishlist"), href: "/wishlist" },
                  ] as const
                ).map((link) => (
                  <TouchableOpacity
                    key={link.href}
                    className="flex-row items-center justify-between border-b border-line py-3"
                    onPress={() => go(link.href)}
                  >
                    <Text className="font-serif text-xl text-ink">{link.label}</Text>
                    <ArrowRight size={16} color="#6f6a62" />
                  </TouchableOpacity>
                ))}
              </View>

              {!needle && <Button label={t("home.viewAll")} onPress={() => go("/shop")} />}
            </ScrollView>
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </>
  );
}
