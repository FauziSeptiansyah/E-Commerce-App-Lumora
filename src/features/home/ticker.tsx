import { ScrollView, Text, View } from "react-native";

/** Announcement strip without auto-scroll; swipe sideways to read more. */
export function Ticker({ items }: { items: string[] }) {
  return (
    <View className="bg-ink py-4">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {items.map((item, index) => (
          <Text key={index} className="px-5 font-serif text-lg text-canvas">{item}  ✦</Text>
        ))}
      </ScrollView>
    </View>
  );
}
