import Checkbox from "expo-checkbox";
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
import { ChevronDown } from "lucide-react-native";
import { banner } from "../../data";

export default function CreateAccountScreen() {
  const [isChecked, setChecked] = useState(false);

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
          {/* Logo Circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-black bg-white items-center justify-center">
            <Text className="text-xs font-semibold">LUMORA</Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6 mt-12">
          <Text className="text-xl font-semibold mb-6">
            We love new faces :)
          </Text>

          {/* Inputs */}
          <TextInput
            placeholder="Email"
            className="border border-gray-400 px-4 py-3 mb-4"
            keyboardType="email-address"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder="First name"
            className="border border-gray-400 px-4 py-3 mb-4"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder="Last name"
            className="border border-gray-400 px-4 py-3 mb-4"
            placeholderTextColor="#666"
          />
          <TextInput
            placeholder="Password"
            className="border border-gray-400 px-4 py-3 mb-6"
            secureTextEntry
            placeholderTextColor="#666"
          />

          {/* Date of Birth */}
          <Text className="uppercase font-semibold text-sm">DATE OF BIRTH</Text>
          <Text className="text-xs text-gray-500 mb-2">
            You need to be 17 or over to use LUMORA
          </Text>

          <View className="flex-row gap-2 mb-4">
            {/* Day */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-gray-400 rounded-none px-4 py-3">
              <Text className="text-gray-500">Day</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>

            {/* Month */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-gray-400 rounded-none px-4 py-3">
              <Text className="text-gray-500">Month</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>

            {/* Year */}
            <TouchableOpacity className="flex-1 flex-row items-center justify-between border border-gray-400 rounded-none px-4 py-3">
              <Text className="text-gray-500">Year</Text>
              <ChevronDown size={18} color="black" />
            </TouchableOpacity>
          </View>

          {/* Privacy Policy */}
          <View className="flex-row items-start mb-8 mt-5">
            <Checkbox
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? "#000" : undefined}
              style={{ marginTop: 4 }}
            />
            <Text className="ml-3 text-gray-600 text-sm flex-1">
              I have read and understand the{" "}
              <Text className="underline">Privacy and Cookies Policy</Text>
            </Text>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            className="bg-black py-3 items-center"
            onPress={() => router.push("/auth/verif-code")}
          >
            <Text className="text-white text-base">Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
