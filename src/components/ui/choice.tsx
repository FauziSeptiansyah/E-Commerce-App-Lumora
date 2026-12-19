import type { ReactNode } from "react";
import { Text, TouchableOpacity, View } from "react-native";

/** Daftar pilihan tunggal (pengganti dropdown): satu baris per opsi, yang terpilih diberi garis tebal. */
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string; hint?: string; disabled?: boolean; accessory?: ReactNode }[]; value: T | ""; onChange: (value: T) => void }) {
  return (
    <View className="gap-2">
      <Text className="text-xs font-semibold text-ink">{label}</Text>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <TouchableOpacity
            key={option.value}
            className={`rounded-xl border px-4 py-3 ${selected ? "border-ink bg-surface" : "border-line"} ${option.disabled ? "opacity-50" : ""}`}
            onPress={() => onChange(option.value)}
            disabled={option.disabled}
            accessibilityRole="radio"
            accessibilityState={{ selected, disabled: option.disabled }}
          >
            <View className="flex-row items-center gap-3">
              <View className="flex-1">
                <Text className={`text-sm ${selected ? "font-semibold text-ink" : "text-ink"}`}>{option.label}</Text>
                {option.hint ? <Text className="mt-0.5 text-xs text-muted">{option.hint}</Text> : null}
              </View>
              {option.accessory}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
