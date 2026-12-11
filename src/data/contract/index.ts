// Sisa data contoh dari Data-Contract-Lumora, hanya voucher (pelanggan belum punya endpoint voucher di backend).
import type * as C from "./types";
import vouchers from "./data/vouchers.json";

export const contract = {
  vouchers: vouchers as unknown as C.Voucher[],
};
