import { router } from "expo-router";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { product } from "@/data";
import { ProductGrid } from "@/features/catalog/product-card";
import { useWishlist } from "@/features/wishlist/store";
import { useI18n } from "@/i18n";

export default function WishlistScreen() {
  const { t } = useI18n();
  const ids = useWishlist((state) => state.ids);
  const items = product.filter((item) => ids.includes(item.id));

  return (
    <Screen tab title={t("wishlist.title")}>
      {items.length === 0 ? (
        <EmptyState title={t("wishlist.empty")} action={t("wishlist.browse")} onPress={() => router.push("/shop")} />
      ) : (
        // The filled heart on each card removes it from the wishlist.
        <ProductGrid items={items} />
      )}
    </Screen>
  );
}
