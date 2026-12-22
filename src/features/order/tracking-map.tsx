import { Linking, View } from "react-native";
import { WebView } from "react-native-webview";

import { MAP_BASE_URL } from "./tracking-map-html";

export function TrackingMap({ html }: { html: string }) {
  return (
    <View className="h-72 overflow-hidden rounded-2xl border border-line">
      <WebView
        source={{ html, baseUrl: MAP_BASE_URL }}
        nestedScrollEnabled
        // Tautan atribusi dibuka di browser, bukan menggantikan peta.
        onShouldStartLoadWithRequest={({ url }) => {
          if (!url.startsWith("https://www.openstreetmap.org")) return true;
          void Linking.openURL(url);
          return false;
        }}
      />
    </View>
  );
}
