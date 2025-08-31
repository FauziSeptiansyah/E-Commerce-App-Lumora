// src/screens/auth/LoginScreen.tsx
import React from "react";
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

export default function SignInScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>
        {/* Banner */}
        <View className="relative">
          <Image
            source={banner[0].image} // ambil dari data
            className="w-full h-48"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-black bg-white items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6 mt-12">
          <Text className="text-xl font-semibold">Hi friend!</Text>
          <Text className="text-gray-500 mb-6">
            Enter your email and password to sign in
          </Text>

          {/* Email Input */}
          <TextInput
            placeholder="Email"
            className="border border-gray-400 rounded-none px-4 py-3 mb-4"
            keyboardType="email-address"
          />

          {/* Password Input */}
          <TextInput
            placeholder="Password"
            className="border border-gray-400 rounded-none px-4 py-3 mb-2"
            secureTextEntry
          />

          {/* Forgot Password */}
          <TouchableOpacity className="mb-6">
            <Text className="text-sm text-gray-500">
              Forgot password?{" "}
              <Text
                className="text-black underline font-medium"
                onPress={() => router.push("/auth/forgot-pass")}
              >
                Click Here
              </Text>
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity className="bg-black py-3 items-center mb-8">
            <Text className="text-white text-base">Sign in</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-8">
            <View className="flex-1 h-[1px] bg-gray-300" />
            <Text className="mx-2 text-gray-400">Or</Text>
            <View className="flex-1 h-[1px] bg-gray-300" />
          </View>

          {/* New User */}
          <Text className="text-lg font-semibold text-center mb-2">
            New User
          </Text>
          <Text className="text-gray-500 text-center mb-6">
            Not yet part of Lumora? Register here to join us.{"\n"}
            Fill in your details and enjoy an elegant, seamless shopping
            experience with Lumora.
          </Text>

          {/* Create Account Button */}
          <TouchableOpacity className="bg-black py-3 items-center">
            <Text
              className="text-white text-base"
              onPress={() => router.push("/auth/sign-up")}
            >
              CREATE AN ACCOUNT
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
