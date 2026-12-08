import { router } from "expo-router";
import { ArrowLeft, Bell } from "lucide-react-native";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SearchButton } from "@/features/search/search-button";

type Props = {
  title: string;
  children: React.ReactNode;
  /** Tab screens are roots, so they have no back arrow. */
  tab?: boolean;
  /** Replaces the search and notification icons. */
  right?: React.ReactNode;
  /** Stays fixed under the scrolling content. */
  footer?: React.ReactNode;
};

const goBack = () => (router.canGoBack() ? router.back() : router.replace("/home"));

/** The one page frame: header bar, scrolling body and optional fixed footer. */
export function Screen({ title, children, tab, right, footer }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-canvas" edges={tab ? ["top"] : ["top", "bottom"]}>
      <View className="h-14 flex-row items-center justify-between border-b border-line px-4">
        <View className="flex-1 flex-row items-center">
          {!tab && (
            <TouchableOpacity className="mr-3" onPress={goBack} accessibilityLabel="Back">
              <ArrowLeft size={22} color="#141414" />
            </TouchableOpacity>
          )}
          <Text className="flex-1 font-serif text-2xl text-ink" numberOfLines={1}>{title}</Text>
        </View>
        <View className="flex-row items-center gap-4">
          {right ?? (
            <>
              <SearchButton />
              <TouchableOpacity onPress={() => router.push("/notification")}>
                <Bell size={22} color="#141414" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="grow gap-4 p-4 pb-8"
        >
          {children}
        </ScrollView>
        {footer && <View className="border-t border-line p-4">{footer}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
