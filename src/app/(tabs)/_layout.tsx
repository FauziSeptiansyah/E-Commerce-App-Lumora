import { Tabs } from "expo-router";
import { Heart, House, LayoutGrid, ShoppingBag, User } from "lucide-react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/features/cart/store";
import { useI18n } from "@/i18n";

const tabs = [
  { name: "home", label: "nav.home", Icon: House },
  { name: "shop", label: "nav.shop", Icon: LayoutGrid },
  { name: "wishlist", label: "nav.wishlist", Icon: Heart },
  { name: "cart", label: "nav.cart", Icon: ShoppingBag },
  { name: "account", label: "nav.account", Icon: User },
] as const;

export default function TabLayout() {
  const { t } = useI18n();
  const { bottom } = useSafeAreaInsets();
  const count = useCart((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#141414",
        tabBarInactiveTintColor: "#6f6a62",
        tabBarStyle: {
          backgroundColor: "#f4f2ee",
          borderTopColor: "#dedbd5",
          height: 68 + bottom,
          paddingTop: 4,
          paddingBottom: 4 + bottom,
        },
        tabBarLabelStyle: { fontSize: 10, lineHeight: 16 },
      }}
    >
      {tabs.map(({ name, label, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title: t(label),
            tabBarIcon: ({ color }) => <Icon size={20} color={color} />,
            tabBarBadge: name === "cart" && count > 0 ? count : undefined,
            tabBarBadgeStyle: { backgroundColor: "#141414", color: "#f4f2ee", fontSize: 10 },
          }}
        />
      ))}
    </Tabs>
  );
}
