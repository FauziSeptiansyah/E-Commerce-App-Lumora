import { useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { AddressFields } from "@/features/account/profile-fields";
import { useI18n } from "@/i18n";

export default function AddressBookScreen() {
  const { t } = useI18n();
  const [saved, setSaved] = useState(false);

  return (
    <Screen title={t("account.addresses")}>
      <AddressFields />
      <Text className="text-xs text-muted">{t("account.defaultAddress")}</Text>
      <Button label={t("account.update")} onPress={() => setSaved(true)} />
      {saved && <Text className="text-center text-xs text-muted">{t("form.demo")}</Text>}
    </Screen>
  );
}
