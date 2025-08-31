import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ChevronLeft, ChevronDown } from "lucide-react-native";
import Header from "@/components/ui/HeaderOnlyBack";

export default function DetailProfileScreen() {
  const router = useRouter();

  // State form
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="DETAIL PROFILE" />

        {/* Form */}
        <View className="px-6 mt-4">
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

          {/* Sign Up Button */}
          <TouchableOpacity className="bg-black py-3 items-center">
            <Text className="text-white text-base">Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
