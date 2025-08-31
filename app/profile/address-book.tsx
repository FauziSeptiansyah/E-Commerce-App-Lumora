import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronDown } from "lucide-react-native";
import Header from "@/components/ui/HeaderOnlyBack"; // <-- sama kayak yang di Cart & Wishlist

export default function AddressBookScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title="Address Book" />

        <View className="px-6 mt-4">
          {/* Country / Region */}
          <View className="border border-gray-400 px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-gray-800">Indonesia</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* First Name */}
          <TextInput
            placeholder="First name"
            className="border border-gray-400 px-3 py-3 mb-3"
          />

          {/* Last Name */}
          <TextInput
            placeholder="Last name"
            className="border border-gray-400 px-3 py-3 mb-3"
          />

          {/* Mobile Number Phone */}
          <TextInput
            placeholder="Mobile number phone"
            className="border border-gray-400 px-3 py-3 mb-3"
            keyboardType="phone-pad"
          />

          {/* Address */}
          <TextInput
            placeholder="Address"
            className="border border-gray-400 px-3 py-3 mb-3"
          />

          {/* Province */}
          <View className="border border-gray-400 px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-gray-400">Province</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* City */}
          <View className="border border-gray-400 px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-gray-400">City</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* District */}
          <TextInput
            placeholder="District"
            className="border border-gray-400 px-3 py-3 mb-3"
          />

          {/* Postal Code */}
          <TextInput
            placeholder="Postal Code"
            className="border border-gray-400 px-3 py-3 mb-3"
            keyboardType="numeric"
          />

          {/* Info */}
          <Text className="text-xs text-gray-500 mb-6">
            This will be your default shipping address
          </Text>

          {/* Save Changes Button */}
          <TouchableOpacity className="bg-black py-4 mb-10 active:opacity-80">
            <Text className="text-white text-center font-medium">
              SAVE CHANGES
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
