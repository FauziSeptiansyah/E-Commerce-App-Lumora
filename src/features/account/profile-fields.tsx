import { Text, View } from "react-native";

import { Field } from "@/components/ui/field";
import { useI18n } from "@/i18n";

export function NameFields() {
  const { t } = useI18n();
  return (
    <View className="flex-row gap-3">
      <Field className="flex-1" label={t("form.firstName")} autoComplete="given-name" />
      <Field className="flex-1" label={t("form.lastName")} autoComplete="family-name" />
    </View>
  );
}

export function BirthDateFields() {
  const { t } = useI18n();
  return (
    <View className="gap-1.5">
      <View className="flex-row gap-3">
        <Field className="flex-1" label={t("form.day")} keyboardType="number-pad" maxLength={2} placeholder="DD" />
        <Field className="flex-1" label={t("form.month")} keyboardType="number-pad" maxLength={2} placeholder="MM" />
        <Field className="flex-1" label={t("form.year")} keyboardType="number-pad" maxLength={4} placeholder="YYYY" />
      </View>
      <Text className="text-xs text-muted">{t("form.ageHint", { age: 17 })}</Text>
    </View>
  );
}

export function AddressFields() {
  const { t } = useI18n();
  return (
    <>
      <NameFields />
      <Field label={t("form.phone")} keyboardType="phone-pad" autoComplete="tel" />
      <Field label={t("form.address")} autoComplete="street-address" />
      <View className="flex-row gap-3">
        <Field className="flex-1" label={t("form.province")} />
        <Field className="flex-1" label={t("form.city")} />
      </View>
      <View className="flex-row gap-3">
        <Field className="flex-1" label={t("form.district")} />
        <Field className="flex-1" label={t("form.postalCode")} keyboardType="number-pad" maxLength={5} />
      </View>
    </>
  );
}
