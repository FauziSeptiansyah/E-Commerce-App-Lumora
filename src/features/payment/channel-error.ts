import { ApiError } from "@/data/api";

/** Kunci teks untuk galat pembayaran (422 kanal tidak tersedia, 502 gerbang bayar, 429 terlalu sering). */
export function paymentErrorKey(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 422) return "payment.channelUnavailable" as const;
    if (error.status === 502) return "payment.gateway" as const;
    if (error.status === 429) return "payment.tooOften" as const;
  }
  return null;
}
