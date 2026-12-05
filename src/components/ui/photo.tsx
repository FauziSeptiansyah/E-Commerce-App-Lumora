import { Image, type ImageProps, type StyleProp, View, type ViewStyle } from "react-native";

type Props = Pick<ImageProps, "source" | "resizeMode"> & {
  /** Sizes the frame, e.g. "w-full aspect-[3/4]". */
  className?: string;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

/**
 * Image inside a sized frame. On web, react-native-web applies the file's own
 * dimensions to <Image>, which overrides size classes, so the frame is sized instead.
 */
export function Photo({ source, resizeMode = "cover", className = "", style, children }: Props) {
  return (
    <View className={`overflow-hidden ${className}`} style={style}>
      <Image
        source={source}
        resizeMode={resizeMode}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      />
      {children}
    </View>
  );
}
