import { Bell, Gift, Megaphone, ShoppingCart, Sparkles, Truck } from "lucide-react-native";
import { Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n";

const notifications = [
  {
    id: "1",
    key: "flashSale" as const,
    icon: Bell,
    days: 3,
  },
  {
    id: "2",
    key: "shipped" as const,
    icon: Truck,
    days: 3,
  },
  {
    id: "3",
    key: "voucher" as const,
    icon: Gift,
    days: 3,
  },
  {
    id: "4",
    key: "cart" as const,
    icon: ShoppingCart,
    days: 3,
  },
  {
    id: "5",
    key: "event" as const,
    icon: Megaphone,
    days: 3,
  },
  {
    id: "6",
    key: "collection" as const,
    icon: Sparkles,
    days: 3,
  },
];

export default function NotificationScreen() {
  const { t } = useI18n();
  return (
    <Screen title={t("notification.title")} right={<View />}>
      {notifications.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.id} className="flex-row gap-3">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-sand">
              <Icon size={20} color="#141414" />
            </View>
            <View className="flex-1 gap-1">
              <View className="flex-row justify-between gap-2">
                <Text className="flex-1 text-sm font-semibold text-ink">{t(`notification.${item.key}.title`)}</Text>
                <Text className="text-[11px] text-muted">{t("notification.ago", { days: item.days })}</Text>
              </View>
              <Text className="text-sm text-muted">{t(`notification.${item.key}.message`)}</Text>
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
