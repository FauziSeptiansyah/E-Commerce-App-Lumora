import React from "react";
import { Text, TouchableOpacity } from "react-native";

type ButtonProps = {
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
};

export default function OutlineButton({
  children,
  onPress,
  className = "",
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7} // efek transparansi saat ditekan
      className={`bg-black border border-black px-4 py-2 rounded ${className}`}
    >
      <Text className="text-white text-center font-medium">
        {children}
      </Text>
    </TouchableOpacity>
  );
}
