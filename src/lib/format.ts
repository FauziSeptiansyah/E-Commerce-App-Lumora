import type { Locale } from "@/i18n";

export const formatRupiah = (amount: number) => `Rp\u00A0${amount.toLocaleString("id-ID")}`;

const tags: Record<Locale, string> = { id: "id-ID", en: "en-GB" };

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(tags[locale], { dateStyle: "long", timeZone: "Asia/Jakarta" }).format(new Date(iso));

export const formatDateTime = (iso: string, locale: Locale) =>
  `${new Intl.DateTimeFormat(tags[locale], { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(iso))} WIB`;
