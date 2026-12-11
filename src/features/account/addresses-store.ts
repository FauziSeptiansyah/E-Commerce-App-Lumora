import { create } from "zustand";

import { apiSend } from "@/data/api";
import type * as C from "@/data/contract/types";
import { useSession } from "@/features/auth/session";

export type AddressInput = Pick<C.CustomerAddress, "label" | "recipientName" | "phone" | "street" | "district" | "city" | "province" | "postalCode" | "isDefault">;

type State = {
  addresses: C.CustomerAddress[];
  load: () => Promise<void>;
  save: (input: AddressInput, id?: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

const token = () => useSession.getState().token;

/** Buku alamat pelanggan dari backend (/v1/me/addresses). */
export const useAddresses = create<State>()((set, get) => ({
  addresses: [],
  load: async () => {
    if (!token()) return set({ addresses: [] });
    set({ addresses: await apiSend<C.CustomerAddress[]>("GET", "me/addresses", { token: token() }) });
  },
  save: async (input, id) => {
    await apiSend(id ? "PUT" : "POST", id ? `me/addresses/${id}` : "me/addresses", { token: token(), body: { ...input, country: "Indonesia" } });
    await get().load();
  },
  remove: async (id) => {
    await apiSend("DELETE", `me/addresses/${id}`, { token: token() });
    await get().load();
  },
}));
