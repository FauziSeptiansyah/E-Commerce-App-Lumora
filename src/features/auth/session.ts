import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { create } from "zustand";

import type * as C from "@/data/contract/types";
import { ApiError, apiSend } from "@/data/api";

const KEY = "lumora.token";

// Token disimpan di keychain/keystore perangkat. Di web (pratinjau) SecureStore tidak ada, jadi AsyncStorage.
const storage = {
  get: () => (Platform.OS === "web" ? AsyncStorage.getItem(KEY) : SecureStore.getItemAsync(KEY)),
  set: (value: string) => (Platform.OS === "web" ? AsyncStorage.setItem(KEY, value) : SecureStore.setItemAsync(KEY, value)),
  clear: () => (Platform.OS === "web" ? AsyncStorage.removeItem(KEY) : SecureStore.deleteItemAsync(KEY)),
};

type Session = {
  token: string | null;
  profile: C.Customer | null;
  /** Sudah mencoba memulihkan sesi dari penyimpanan. */
  ready: boolean;
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: { email: string; password: string; firstName: string; lastName: string; phone: string; birthDate: string | null }) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (input: { firstName: string; lastName: string; phone: string; birthDate: string | null }) => Promise<void>;
};

type TokenReply = { token: string; expiresAt: string };

export const useSession = create<Session>()((set, get) => {
  const open = async (path: "login" | "register", body: object) => {
    const { token } = await apiSend<TokenReply>("POST", `auth/${path}`, { body });
    await storage.set(token);
    const profile = await apiSend<C.Customer>("GET", "me", { token });
    set({ token, profile });
  };
  return {
    token: null,
    profile: null,
    ready: false,
    restore: async () => {
      const token = await storage.get().catch(() => null);
      if (!token) return set({ ready: true });
      try {
        set({ token, profile: await apiSend<C.Customer>("GET", "me", { token }), ready: true });
      } catch (error) {
        // Token ditolak (kedaluwarsa): keluar. Galat jaringan: simpan token, coba lagi nanti.
        if (error instanceof ApiError && error.status === 401) await storage.clear();
        set({ token: error instanceof ApiError && error.status === 401 ? null : token, profile: null, ready: true });
      }
    },
    signIn: (email, password) => open("login", { email: email.trim(), password }),
    signUp: (input) => open("register", { ...input, email: input.email.trim(), marketingOptIn: false }),
    signOut: async () => {
      await storage.clear();
      set({ token: null, profile: null });
    },
    updateProfile: async (input) => {
      const profile = await apiSend<C.Customer>("PATCH", "me", { token: get().token, body: input });
      set({ profile });
    },
  };
});

/** Pesan galat yang aman ditampilkan ke pengguna. */
export const errorMessage = (error: unknown) => (error instanceof ApiError ? error.message : "Terjadi kesalahan. Coba lagi.");
