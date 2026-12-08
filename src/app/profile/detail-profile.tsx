import { useState } from "react";
import { Text } from "react-native";

import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { BirthDateFields, NameFields } from "@/features/account/profile-fields";
import { useI18n } from "@/i18n";

export default function DetailProfileScreen() {
  const { t } = useI18n();
  const [saved, setSaved] = useState(false);

  return (
    <Screen title={t("account.detailProfile")}>
      <NameFields />
      <Field label={t("form.email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <Field label={t("form.phone")} keyboardType="phone-pad" autoComplete="tel" />
      <BirthDateFields />
      <Button className="mt-2" label={t("account.update")} onPress={() => setSaved(true)} />
      {saved && <Text className="text-center text-xs text-muted">{t("form.demo")}</Text>}
    </Screen>
  );
}
