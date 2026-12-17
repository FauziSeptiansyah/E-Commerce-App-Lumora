import { View } from "react-native";

import { Picker } from "@/components/ui/picker";
import { citiesOf, PROVINCES } from "@/data/wilayah";
import { useI18n } from "@/i18n";

export type Region = { province: string; city: string; district: string };

/** Provinsi, kota/kabupaten, lalu kecamatan: pilihan berikutnya hanya berisi wilayah di bawah pilihan sebelumnya. */
export function RegionFields({ value, onChange }: { value: Region; onChange: (next: Region) => void }) {
  const { t } = useI18n();
  const cities = citiesOf(value.province);
  const districts = cities.find((c) => c.name === value.city)?.districts ?? [];

  return (
    <View className="gap-4">
      <Picker
        label={t("form.province")}
        value={value.province}
        options={PROVINCES}
        onChange={(province) => onChange({ province, city: "", district: "" })}
      />
      <Picker
        label={t("form.city")}
        value={value.city}
        options={cities.map((c) => c.name)}
        disabled={!value.province}
        onChange={(city) => onChange({ ...value, city, district: "" })}
      />
      <Picker
        label={t("form.district")}
        value={value.district}
        options={districts}
        disabled={!value.city}
        onChange={(district) => onChange({ ...value, district })}
      />
    </View>
  );
}
