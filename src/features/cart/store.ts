import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { product } from "@/data";
import { finalPrice } from "@/lib/pricing";

export type CartLine = { productId: number; size: string; quantity: number; /** Harga satuan saat transaksi (pesanan). Kosong untuk keranjang. */ unitPrice?: number };

type CartState = {
  lines: CartLine[];
  add: (productId: number, size: string, stock: number) => void;
  setQuantity: (productId: number, size: string, quantity: number, stock: number) => void;
  remove: (productId: number, size: string) => void;
};

const same = (line: CartLine, productId: number, size: string) => line.productId === productId && line.size === size;
const clamp = (value: number, stock: number) => Math.max(1, Math.min(value, stock));

// Kept on the device for now. Stock and prices must be re-validated by the order service.
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, size, stock) =>
        set(({ lines }) => {
          if (stock < 1) return { lines };
          return {
            lines: lines.some((l) => same(l, productId, size))
              ? lines.map((l) => (same(l, productId, size) ? { ...l, quantity: clamp(l.quantity + 1, stock) } : l))
              : [...lines, { productId, size, quantity: 1 }],
          };
        }),
      setQuantity: (productId, size, quantity, stock) =>
        set(({ lines }) => ({
          lines: lines.map((l) => (same(l, productId, size) ? { ...l, quantity: clamp(quantity, stock) } : l)),
        })),
      remove: (productId, size) => set(({ lines }) => ({ lines: lines.filter((l) => !same(l, productId, size)) })),
    }),
    { name: "lumora.cart", storage: createJSONStorage(() => AsyncStorage) }
  )
);

/** Joins cart or order lines with their products and totals them. */
export function priceLines(lines: CartLine[]) {
  const items = lines.flatMap((line) => {
    const found = product.find((p) => p.id === line.productId);
    return found ? [{ ...line, product: found, total: (line.unitPrice ?? finalPrice(found)) * line.quantity }] : [];
  });
  return { items, subtotal: items.reduce((sum, item) => sum + item.total, 0) };
}
