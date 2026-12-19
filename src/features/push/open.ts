import { router } from "expo-router";

/** Membuka layar yang dimaksud sebuah notifikasi. */
export function openNotification(data: { type?: unknown; orderId?: unknown } | undefined) {
  if (data?.type === "order" && typeof data.orderId === "string") router.push(`/order/detail-order?id=${data.orderId}`);
  else router.push("/notification");
}
