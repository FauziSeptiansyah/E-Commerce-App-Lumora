import { ChevronDown, ChevronRight } from "lucide-react-native";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export function Accordion({ items }: { items: { title: string; content: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <View>
      {items.map((item, index) => {
        const open = index === openIndex;
        const Chevron = open ? ChevronDown : ChevronRight;

        return (
          <View key={item.title} className="border-b border-line">
            <TouchableOpacity
              className="flex-row items-center justify-between py-4"
              onPress={() => setOpenIndex(open ? null : index)}
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
            >
              <Text className="text-sm font-semibold text-ink">{item.title}</Text>
              <Chevron size={20} color="#1c1a17" strokeWidth={1.25} />
            </TouchableOpacity>
            {open && <Text className="pb-4 text-sm leading-6 text-muted">{item.content}</Text>}
          </View>
        );
      })}
    </View>
  );
}
