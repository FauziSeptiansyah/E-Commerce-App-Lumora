import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
import { BlurView } from "expo-blur";
import { Home, ShoppingBag, Heart, User } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarBackground: () => (
          <BlurView
            intensity={50}
            tint="light"
            className="flex-1 rounded-full bg-white/50" // liquid glass
          />
        ),
        tabBarStyle: {
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 20,
          height: 70,
          borderRadius: 9999,
          backgroundColor: "rgba(245,245,245,0.6)",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.3)",
        },
        tabBarItemStyle: {
          marginVertical: 8,
        },
        tabBarIcon: ({ focused }) => {
          let IconComponent = Home;
          if (route.name === "cart") IconComponent = ShoppingBag;
          if (route.name === "wishlist") IconComponent = Heart;
          if (route.name === "account") IconComponent = User;

          return (
            <View
              className={`items-center justify-center rounded-full w-12 h-12 transition-all duration-300 ${
                focused ? "bg-black/75" : "bg-transparent"
              }`}
            >
              <IconComponent
                size={focused ? 26 : 22}
                color={focused ? "#f5f5f5" : "#000"}
                strokeWidth={2}
              />
            </View>
          );
        },
      })}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="wishlist" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}
