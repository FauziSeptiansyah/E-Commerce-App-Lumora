import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useI18n } from "@/i18n";

export function VoucherForm() {
  const { t } = useI18n();
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <View className="gap-2">
      <View className="flex-row items-end gap-2">
        <Field
          className="flex-1"
          label={t("voucher.code")}
          placeholder={t("voucher.placeholder")}
          autoCapitalize="characters"
          value={code}
          onChangeText={(value) => {
            setCode(value);
            setSent(false);
          }}
        />
        <Button label={t("voucher.apply")} variant="outline" disabled={!code.trim()} onPress={() => setSent(true)} />
      </View>
      {sent && <Text className="text-xs text-muted">{t("voucher.unavailable")}</Text>}
    </View>
  );
}
