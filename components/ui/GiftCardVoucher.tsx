import { View, Text, TouchableOpacity } from "react-native";

export default function GiftCardVoucher() {
  return (
    <View className="items-center">
      <View className="relative flex-row w-[350px] min-h-[150px] bg-gray-900 rounded-lg overflow-hidden">
        {/* Gerigi kiri */}
        <View className="absolute left-[-10px] top-0 bottom-0">
          {[2, 32, 62, 92, 122].map((top, i) => (
            <View
              key={i}
              style={{
                position: "absolute",
                top,
                width: 19,
                height: 19,
                backgroundColor: "#fff",
                borderTopRightRadius: 50,
                borderBottomRightRadius: 50,
              }}
            />
          ))}
        </View>

        {/* Garis putus-putus */}
        <View className="absolute top-0 bottom-0 left-1/2 border-l-2 border-dashed border-white" />

        {/* Konten kiri */}
        <View className="flex-1 p-3">
          <Text className="text-xs text-white">Use by</Text>
          <Text className="text-sm font-bold text-white">
            20 JANUARY 2025
          </Text>
          <Text className="text-[10px] text-white mt-1">
            Enjoy free delivery on your first purchase!
          </Text>
          <View className="flex-row items-center mt-2">
            <View className="bg-white px-2 py-1 rounded">
              <Text className="text-xs text-black font-mono">DV-F140</Text>
            </View>
            <TouchableOpacity className="ml-2 bg-gray-700 px-3 py-1 rounded">
              <Text className="text-xs text-white">DETAIL</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Konten kanan */}
        <View className="flex-1 items-center justify-center px-3 border-l border-gray-700">
          <Text className="text-xs text-white">Up to</Text>
          <Text className="text-xl font-bold text-white">25 % OFF</Text>
          <Text className="text-[10px] text-white text-center mt-1 leading-4">
            DELIVERY DISCOUNT {"\n"} VOUCHER
          </Text>
        </View>
      </View>
    </View>
  );
}
