import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { product, productIdOf } from "@/data";
import { apiSend } from "@/data/api";
import { useSession } from "@/features/auth/session";

type WishlistState = { ids: number[]; toggle: (id: number) => void; syncFromServer: () => Promise<void> };

// Tamu: disimpan di perangkat. Pelanggan masuk: server menjadi sumber (/v1/me/wishlist).
export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const on = !get().ids.includes(id);
        set(({ ids }) => ({ ids: on ? [...ids, id] : ids.filter((x) => x !== id) }));
        const token = useSession.getState().token;
        const uuid = product.find((p) => p.id === id)?.uuid;
        if (!token || !uuid) return;
        void apiSend(on ? "PUT" : "DELETE", `me/wishlist/${uuid}`, { token }).catch(() =>
          set(({ ids }) => ({ ids: on ? ids.filter((x) => x !== id) : [...ids, id] })),
        );
      },
      syncFromServer: async () => {
        const token = useSession.getState().token;
        if (!token) return;
        const rows = await apiSend<{ productId: string }[]>("GET", "me/wishlist?limit=200", { token });
        set({ ids: rows.flatMap((r) => productIdOf(r.productId) ?? []) });
      },
    }),
    { name: "lumora.wishlist", storage: createJSONStorage(() => AsyncStorage), partialize: ({ ids }) => ({ ids }) as WishlistState },
  ),
);
