import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { Screen } from "@/components/layout/screen";
import { EmptyState } from "@/components/ui/card";
import { apiGet } from "@/data/api";
import { useI18n } from "@/i18n";
import type * as C from "@/types/contract";

/** Halaman statis dari backend (GET /v1/pages/{slug}): about, privacy-policy, terms-of-service. */
export default function PageContentScreen() {
  const { slug = "about" } = useLocalSearchParams<{ slug?: string }>();
  const { t, locale } = useI18n();
  const [loaded, setLoaded] = useState<{ slug: string; page: C.Page | "error" } | null>(null);

  useEffect(() => {
    let current = true;
    apiGet<C.Page>(`pages/${slug}`).then((p) => current && setLoaded({ slug, page: p }), () => current && setLoaded({ slug, page: "error" }));
    return () => { current = false; };
  }, [slug]);

  const page = loaded?.slug === slug ? loaded.page : null;
  const title = page && page !== "error" ? page.title[locale] : "";
  return (
    <Screen title={title}>
      {page === null && <ActivityIndicator color="#141414" className="py-10" />}
      {page === "error" && <EmptyState title={t("catalog.empty")} />}
      {page && page !== "error" &&
        page.content[locale].map((section) => (
          <View key={section.heading} className="gap-3 pb-4">
            <Text className="font-serif text-3xl text-ink">{section.heading}</Text>
            {section.paragraphs.map((text) => (
              <Text key={text} className="text-sm leading-6 text-muted">{text}</Text>
            ))}
          </View>
        ))}
    </Screen>
  );
}
