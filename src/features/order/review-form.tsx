import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Choice } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";
import { apiSend } from "@/data/api";
import { errorMessage, useSession } from "@/features/auth/session";
import { useI18n } from "@/i18n";

/** Ulasan satu barang di pesanan selesai (POST me/reviews). */
export function ReviewForm({ orderItemId, onDone }: { orderItemId: string; onDone: () => void }) {
  const { t } = useI18n();
  const token = useSession((s) => s.token);
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const submit = async () => {
    try {
      await apiSend("POST", "me/reviews", { token, body: { orderItemId, rating: Number(rating), comment: comment.trim() } });
      onDone();
    } catch (e) {
      setError(errorMessage(e));
    }
  };
  return (
    <View className="gap-3">
      <Choice label={t("review.rating")} value={rating} onChange={setRating}
        options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${"★".repeat(n)} (${n})` }))} />
      <Field label={t("review.comment")} value={comment} onChangeText={setComment} multiline numberOfLines={3} maxLength={1000} className="min-h-20" />
      <Button label={t("review.submit")} onPress={submit} disabled={!comment.trim()} />
      {error ? <Text className="text-center text-xs text-danger">{error}</Text> : null}
    </View>
  );
}
