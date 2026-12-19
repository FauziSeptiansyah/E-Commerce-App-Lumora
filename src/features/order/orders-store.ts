import { create } from "zustand";

import type { OrderStatus } from "@/data";
import { productIdOf } from "@/data";
import { apiSend } from "@/data/api";
import type * as C from "@/types/contract";
import { useSession } from "@/features/auth/session";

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
  paymentUrl: string | null;
  /** Ada cara bayar yang bisa ditampilkan di layar Pembayaran (pesanan belum dibayar). */
  hasPaymentInstruction: boolean;
  /** Id baris pesanan di backend per `${productId}-${size}`; dipakai untuk menulis ulasan. */
  itemIds: Record<string, string>;
};

const STATUS: Record<C.OrderStatus, OrderStatus> = {
  pending_payment: "awaitingPayment", packed: "packed", shipped: "shipping", completed: "completed",
  cancelled: "cancelled", return_requested: "returnRequested", refunded: "refunded",
};

type ApiOrder = C.Order & { items?: C.OrderItem[]; shipment?: C.Shipment | null; paymentPage?: { redirectUrl?: string } | null; paymentInstruction?: unknown };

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
    paymentUrl: o.paymentPage?.redirectUrl ?? null,
    hasPaymentInstruction: !!o.paymentInstruction,
    itemIds: Object.fromEntries((o.items ?? []).flatMap((i) => { const pid = productIdOf(i.productId); return pid === undefined ? [] : [[`${pid}-${i.size}`, i.id]]; })),
  };
}

type OrdersState = { orders: AppOrder[]; loading: boolean; error: string; load: () => Promise<void> };

/** Pesanan pelanggan dari backend (daftar + rincian tiap pesanan, karena daftar tidak memuat barang). */
export const useOrders = create<OrdersState>()((set) => ({
  orders: [],
  loading: false,
  error: "",
  load: async () => {
    const token = useSession.getState().token;
    if (!token) return set({ orders: [], error: "" });
    set({ loading: true, error: "" });
    try {
      const [rows, methods] = await Promise.all([
        apiSend<C.Order[]>("GET", "me/orders?limit=100", { token }),
        apiSend<C.ShippingMethod[]>("GET", "shipping-methods"),
      ]);
      const byId = new Map(methods.map((m) => [m.id, m]));
      const details = await Promise.all(rows.map((o) => apiSend<ApiOrder>("GET", `me/orders/${o.id}`, { token })));
      set({ orders: details.map((o) => toOrder(o, byId)), loading: false });
    } catch (error) {
      set({ loading: false, error: error instanceof Error ? error.message : "Gagal memuat pesanan." });
    }
  },
}));
