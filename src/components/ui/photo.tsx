import { Image, type ImageSource } from "expo-image";
import { type ImageSourcePropType, type StyleProp, View, type ViewStyle } from "react-native";

type Props = {
  source: ImageSourcePropType;
  resizeMode?: "cover" | "contain" | "stretch" | "center";
  /** Sizes the frame, e.g. "w-full aspect-[3/4]". */
  className?: string;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

const fit = { cover: "cover", contain: "contain", stretch: "fill", center: "none" } as const;

/**
 * Image inside a sized frame. expo-image decodes the file down to the frame's size, so large
 * photos from the API do not fill memory; it also caches them on disk between launches.
 */
export function Photo({ source, resizeMode = "cover", className = "", style, children }: Props) {
  return (
    <View className={`overflow-hidden ${className}`} style={style}>
      <Image
        source={source as ImageSource}
        contentFit={fit[resizeMode]}
        cachePolicy="memory-disk"
        transition={0}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      />
      {children}
    </View>
  );
}
