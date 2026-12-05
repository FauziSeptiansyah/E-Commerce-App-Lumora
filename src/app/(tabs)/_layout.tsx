import { Tabs } from "expo-router";
import { Heart, House, ShoppingBag, User } from "lucide-react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useI18n } from "@/i18n";

const tabs = [
  { name: "home", label: "nav.home", Icon: House },
  { name: "cart", label: "nav.cart", Icon: ShoppingBag },
  { name: "wishlist", label: "nav.wishlist", Icon: Heart },
  { name: "account", label: "nav.account", Icon: User },
] as const;

export default function TabLayout() {
  const { t } = useI18n();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1c1a17",
        tabBarInactiveTintColor: "#6f6a62",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e5e1da",
          height: 64 + bottom,
          paddingTop: 6,
          paddingBottom: 8 + bottom,
        },
        tabBarLabelStyle: { fontSize: 10 },
      }}
    >
      {tabs.map(({ name, label, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{ title: t(label), tabBarIcon: ({ color }) => <Icon size={20} color={color} /> }}
        />
      ))}
    </Tabs>
  );
}
