import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useI18n } from "@/i18n";

/** Kolom kode voucher di checkout; kode diperiksa server lewat quote. */
export function VoucherForm({ onApply, message, initialCode = "" }: { onApply: (code: string) => void; message?: string; initialCode?: string }) {
  const { t } = useI18n();
  const [code, setCode] = useState(initialCode);

  return (
    <View className="gap-2">
      <View className="flex-row items-end gap-2">
        <Field
          className="flex-1"
          label={t("voucher.code")}
          placeholder={t("voucher.placeholder")}
          autoCapitalize="characters"
          value={code}
          onChangeText={setCode}
        />
        <Button label={t("voucher.apply")} variant="outline" disabled={!code.trim()} onPress={() => onApply(code.trim())} />
      </View>
      {message ? <Text className="text-xs text-muted">{message}</Text> : null}
    </View>
  );
}
