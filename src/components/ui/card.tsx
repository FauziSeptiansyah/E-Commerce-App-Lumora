import { Text, View } from "react-native";

import { Button } from "./button";

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <View className={`rounded-2xl border border-line bg-surface p-4 ${className}`}>{children}</View>;
}

/** Label and value pairs, used for order details and summaries. */
export function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <View className="gap-2">
      {rows.map(([label, value]) => (
        <View key={label} className="flex-row justify-between gap-4">
          <Text className="text-sm text-muted">{label}</Text>
          <Text className="flex-1 text-right text-sm text-ink" selectable>{value}</Text>
        </View>
      ))}
    </View>
  );
}

export function EmptyState({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View className="items-center gap-5 rounded-2xl border border-dashed border-line px-6 py-16">
      <Text className="text-center text-sm text-muted">{title}</Text>
      {action && <Button label={action} onPress={onPress} />}
    </View>
  );
}
