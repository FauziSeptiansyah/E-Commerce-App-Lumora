
import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { ArrowLeft, Bell, Search, X } from "lucide-react-native";
import { useRouter } from "expo-router";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      {/* HEADER BAR */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
        {/* Kiri: Back + Title */}
        <View className="flex-row items-center">
          <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text className="ml-3 text-lg font-semibold">{title}</Text>
        </View>

        {/* Kanan: Search + Notification */}
        <View className="flex-row space-x-4">
          <TouchableOpacity onPress={() => setShowSearch(true)}>
            <Search size={22} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/notification")}>
            <Bell size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH OVERLAY */}
      {showSearch && (
        <View className="absolute inset-0 bg-white px-4 py-4 z-50">
          {/* Baris Search */}
          <View className="flex-row items-center border-b border-gray-300 pb-2">
            {/* Icon Search */}
            <Search size={20} color="#000" />

            {/* Input */}
            <TextInput
              placeholder="Search for..."
              placeholderTextColor="#888"
              className="flex-1 ml-2 text-base"
              autoFocus
            />

            {/* Tombol Close */}
            <TouchableOpacity onPress={() => setShowSearch(false)}>
              <X size={22} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
}
