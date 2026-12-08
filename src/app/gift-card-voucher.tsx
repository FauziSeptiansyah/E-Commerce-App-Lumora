import { Screen } from "@/components/layout/screen";
import { Card } from "@/components/ui/card";
import { vouchers } from "@/data";
import { VoucherCard } from "@/features/order/voucher-card";
import { VoucherForm } from "@/features/order/voucher-form";
import { useI18n } from "@/i18n";

export default function GiftCardVoucherScreen() {
  const { t } = useI18n();

  return (
    <Screen title={t("voucher.title")}>
      <Card>
        <VoucherForm />
      </Card>
      {vouchers.map((voucher) => (
        <VoucherCard key={voucher.code} voucher={voucher} />
      ))}
    </Screen>
  );
}
