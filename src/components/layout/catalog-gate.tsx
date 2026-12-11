import { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

import { loadCatalog } from "@/data";
import { useSession } from "@/features/auth/session";
import { useWishlist } from "@/features/wishlist/store";

/** Menahan layar sampai katalog dari backend termuat; bila gagal, tampilkan pesan dan tombol coba lagi. */
export function CatalogGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"loading" | "ready" | { error: string }>("loading");

  const [attempt, setAttempt] = useState(0);
  const token = useSession((s) => s.token);

  // Setelah masuk (atau sesi dipulihkan), ambil wishlist dari server.
  useEffect(() => {
    if (state === "ready" && token) void useWishlist.getState().syncFromServer().catch(() => undefined);
  }, [state, token]);

  useEffect(() => {
    let current = true;
    Promise.all([loadCatalog(), useSession.getState().restore()]).then(
      () => current && setState("ready"),
      (error: unknown) => current && setState({ error: error instanceof Error ? error.message : "Gagal memuat data." }),
    );
    return () => { current = false; };
  }, [attempt]);

  const retry = () => { setState("loading"); setAttempt((n) => n + 1); };

  if (state === "ready") return children;
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-canvas px-8">
      {state === "loading" ? (
        <ActivityIndicator color="#141414" />
      ) : (
        <>
          <Text className="text-base font-semibold text-ink">Data tidak bisa dimuat</Text>
          <Text className="text-center text-sm text-muted">{state.error}</Text>
          <TouchableOpacity className="h-11 justify-center rounded-full bg-ink px-6" onPress={retry}>
            <Text className="text-sm font-semibold text-canvas">Coba lagi</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
