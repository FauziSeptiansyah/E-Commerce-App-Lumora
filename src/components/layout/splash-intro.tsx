import { useEffect, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";

const LETTERS = [..."LUMORA"];

/** Brand intro shown once per app launch, like the website's splash. Tap to skip. */
export function SplashIntro() {
  const [visible, setVisible] = useState(true);
  const { height } = useWindowDimensions();
  const [letters] = useState(() => LETTERS.map(() => new Animated.Value(0)));
  const [curtain] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const intro = Animated.sequence([
      Animated.stagger(80, letters.map((value) => Animated.timing(value, { toValue: 1, duration: 600, useNativeDriver: true }))),
      Animated.delay(500),
      Animated.timing(curtain, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]);
    intro.start(({ finished }) => finished && setVisible(false));
    return () => intro.stop();
  }, [letters, curtain]);

  if (!visible) return null;

  const lift = curtain.interpolate({ inputRange: [0, 1], outputRange: [0, -height] });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: lift }], zIndex: 100 }]}>
      <Pressable className="flex-1 items-center justify-center bg-canvas" onPress={() => setVisible(false)}>
        <View className="flex-row">
          {LETTERS.map((letter, index) => (
            <Animated.View
              key={index}
              style={{
                opacity: letters[index],
                transform: [{ translateY: letters[index].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
              }}
            >
              <Text className="mx-1.5 font-serif text-5xl text-ink">{letter}</Text>
            </Animated.View>
          ))}
        </View>
        <View className="mt-5 h-px w-40 bg-accent" />
      </Pressable>
    </Animated.View>
  );
}
