// src/screens/MyAccountScreen.tsx
import { Photo } from "@/components/ui/photo";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bell,
  User,
  Package,
  MapPin,
  TicketPercent,
  HelpCircle,
  LogOut,
  LogIn,
} from "lucide-react-native";
import { banner } from "@/data";
import { router } from "expo-router";
import Header from "@/components/layout/back-header";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "@/features/account/language-switcher";

export default function AccountScreen() {
  const { t } = useI18n();
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <Header title={t("account.profile")} right={<LanguageSwitcher />} />

        {/* Banner */}
        <View className="relative">
          <Photo
            source={banner[0].image}
            className="w-full h-48 border-b border-ink"
            resizeMode="cover"
          />
          {/* Profile circle */}
          <View className="absolute -bottom-10 left-1/2 -ml-10 w-20 h-20 rounded-full border-2 border-ink bg-surface items-center justify-center">
            <Text className="text-lg font-bold">FS</Text>
          </View>
        </View>

        {/* Space untuk profil */}
        <View className="h-12" />

        {/* Menu List */}
        <View className="px-4">
          <MenuItem
            icon={<LogIn size={20} color="black" />}
            label={t("auth.signIn")}
            onPress={() => router.push("/auth/sign-in")}
          />

          <MenuItem icon={<User size={20} />} label={t("account.detailProfile")} onPress={() => router.push("/profile/detail-profile")}/>
          <MenuItem icon={<Package size={20} />} label={t("account.orders")} onPress={() => router.push("../order/my-order")}/>
          <MenuItem icon={<MapPin size={20} />} label={t("account.addresses")} onPress={() => router.push("/profile/address-book")}/>
          <MenuItem
            icon={<TicketPercent size={20} />}
            label={t("account.vouchers")}
            onPress={() => router.push("../gift-card-voucher")}
          />
          <MenuItem icon={<HelpCircle size={20} />} label={t("account.help")} />

          {/* Logout */}
          <TouchableOpacity className="flex-row items-center gap-3 py-4 border-b border-line">
            <LogOut size={20} color="red" />
            <Text className="text-danger">{t("account.logout")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Komponen Menu Item
const MenuItem = ({
  icon,
  label,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
}) => (
  <TouchableOpacity
    className="flex-row items-center gap-3 py-4 border-b border-line"
    onPress={onPress}
  >
    {icon}
    <Text className="text-base">{label}</Text>
  </TouchableOpacity>
);
