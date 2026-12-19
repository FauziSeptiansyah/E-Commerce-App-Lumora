import { Image } from "expo-image";
import { View } from "react-native";

// Sumber dan lisensi: assets/images/payment/README.md
const LOGOS: Record<string, number> = {
  qris: require("../../../assets/images/payment/qris.png"),
  bca_va: require("../../../assets/images/payment/bca_va.png"),
  mandiri_va: require("../../../assets/images/payment/mandiri_va.png"),
  bni_va: require("../../../assets/images/payment/bni_va.png"),
  bri_va: require("../../../assets/images/payment/bri_va.png"),
  bsi_va: require("../../../assets/images/payment/bsi_va.png"),
  permata_va: require("../../../assets/images/payment/permata_va.png"),
  cimb_va: require("../../../assets/images/payment/cimb_va.png"),
  alfamart: require("../../../assets/images/payment/alfamart.png"),
  indomaret: require("../../../assets/images/payment/indomaret.png"),
};

/** Logo kanal bayar di kotak putih; kanal tanpa logo tidak menampilkan apa-apa. */
export function ChannelLogo({ code }: { code: string }) {
  const source = LOGOS[code];
  if (!source) return null;
  return (
    <View className="rounded-lg bg-white px-2 py-1">
      <Image source={source} style={{ width: 64, height: 28 }} contentFit="contain" />
    </View>
  );
}
