import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Search, Bell, X } from "lucide-react-native";
import { useRouter } from "expo-router";
import { brand } from "../../data";

export default function Header() {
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
      <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shadow-sm z-50">
        {/* Brand/logo */}
        {brand?.[0]?.image ? (
          <Image
            source={brand[0].image}
            className="h-6 w-28"
            resizeMode="contain"
          />
        ) : (
          <Text className="text-lg font-bold">LUMORA</Text>
        )}

        {/* Icons */}
        <View className="flex-row space-x-4">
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
        <View className="absolute inset-0 bg-white px-4 py-6 z-50">
          {/* Top Row */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center flex-1 border-b border-gray-300 mr-3">
              <Search size={20} color="#000" />
              <TextInput
                placeholder="Search for..."
                placeholderTextColor="#888"
                className="flex-1 ml-2 text-base"
              />
            </View>
            <TouchableOpacity onPress={() => setShowSearch(false)}>
              <X size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Popular Searches */}
          <Text className="text-gray-500 text-xs mb-3">POPULAR SEARCHES</Text>

          <ScrollView>
            <View className="flex-row flex-wrap mt-1">
              {popularSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  className="border border-gray-300 px-3 py-2 rounded-md m-1"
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
