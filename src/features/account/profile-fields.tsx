import { Text, View } from "react-native";

import { Field } from "@/components/ui/field";
import { useI18n } from "@/i18n";

type Pair = { first: string; last: string; onChange: (key: "first" | "last", value: string) => void };

export function NameFields({ values }: { values?: Pair }) {
  const { t } = useI18n();
  return (
    <View className="flex-row gap-3">
      <Field className="flex-1" label={t("form.firstName")} autoComplete="given-name" value={values?.first} onChangeText={values && ((v) => values.onChange("first", v))} />
      <Field className="flex-1" label={t("form.lastName")} autoComplete="family-name" value={values?.last} onChangeText={values && ((v) => values.onChange("last", v))} />
    </View>
  );
}

export type Birth = { day: string; month: string; year: string };

/** Tanggal lahir "YYYY-MM-DD" dari tiga kolom; null bila kosong, undefined bila tidak valid. */
export function birthToIso({ day, month, year }: Birth): string | null | undefined {
  if (!day && !month && !year) return null;
  const iso = `${year.padStart(4, "0")}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const date = new Date(`${iso}T00:00:00Z`);
  return year.length === 4 && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : undefined;
}

export const birthFromIso = (iso: string | null | undefined): Birth => {
  const [year = "", month = "", day = ""] = iso ? iso.split("-") : [];
  return { day, month, year };
};

export function BirthDateFields({ values, onChange }: { values?: Birth; onChange?: (key: keyof Birth, value: string) => void }) {
  const { t } = useI18n();
  const bind = (key: keyof Birth) => (values && onChange ? { value: values[key], onChangeText: (v: string) => onChange(key, v) } : {});
  return (
    <View className="gap-1.5">
      <View className="flex-row gap-3">
        <Field className="flex-1" label={t("form.day")} keyboardType="number-pad" maxLength={2} placeholder="DD" {...bind("day")} />
        <Field className="flex-1" label={t("form.month")} keyboardType="number-pad" maxLength={2} placeholder="MM" {...bind("month")} />
        <Field className="flex-1" label={t("form.year")} keyboardType="number-pad" maxLength={4} placeholder="YYYY" {...bind("year")} />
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
