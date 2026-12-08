import { Text, TextInput, type TextInputProps, View } from "react-native";

export function Field({ label, hint, className = "", ...props }: TextInputProps & { label: string; hint?: string }) {
  return (
    <View className={`gap-1.5 ${className}`}>
      <Text className="text-xs font-semibold text-ink">{label}</Text>
      <TextInput
        className="h-12 rounded-xl border border-line bg-surface px-4 text-base text-ink"
        placeholderTextColor="#6f6a62"
        accessibilityLabel={label}
        {...props}
      />
      {hint && <Text className="text-xs text-muted">{hint}</Text>}
    </View>
  );
}
