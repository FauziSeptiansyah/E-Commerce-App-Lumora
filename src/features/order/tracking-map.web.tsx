import { createElement } from "react";
import { View } from "react-native";

// react-native-webview tidak mendukung web; di sana cukup iframe.
export function TrackingMap({ html }: { html: string }) {
  return (
    <View className="h-72 overflow-hidden rounded-2xl border border-line">
      {createElement("iframe", { srcDoc: html, title: "map", style: { border: 0, width: "100%", height: "100%" } })}
    </View>
  );
}
