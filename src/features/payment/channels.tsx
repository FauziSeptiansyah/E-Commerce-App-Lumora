import { useEffect, useState } from "react";

import { Choice } from "@/components/ui/choice";
import { apiSend } from "@/data/api";
import { errorMessage } from "@/features/auth/session";
import { useI18n } from "@/i18n";

import { ChannelLogo } from "./logo";

export type PaymentChannel = { code: string; name: string; type: "qris" | "virtual_account" | "retail" };

/** Data dari backend untuk membayar; hanya kolom milik kanalnya yang terisi. */
export type PaymentInstruction = {
  channel: string;
  name: string;
  type: PaymentChannel["type"];
  amount: number;
  expiresAt: string;
  vaNumber?: string;
  billerCode?: string;
  billKey?: string;
  paymentCode?: string;
  qrImageUrl?: string;
};

export function usePaymentChannels() {
  const [channels, setChannels] = useState<PaymentChannel[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    apiSend<PaymentChannel[]>("GET", "payment-channels").then(setChannels, (e) => setError(errorMessage(e)));
  }, []);
  return { channels, error };
}

const GROUPS = [
  { type: "qris", label: "payment.qris" },
  { type: "virtual_account", label: "payment.virtualAccount" },
  { type: "retail", label: "payment.retail" },
] as const;

export function ChannelPicker({ channels, value, onChange }: { channels: PaymentChannel[]; value: string; onChange: (code: string) => void }) {
  const { t } = useI18n();
  return GROUPS.map(({ type, label }) => {
    const options = channels.filter((c) => c.type === type).map((c) => ({ value: c.code, label: c.name, accessory: <ChannelLogo code={c.code} /> }));
    return options.length > 0 && <Choice key={type} label={t(label)} value={value} onChange={onChange} options={options} />;
  });
}
