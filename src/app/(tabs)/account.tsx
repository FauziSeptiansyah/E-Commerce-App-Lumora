import { router } from "expo-router";
import { ChevronRight, CircleHelp, FileText, Gift, Info, LogOut, MapPin, Package, Shield, Store, User } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LanguageSwitcher } from "@/features/account/language-switcher";
import { useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";

export default function AccountScreen() {
  const { t } = useI18n();
  const { profile, token, signOut } = useSession();

  const links = [
    { label: t("account.detailProfile"), Icon: User, onPress: () => router.push("/profile/detail-profile") },
    { label: t("account.orders"), Icon: Package, onPress: () => router.push("/order/my-order") },
    { label: t("account.addresses"), Icon: MapPin, onPress: () => router.push("/profile/address-book") },
    { label: t("account.vouchers"), Icon: Gift, onPress: () => router.push("/gift-card-voucher") },
    { label: t("account.help"), Icon: CircleHelp, onPress: () => router.push("/profile/support") },
  ];

  const info = [
    { label: t("account.about"), Icon: Info, onPress: () => router.push("/page-content?slug=about") },
    { label: t("stores.title"), Icon: Store, onPress: () => router.push("/stores") },
    { label: t("account.privacy"), Icon: Shield, onPress: () => router.push("/page-content?slug=privacy-policy") },
    { label: t("account.terms"), Icon: FileText, onPress: () => router.push("/page-content?slug=terms-of-service") },
  ];

  return (
    <Screen tab title={t("account.profile")} right={<LanguageSwitcher />}>
      <View className="gap-1 py-2">
        <Text className="font-serif text-4xl text-ink">{profile ? t("session.hello", { name: profile.firstName }) : t("account.greeting")}</Text>
        <Text className="text-sm text-muted">{t("account.subtitle")}</Text>
      </View>

      {!token && (
        <View className="flex-row gap-3">
          <Button className="flex-1" label={t("auth.signIn")} onPress={() => router.push("/auth/sign-in")} />
          <Button className="flex-1" label={t("auth.signUp")} variant="outline" onPress={() => router.push("/auth/sign-up")} />
        </View>
      )}

      <Card className="py-0">
        {links.map(({ label, Icon, onPress }, index) => (
          <TouchableOpacity key={label} className={`flex-row items-center gap-3 py-4 ${index ? "border-t border-line" : ""}`} onPress={onPress}>
            <Icon size={18} color="#141414" />
            <Text className="flex-1 text-sm text-ink">{label}</Text>
            <ChevronRight size={18} color="#6f6a62" />
          </TouchableOpacity>
        ))}
      </Card>

      <Card className="py-0">
        {info.map(({ label, Icon, onPress }, index) => (
          <TouchableOpacity key={label} className={`flex-row items-center gap-3 py-4 ${index ? "border-t border-line" : ""}`} onPress={onPress}>
            <Icon size={18} color="#141414" />
            <Text className="flex-1 text-sm text-ink">{label}</Text>
            <ChevronRight size={18} color="#6f6a62" />
          </TouchableOpacity>
        ))}
      </Card>

      {token && (
        <TouchableOpacity className="flex-row items-center justify-center gap-2 py-3" onPress={() => void signOut()}>
          <LogOut size={16} color="#a8322d" />
          <Text className="text-sm text-danger">{t("account.logout")}</Text>
        </TouchableOpacity>
      )}
    </Screen>
  );
}
