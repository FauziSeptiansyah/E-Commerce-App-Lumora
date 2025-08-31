// src/screens/CollectionScreen.tsx
import React from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Bell } from "lucide-react-native";
import { collection } from "../../data";

export default function CollectionScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <View className="flex-row justify-between items-center px-4 py-3 border-b border-gray-200">
          <Text className="text-lg font-bold uppercase tracking-wider">
            Collection
          </Text>
          <TouchableOpacity>
            <Bell size={22} color="#000" />
          </TouchableOpacity>
        </View>

        {/* List Collection */}
        {collection.map((item) => (
          <TouchableOpacity key={item.id} activeOpacity={0.8} className="mb-2">
            <ImageBackground
              source={item.image}
              resizeMode="cover"
              className="w-full h-28 justify-end px-4 py-2"
            >
              <Text className="text-xl font-semibold text-black">
                {item.title}
              </Text>
            </ImageBackground>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
