import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useI18n } from "@/i18n";

/** Kolom kode voucher. Tanpa `onApply` (di keranjang) hanya tampilan; kode diperiksa server saat checkout. */
export function VoucherForm({ onApply, message }: { onApply?: (code: string) => void; message?: string }) {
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
        <Button label={t("voucher.apply")} variant="outline" disabled={!code.trim()} onPress={() => (onApply ? onApply(code.trim()) : setSent(true))} />
      </View>
      {(message ?? (sent ? t("voucher.unavailable") : "")) ? <Text className="text-xs text-muted">{message ?? t("voucher.unavailable")}</Text> : null}
    </View>
  );
}
