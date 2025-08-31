import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, Pressable } from "react-native";
import { ChevronDown } from "lucide-react-native";

type DropdownProps = {
  label: string;
  children: React.ReactNode;
};

export default function CustomDropdown({ label, children }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <View className="relative">
      {/* Tombol Dropdown */}
      <TouchableOpacity
        onPress={() => setOpen(true)}
        className="flex-row items-center px-4 py-2 border border-gray-300 rounded"
        activeOpacity={0.7}
      >
        <Text className="text-base mr-2">{label}</Text>
        <ChevronDown size={18} color="black" />
      </TouchableOpacity>

      {/* Dropdown menggunakan Modal */}
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        {/* Background transparan untuk deteksi klik di luar */}
        <Pressable
          className="flex-1 bg-black/20"
          onPress={() => setOpen(false)}
        >
          {/* Konten Dropdown */}
          <View className="absolute top-20 right-4 w-52 bg-white shadow rounded p-2">
            {children}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
