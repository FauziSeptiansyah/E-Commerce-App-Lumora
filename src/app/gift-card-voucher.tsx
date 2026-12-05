import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/layout/back-header";
import VoucherCard from "@/features/order/voucher-card";
import { useI18n } from "@/i18n";

export default function GiftCardVoucherScreen() {
  const { t } = useI18n();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <Header title={t("voucher.title")} />
      <View className="items-center pt-5">
        <VoucherCard />
      </View>
    </SafeAreaView>
  );
}
