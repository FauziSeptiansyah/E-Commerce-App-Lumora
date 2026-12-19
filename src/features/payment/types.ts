/** Kanal bayar dari GET /v1/payment-channels (Midtrans Core API). */
export type PaymentChannel = { code: string; name: string; type: "qris" | "virtual_account" | "retail" };

/** Cara membayar dari `paymentInstruction` pada pesanan. Hanya kolom milik kanalnya yang terisi. */
export type PaymentInstruction = {
  channel: string;
  name: string;
  type: PaymentChannel["type"];
  vaNumber?: string;
  billerCode?: string;
  billKey?: string;
  paymentCode?: string;
  qrString?: string;
  qrImageUrl?: string;
  amount: number;
  expiresAt: string;
};
