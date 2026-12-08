import { useEffect, useState } from "react";
import { Animated, Easing, ScrollView, Text, View } from "react-native";

/** Slow announcement strip; the list is doubled so the loop is seamless. */
export function Ticker({ items }: { items: string[] }) {
  const [half, setHalf] = useState(0);
  const [offset] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!half) return;
    offset.setValue(0);
    const loop = Animated.loop(
      Animated.timing(offset, { toValue: -half, duration: half * 30, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [half, offset]);

  return (
    <View className="bg-ink py-4">
      <ScrollView horizontal scrollEnabled={false} showsHorizontalScrollIndicator={false}>
        <Animated.View
          // className is not applied to Animated.View, so the row is set in style.
          style={{ flexDirection: "row", transform: [{ translateX: offset }] }}
          onLayout={(event) => setHalf(event.nativeEvent.layout.width / 2)}
        >
          {[...items, ...items].map((item, index) => (
            <Text key={index} className="px-5 font-serif text-lg text-canvas">{item}  ✦</Text>
          ))}
        </Animated.View>
      </ScrollView>
    </View>
  );
}
