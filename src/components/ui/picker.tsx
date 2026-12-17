import { Check, ChevronDown, Search, X } from "lucide-react-native";
import { useState } from "react";
import { FlatList, Modal, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { useI18n } from "@/i18n";

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

// The row's border already shows focus, so the browser's outline is removed on web.
const noOutline = Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : null;

/** Pilihan dari daftar panjang: kolom yang membuka daftar layar penuh dengan pencarian. */
export function Picker({ label, value, options, onChange, disabled, className = "" }: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Nilai lama yang tidak ada di daftar tetap tampil, supaya alamat yang sudah tersimpan tidak hilang.
  const known = !value || options.includes(value);
  const all = known ? options : [value, ...options];
  const needle = query.trim().toLowerCase();
  const shown = needle ? all.filter((name) => name.toLowerCase().includes(needle)) : all;

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  return (
    <View className={`gap-1.5 ${className}`}>
      <Text className="text-xs font-semibold text-ink">{label}</Text>
      <TouchableOpacity
        className={`h-12 flex-row items-center justify-between rounded-xl border bg-surface px-4 ${known ? "border-line" : "border-danger"} ${disabled ? "opacity-40" : ""}`}
        disabled={disabled}
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text className={`flex-1 text-base ${value ? "text-ink" : "text-muted"}`} numberOfLines={1}>{value || t("form.select")}</Text>
        <ChevronDown size={18} color="#6f6a62" />
      </TouchableOpacity>
      {!known && <Text className="text-xs text-danger">{t("form.notStandard")}</Text>}

      <Modal visible={open} animationType="slide" onRequestClose={close}>
        <SafeAreaProvider>
          <SafeAreaView className="flex-1 bg-canvas">
            <View className="flex-row items-center gap-3 p-3">
              <View className="h-12 flex-1 flex-row items-center rounded-full border border-line bg-surface pl-4 pr-2">
                <Search size={18} color="#6f6a62" />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder={`${t("form.search")} ${label.toLowerCase()}`}
                  placeholderTextColor="#6f6a62"
                  autoFocus
                  className="h-full flex-1 px-3 text-base text-ink"
                  style={noOutline}
                />
              </View>
              <TouchableOpacity onPress={close} accessibilityRole="button" accessibilityLabel={t("form.close")}>
                <X size={24} color="#141414" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={shown}
              keyExtractor={(name) => name}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={<Text className="p-6 text-center text-sm text-muted">{t("form.noResults")}</Text>}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="flex-row items-center justify-between border-b border-line px-4 py-4"
                  onPress={() => {
                    onChange(item);
                    close();
                  }}
                >
                  <Text className={`text-base ${item === value ? "font-semibold text-ink" : "text-ink"}`}>{item}</Text>
                  {item === value && <Check size={18} color="#141414" />}
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </View>
  );
}
