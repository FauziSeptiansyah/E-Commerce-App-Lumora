import { create } from "zustand";

import { apiSend } from "@/data/api";
import { useSession } from "@/features/auth/session";

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  /** `type`: order | campaign | promo, plus orderId / campaignId / flashSaleId / voucherId. */
  data: { type?: string; orderId?: string; campaignId?: string; flashSaleId?: string; voucherId?: string };
  createdAt: string;
  readAt: string | null;
};

type Reply = { data: AppNotification[]; total: number; unread: number };

type State = {
  items: AppNotification[];
  unread: number;
  loading: boolean;
  /** Ambil notifikasi terbaru (GET /v1/me/notifications). Tanpa login: kosongkan. */
  refresh: () => Promise<void>;
  /** Tandai semua terbaca (POST /v1/me/notifications/read). Daftar yang sedang tampil tidak berubah. */
  markAllRead: () => Promise<void>;
  clear: () => void;
};

export const useNotifications = create<State>()((set, get) => ({
  items: [],
  unread: 0,
  loading: false,
  refresh: async () => {
    const token = useSession.getState().token;
    if (!token) return set({ items: [], unread: 0 });
    set({ loading: true });
    try {
      const reply = (await apiSend<unknown>("GET", "me/notifications?limit=50", { token, raw: true })) as Reply;
      set({ items: reply.data, unread: reply.unread });
    } catch {
      // Jaringan putus: tampilkan yang terakhir diketahui.
    }
    set({ loading: false });
  },
  markAllRead: async () => {
    const token = useSession.getState().token;
    if (!token || get().unread === 0) return;
    try {
      await apiSend("POST", "me/notifications/read", { token });
      set({ unread: 0 });
    } catch {
      // Dicoba lagi saat layar dibuka berikutnya.
    }
  },
  clear: () => set({ items: [], unread: 0 }),
}));
