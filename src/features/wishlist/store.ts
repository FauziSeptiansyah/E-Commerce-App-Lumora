import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type WishlistState = { ids: number[]; toggle: (id: number) => void };

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => set(({ ids }) => ({ ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id] })),
    }),
    { name: "lumora.wishlist", storage: createJSONStorage(() => AsyncStorage) }
  )
);
