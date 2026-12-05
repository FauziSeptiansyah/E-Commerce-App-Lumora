import { View, Text, TouchableOpacity } from "react-native";
import { useI18n } from "@/i18n";
import { formatDate } from "@/lib/format";

export default function GiftCardVoucher() {
  const { t, locale } = useI18n();
  return (
    <View className="items-center">
      <View className="relative flex-row w-[350px] min-h-[150px] bg-gray-900 rounded-lg overflow-hidden">
        {/* Gerigi kiri */}
        <View className="absolute left-[-10px] top-0 bottom-0">
          {[2, 32, 62, 92, 122].map((top, i) => (
            <View
              key={i}
              style={{
                position: "absolute",
                top,
                width: 19,
                height: 19,
                backgroundColor: "#fff",
                borderTopRightRadius: 50,
                borderBottomRightRadius: 50,
              }}
            />
          ))}
        </View>

        {/* Garis putus-putus */}
        <View className="absolute top-0 bottom-0 left-1/2 border-l-2 border-dashed border-white" />

        {/* Konten kiri */}
        <View className="flex-1 p-3">
          <Text className="text-xs text-white">{t("voucher.useBy", { date: "" })}</Text>
          <Text className="text-sm font-bold text-white uppercase">
            {formatDate("2025-01-20", locale)}
          </Text>
          <Text className="text-[10px] text-white mt-1">{t("voucher.freeDelivery")}</Text>
          <View className="flex-row items-center mt-2">
            <View className="bg-white px-2 py-1 rounded">
              <Text className="text-xs text-ink font-mono">DV-F140</Text>
            </View>
            <TouchableOpacity className="ml-2 bg-gray-700 px-3 py-1 rounded">
              <Text className="text-xs text-white uppercase">{t("voucher.detail")}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Konten kanan */}
        <View className="flex-1 items-center justify-center px-3 border-l border-line">
          <Text className="text-xs text-white">{t("voucher.upTo")}</Text>
          <Text className="text-xl font-bold text-white">25 % {t("voucher.off")}</Text>
          <Text className="text-[10px] text-white text-center mt-1 leading-4">
            {t("voucher.deliveryVoucher")}
          </Text>
        </View>
      </View>
    </View>
  );
}
