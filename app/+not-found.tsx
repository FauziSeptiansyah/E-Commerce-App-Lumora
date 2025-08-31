// app/+not-found.tsx
import { router } from "expo-router";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { TriangleAlert } from "lucide-react-native";

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        {/* Icon */}
        <TriangleAlert size={80} color="black" />

        {/* Title */}
        <Text className="mt-6 text-2xl font-bold text-center text-black">
          Oops! Page Not Found
        </Text>

        {/* Subtitle */}
        <Text className="mt-2 text-center text-gray-600">
          The page you are looking for doesn’t exist or has been moved.
        </Text>

        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/home")}
          className="mt-6 px-6 py-3 bg-black rounded-lg active:opacity-80"
        >
          <Text className="text-white font-medium">Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
