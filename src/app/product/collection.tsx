// src/screens/CollectionScreen.tsx
import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Photo } from "@/components/ui/photo";
import Header from "@/components/layout/header";
import { collection } from "@/data";
import { useI18n } from "@/i18n";

export default function CollectionScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("nav.collection")} />

        {/* List Collection */}
        {collection.map((item) => (
          <TouchableOpacity key={item.id} activeOpacity={0.8} className="mb-2">
            <Photo source={item.image} className="w-full aspect-[4/3] bg-sand">
              <View className="flex-1 justify-end px-4 py-3">
                <Text className="font-serif text-3xl text-ink">{t(`collection.${item.key}`)}</Text>
              </View>
            </Photo>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
