// components/HeaderBack.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

type HeaderBackProps = {
  title: string; // biar bisa dipakai di berbagai halaman dengan judul berbeda
};

export default function HeaderOnlyBack({ title }: HeaderBackProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center gap-3 px-4 py-3 border-b border-gray-200 bg-white">
      {/* Tombol Back */}
      <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
        <ArrowLeft size={20} color="black" />
      </TouchableOpacity>

      {/* Judul */}
      <Text className="text-lg font-semibold">{title}</Text>
    </View>
  );
}
