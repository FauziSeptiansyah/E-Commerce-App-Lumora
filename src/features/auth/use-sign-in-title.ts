import { useI18n } from "@/i18n";

import { useSession } from "./session";

/** Teks ajakan masuk; berbeda bila sesi sebelumnya baru saja berakhir. */
export function useSignInTitle() {
  const { t } = useI18n();
  const expired = useSession((s) => s.expired);
  return expired ? t("session.expired") : t("session.signInFirst");
}
