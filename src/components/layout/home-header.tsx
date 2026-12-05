import { Photo } from "@/components/ui/photo";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Search, Bell, X } from "lucide-react-native";
import { useRouter } from "expo-router";
import { brand } from "@/data";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "@/features/account/language-switcher";

export default function Header() {
  const { t } = useI18n();
  const [showSearch, setShowSearch] = useState(false);
  const router = useRouter();

  const popularSearches = [
    "NOJOUD DRESS",
    "OHOOD LONG JACKET",
    "SAASHA CATSUIT",
    "YARA JACKET",
    "YARA SKIRT",
    "NOURA LONG BLAZER",
  ];

  return (
    <>
      {/* HEADER BAR - sticky dengan border bawah */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-surface border-b border-line shadow-sm z-50">
        {/* Brand/logo */}
        {brand?.[0]?.image ? (
          <Photo
            source={brand[0].image}
            className="h-6 w-28"
            resizeMode="contain"
          />
        ) : (
          <Text className="text-lg font-bold">LUMORA</Text>
        )}

        {/* Icons */}
        <View className="flex-row items-center space-x-4">
          <LanguageSwitcher />

          {/* Search */}
          <TouchableOpacity onPress={() => setShowSearch(true)}>
            <Search size={22} color="#000" />
          </TouchableOpacity>

          {/* Notifications */}
          <TouchableOpacity onPress={() => router.push("/notification")}>
            <Bell size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH OVERLAY */}
      {showSearch && (
        <View className="absolute inset-0 bg-surface px-4 py-6 z-50">
          {/* Top Row */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center flex-1 border-b border-line mr-3">
              <Search size={20} color="#000" />
              <TextInput
                placeholder={t("search.placeholder")}
                placeholderTextColor="#888"
                className="flex-1 ml-2 text-base"
              />
            </View>
            <TouchableOpacity onPress={() => setShowSearch(false)}>
              <X size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Popular Searches */}
          <Text className="text-muted text-xs mb-3 uppercase">{t("search.popular")}</Text>

          <ScrollView>
            <View className="flex-row flex-wrap mt-1">
              {popularSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  className="border border-line px-3 py-2 m-1"
                >
                  <Text className="text-xs font-medium">{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      )}
    </>
  );
}
