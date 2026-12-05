import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronDown } from "lucide-react-native";
import Header from "@/components/layout/back-header";
import { useI18n } from "@/i18n";

export default function AddressBookScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("account.addresses")} />

        <View className="px-6 mt-4">
          {/* Country / Region */}
          <View className="border border-line px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-ink">Indonesia</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* First Name */}
          <TextInput
            placeholder={t("form.firstName")}
            className="border border-line px-3 py-3 mb-3"
          />

          {/* Last Name */}
          <TextInput
            placeholder={t("form.lastName")}
            className="border border-line px-3 py-3 mb-3"
          />

          {/* Mobile Number Phone */}
          <TextInput
            placeholder={t("form.phone")}
            className="border border-line px-3 py-3 mb-3"
            keyboardType="phone-pad"
          />

          {/* Address */}
          <TextInput
            placeholder={t("form.address")}
            className="border border-line px-3 py-3 mb-3"
          />

          {/* Province */}
          <View className="border border-line px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-muted">{t("form.province")}</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* City */}
          <View className="border border-line px-3 py-3 flex-row items-center justify-between mb-3">
            <Text className="text-muted">{t("form.city")}</Text>
            <ChevronDown size={18} color="black" />
          </View>

          {/* District */}
          <TextInput
            placeholder={t("form.district")}
            className="border border-line px-3 py-3 mb-3"
          />

          {/* Postal Code */}
          <TextInput
            placeholder={t("form.postalCode")}
            className="border border-line px-3 py-3 mb-3"
            keyboardType="numeric"
          />

          {/* Info */}
          <Text className="text-xs text-muted mb-6">{t("account.defaultAddress")}</Text>

          {/* Save Changes Button */}
          <TouchableOpacity className="bg-ink py-4 mb-10 active:opacity-80">
            <Text className="text-white text-center font-medium uppercase">{t("account.update")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
