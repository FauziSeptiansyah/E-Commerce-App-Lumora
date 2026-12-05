import { Text, TouchableOpacity, type TouchableOpacityProps } from "react-native";

const variants = {
  primary: { box: "bg-ink", text: "text-canvas" },
  outline: { box: "border border-ink", text: "text-ink" },
  light: { box: "bg-surface", text: "text-ink" },
};

type Props = TouchableOpacityProps & { label: string; variant?: keyof typeof variants };

export function Button({ label, variant = "primary", className = "", ...props }: Props) {
  return (
    <TouchableOpacity className={`h-12 items-center justify-center px-8 ${variants[variant].box} ${className}`} {...props}>
      <Text className={`text-xs font-semibold uppercase tracking-widest ${variants[variant].text}`}>{label}</Text>
    </TouchableOpacity>
  );
}
