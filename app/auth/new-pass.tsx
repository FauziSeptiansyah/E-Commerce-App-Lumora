// src/screens/auth/NewPasswordScreen.tsx
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { banner } from "../../data";

export default function NewPasswordScreen() {
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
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
          <Text className="text-lg font-semibold mb-1">New Password</Text>
          <Text className="text-sm text-gray-600 mb-6">
            Enter the new password you want to use
          </Text>

          {/* Password Input */}
          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            className="border border-gray-400 px-4 py-3 mb-4"
          />

          {/* Repassword Input */}
          <TextInput
            placeholder="Repassword"
            secureTextEntry
            value={repassword}
            onChangeText={setRepassword}
            className="border border-gray-400 px-4 py-3 mb-8"
          />

          {/* Continue Button */}
          <TouchableOpacity className="bg-black py-3 items-center">
            <Text className="text-white text-base">Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
