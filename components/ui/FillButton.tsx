import React, { useState } from "react";
import { Text, TouchableOpacity } from "react-native";

type ButtonProps = {
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
};

export default function FillButton({
  children,
  onPress,
  className = "",
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      className={`border border-black px-4 py-2 rounded ${
        isPressed ? "bg-black" : "bg-transparent"
      } ${className}`}
    >
      <Text
        className={`text-center font-medium ${
          isPressed ? "text-white" : "text-black"
        }`}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
}
