// src/screens/auth/VerificationScreen.tsx
import React, { useRef, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  View,
} from "react-native";
import { banner } from "../../data";
import { router } from "expo-router"; // untuk navigasi

export default function VerificationCodeScreen() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < 5) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Banner */}
        <View className="relative">
          <Image
            source={banner[0].image} // ambil dari data
            className="w-full h-48"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border border-black bg-white items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Content */}
        <View className="px-6 mt-12 items-center">
          <Text className="text-lg font-semibold mb-2">
            Input Your Verification Code (OTP)
          </Text>
          <Text className="text-center text-gray-600 mb-8">
            Your verification code (OTP) has been sent via Email to{" "}
            <Text className="font-medium">name@gmail.com</Text>
          </Text>

          {/* OTP Inputs */}
          <View className="flex-row justify-between mb-6 w-full">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                keyboardType="numeric"
                maxLength={1}
                className="border-b border-gray-500 w-10 text-center text-lg"
              />
            ))}
          </View>

          {/* Resend Section */}
          <Text className="text-gray-600 mb-4">
            Haven't received the code?{" "}
            <Text className="font-medium">Resend</Text> in 00:60
          </Text>

          <Text className="text-gray-600 mb-8">
            Wrong Email? Change it <Text className="font-medium">here</Text>
          </Text>

          {/* Continue Button */}
          <TouchableOpacity
            className="bg-black py-3 w-full items-center"
            onPress={() => router.push("../not-found")}
          >
            <Text className="text-white text-base">Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
