import { View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { useI18n } from "@/i18n";

// Kotak masuk notifikasi belum disediakan backend (GET /v1/me/notifications), jadi tidak ada isi untuk ditampilkan.
export default function NotificationScreen() {
  const { t } = useI18n();
  return (
    <Screen title={t("notification.title")} right={<View />}>
      <EmptyState title={t("notification.empty")} />
    </Screen>
  );
}
