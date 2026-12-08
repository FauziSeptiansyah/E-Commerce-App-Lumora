import { Text, View } from "react-native";

import type { vouchers } from "@/data";
import { useI18n } from "@/i18n";
import { formatDate } from "@/lib/format";

/** Ticket shape: details on the left, discount on the right, notched at the tear line. */
export function VoucherCard({ voucher }: { voucher: (typeof vouchers)[number] }) {
  const { t, locale } = useI18n();

  return (
    <View className="flex-row overflow-hidden rounded-2xl bg-ink">
      <View className="flex-1 gap-2 p-4">
        <Text className="text-xs text-canvas/70">{t("voucher.useBy", { date: formatDate(voucher.validUntil, locale) })}</Text>
        <Text className="text-sm text-canvas">{voucher.title[locale]}</Text>
        <View className="self-start rounded-lg bg-canvas px-3 py-1">
          <Text className="text-xs font-semibold tracking-widest text-ink" selectable>{voucher.code}</Text>
        </View>
      </View>

      <View className="w-px border-l border-dashed border-canvas/40">
        <View className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-canvas" />
        <View className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-canvas" />
      </View>

      <View className="w-28 items-center justify-center p-3">
        <Text className="text-xs text-canvas">{t("voucher.upTo")}</Text>
        <Text className="font-serif text-4xl text-canvas">{voucher.percentOff}%</Text>
        <Text className="text-xs tracking-widest text-canvas">{t("voucher.off")}</Text>
      </View>
    </View>
  );
}
