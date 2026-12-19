import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { create } from "zustand";

import type * as C from "@/types/contract";
import { ApiError, apiSend, setUnauthorizedHandler } from "@/data/api";
import { unregisterPush } from "@/features/push/push";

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
  /** Sesi berakhir karena token ditolak server; hilang setelah masuk lagi. */
  expired: boolean;
  expire: () => Promise<void>;
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: { email: string; password: string; firstName: string; lastName: string; phone: string; birthDate: string | null; marketingOptIn: boolean }) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (input: { firstName: string; lastName: string; phone: string; birthDate: string | null; marketingOptIn: boolean }) => Promise<void>;
};

type TokenReply = { token: string; expiresAt: string };

export const useSession = create<Session>()((set, get) => {
  const open = async (path: "login" | "register", body: object) => {
    const { token } = await apiSend<TokenReply>("POST", `auth/${path}`, { body });
    await storage.set(token);
    const profile = await apiSend<C.Customer>("GET", "me", { token });
    set({ token, profile, expired: false });
  };
  return {
    token: null,
    profile: null,
    ready: false,
    expired: false,
    expire: async () => {
      if (!get().token) return;
      await storage.clear();
      set({ token: null, profile: null, expired: true });
    },
    restore: async () => {
      const token = await storage.get().catch(() => null);
      if (!token) return set({ ready: true });
      try {
        set({ token, profile: await apiSend<C.Customer>("GET", "me", { token }), ready: true });
      } catch (error) {
        // Token ditolak (kedaluwarsa): keluar. Galat jaringan: simpan token, coba lagi nanti.
        const rejected = error instanceof ApiError && error.status === 401;
        if (rejected) await storage.clear();
        set({ token: rejected ? null : token, profile: null, ready: true, expired: rejected });
      }
    },
    signIn: (email, password) => open("login", { email: email.trim(), password }),
    signUp: (input) => open("register", { ...input, email: input.email.trim() }),
    signOut: async () => {
      const { token } = get();
      await storage.clear();
      set({ token: null, profile: null });
      // Tidak ditunggu: keluar harus tetap jalan walau server tidak bisa dihubungi.
      if (token) void unregisterPush(token).catch(() => undefined);
    },
    updateProfile: async (input) => {
      const profile = await apiSend<C.Customer>("PATCH", "me", { token: get().token, body: input });
      set({ profile });
    },
  };
});

setUnauthorizedHandler(() => void useSession.getState().expire());

/** Pesan galat yang aman ditampilkan ke pengguna. */
export const errorMessage = (error: unknown) => (error instanceof ApiError ? error.message : "Terjadi kesalahan. Coba lagi.");
