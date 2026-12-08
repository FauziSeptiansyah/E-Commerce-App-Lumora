import { Text, TouchableOpacity, type TouchableOpacityProps } from "react-native";

const variants = {
  primary: { box: "border border-ink bg-ink", text: "text-canvas" },
  outline: { box: "border border-ink", text: "text-ink" },
  subtle: { box: "border border-line bg-surface", text: "text-ink" },
  light: { box: "bg-surface", text: "text-ink" },
};

type Props = TouchableOpacityProps & { label: string; variant?: keyof typeof variants };

export function Button({ label, variant = "primary", className = "", disabled, ...props }: Props) {
  return (
    <TouchableOpacity
      className={`h-12 items-center justify-center rounded-full px-6 ${variants[variant].box} ${disabled ? "opacity-40" : ""} ${className}`}
      disabled={disabled}
      accessibilityRole="button"
      {...props}
    >
      <Text className={`text-xs font-semibold uppercase tracking-widest ${variants[variant].text}`} numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
