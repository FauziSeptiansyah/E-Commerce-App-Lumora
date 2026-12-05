import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

type HeaderBackProps = {
  title: string;
  right?: React.ReactNode;
};

export default function HeaderOnlyBack({ title, right }: HeaderBackProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center gap-3 px-4 py-3 border-b border-line bg-surface">
      {/* Tombol Back */}
      <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
        <ArrowLeft size={20} color="black" />
      </TouchableOpacity>

      {/* Judul */}
      <Text className="font-serif text-2xl text-ink">{title}</Text>

      {right && <View className="ml-auto">{right}</View>}
    </View>
  );
}
