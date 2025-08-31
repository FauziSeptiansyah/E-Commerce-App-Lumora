import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router"; 
import { banner } from "../../data";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Banner */}
        <View className="relative">
          <Image
            source={banner[0].image}
            className="w-full h-48"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-black bg-white items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Content */}
        <View className="px-6 mt-12">
          <Text className="text-lg font-semibold mb-4">Account Recovery</Text>

          {/* Email Input */}
          <TextInput
            placeholder="Input your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            className="border border-gray-400 px-4 py-3 mb-8"
          />

          {/* Continue Button */}
          <TouchableOpacity className="bg-black py-3 items-center" onPress={() => router.push("/auth/new-pass")}>
            <Text className="text-white text-base">Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

