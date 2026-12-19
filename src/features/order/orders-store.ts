import { create } from "zustand";

import type { OrderStatus } from "@/data";
import { productIdOf } from "@/data";
import { apiSend } from "@/data/api";
import type * as C from "@/types/contract";
import { useSession } from "@/features/auth/session";
import type { PaymentInstruction } from "@/features/payment/channels";

export type AppOrder = {
  id: string;
  invoice: string;
  status: OrderStatus;
  createdAt: string;
  lines: { productId: number; size: string; quantity: number; unitPrice: number }[];
  shippingCost: number;
  discount: number;
  grandTotal: number;
  courier: string;
  trackingNumber: string | null;
  recipient: { address: string; phone: string };
  /** Instruksi bayar Core API; null bila belum memilih kanal atau sudah tidak menunggu pembayaran. */
  payment: PaymentInstruction | null;
  /** Id baris pesanan di backend per `${productId}-${size}`; dipakai untuk menulis ulasan. */
  itemIds: Record<string, string>;
};

const STATUS: Record<C.OrderStatus, OrderStatus> = {
  pending_payment: "awaitingPayment", packed: "packed", shipped: "shipping", completed: "completed",
  cancelled: "cancelled", return_requested: "returnRequested", refunded: "refunded",
};

type ApiOrder = C.Order & { items?: C.OrderItem[]; shipment?: C.Shipment | null; paymentInstruction?: PaymentInstruction | null };

function toOrder(o: ApiOrder, methods: Map<string, C.ShippingMethod>): AppOrder {
  const method = o.shipment ? methods.get(o.shipment.methodId) : undefined;
  const a = o.shippingAddress;
  return {
    id: o.id,
    invoice: o.orderNumber,
    status: STATUS[o.status],
    createdAt: o.placedAt,
    lines: (o.items ?? []).flatMap((i) => {
      const productId = productIdOf(i.productId);
      return productId === undefined ? [] : [{ productId, size: i.size as string, quantity: i.quantity, unitPrice: i.finalUnitPrice }];
    }),
    shippingCost: o.shippingFee,
    discount: o.voucherDiscount + o.memberDiscount + o.shippingDiscount,
    grandTotal: o.grandTotal,
    courier: method ? `${method.courierName} ${method.serviceName.toUpperCase()}` : "",
    trackingNumber: o.shipment?.trackingNumber ?? null,
    recipient: { address: [a.street, a.city, a.province, a.postalCode].join(", "), phone: a.phone },
    payment: o.paymentInstruction ?? null,
    itemIds: Object.fromEntries((o.items ?? []).flatMap((i) => { const pid = productIdOf(i.productId); return pid === undefined ? [] : [[`${pid}-${i.size}`, i.id]]; })),
  };
}

type OrdersState = {
  orders: AppOrder[];
  loading: boolean;
  error: string;
  load: () => Promise<void>;
  /** Mengambil ulang satu pesanan. */
  refresh: (id: string) => Promise<AppOrder>;
  /** Membuat pesanan; mengembalikan pesanan beserta instruksi bayarnya. */
  place: (body: object) => Promise<AppOrder>;
  /** Meminta instruksi bayar, atau ganti kanal. */
  pay: (id: string, paymentChannel: string) => Promise<AppOrder>;
  /** Menanyakan status ke Midtrans ("Saya sudah bayar"). */
  sync: (id: string) => Promise<AppOrder>;
};

const shippingById = async () => new Map((await apiSend<C.ShippingMethod[]>("GET", "shipping-methods")).map((m) => [m.id, m]));

/** Pesanan pelanggan dari backend (daftar + rincian tiap pesanan, karena daftar tidak memuat barang). */
export const useOrders = create<OrdersState>()((set) => {
  // Satu pesanan dari server menggantikan yang lama; pesanan baru ditaruh paling atas.
  const request = async (method: "GET" | "POST", path: string, body?: object) => {
    const token = useSession.getState().token;
    const [row, methods] = await Promise.all([apiSend<ApiOrder>(method, path, { token, body }), shippingById()]);
    const order = toOrder(row, methods);
    set((state) => ({
      orders: state.orders.some((o) => o.id === order.id) ? state.orders.map((o) => (o.id === order.id ? order : o)) : [order, ...state.orders],
    }));
    return order;
  };
  return {
    orders: [],
    loading: false,
    error: "",
    load: async () => {
      const token = useSession.getState().token;
      if (!token) return set({ orders: [], error: "" });
      set({ loading: true, error: "" });
      try {
        const [rows, byId] = await Promise.all([apiSend<C.Order[]>("GET", "me/orders?limit=100", { token }), shippingById()]);
        const details = await Promise.all(rows.map((o) => apiSend<ApiOrder>("GET", `me/orders/${o.id}`, { token })));
        set({ orders: details.map((o) => toOrder(o, byId)), loading: false });
      } catch (error) {
        set({ loading: false, error: error instanceof Error ? error.message : "Gagal memuat pesanan." });
      }
    },
    refresh: (id) => request("GET", `me/orders/${id}`),
    place: (body) => request("POST", "me/orders", body),
    pay: (id, paymentChannel) => request("POST", `me/orders/${id}/payments`, { paymentChannel }),
    sync: (id) => request("POST", `me/orders/${id}/sync-payment`),
  };
});
