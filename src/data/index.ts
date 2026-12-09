// Data contoh dari Data-Contract-Lumora (./contract). Bentuk lama tetap dipertahankan agar layar tidak berubah.
import type * as C from "./contract/types";
import { contract, demoCustomer, images, type ImagePath } from "./contract";

const img = (path: string | null) => images[(path ?? "") as ImagePath];
const SIZE_ORDER = ["XS", "S", "M", "L", "XL"] as const;

export const banners = Object.fromEntries(
  contract.banners.filter((b) => b.isActive && b.channel !== "web").map((b) => [b.placement.replace("home_", ""), img(b.image)]),
) as Record<"journal" | "menswear" | "womenswear" | "quote" | "join", number>;

const categoryById = new Map(contract.categories.map((c) => [c.id, c]));
function rootCategory(id: string): "men" | "women" {
  let node = categoryById.get(id);
  while (node?.parentId) node = categoryById.get(node.parentId);
  return node?.slug === "women" ? "women" : "men";
}

// App memakai id angka: nomor urut produk tayang (1, 2, ...). Peta uuid → angka dipakai juga untuk pesanan dan hero.
const active = contract.products.filter((p) => p.status === "active" && !p.deletedAt);
const numericId = new Map(active.map((p, i) => [p.id, i + 1]));

export const product = active.map((p) => {
  const variants = contract.productVariants.filter((v) => v.productId === p.id);
  const sizes = SIZE_ORDER.filter((s) => variants.some((v) => v.size === s));
  return {
    id: numericId.get(p.id)!,
    name: p.name,
    category: rootCategory(p.categoryId),
    image: img(p.imagePrimary),
    image2: img(p.imageHover ?? p.imagePrimary),
    price: p.price,
    discount: p.discountPercent,
    stock: variants.reduce((sum, v) => sum + Math.max(0, v.stockOnHand - v.stockReserved), 0),
    weight: p.weightGram,
    color: p.color,
    size: sizes[0] as string,
    sizes: sizes as string[],
    sku: p.sku,
    description: p.description,
  };
});

export type Product = (typeof product)[number];

export const heroSlides = contract.heroSlides
  .filter((s) => s.isActive && s.channel !== "web" && numericId.has(s.productId) && s.modelImage)
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((s) => ({ productId: numericId.get(s.productId)!, model: img(s.modelImage), tint: s.tint }));

const editorials = (type: C.EditorialType) =>
  contract.editorials
    .filter((e) => e.type === type && e.isActive)
    .map((e, i) => ({ id: i + 1, title: e.title, image: img(e.image) }));

// Di app, "collections" adalah lookbook (editorial bertipe lookbook di kontrak).
export const collections = editorials("lookbook");
export const campaigns = editorials("campaign");

export const stores = contract.stores
  .filter((s) => s.isActive)
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((s, i) => ({ id: i + 1, name: s.name, address: s.address, image: img(s.image) }));

export type OrderStatus = "awaitingPayment" | "packed" | "shipping" | "completed" | "cancelled" | "returnRequested" | "refunded";

const STATUS: Record<C.OrderStatus, OrderStatus> = {
  pending_payment: "awaitingPayment",
  packed: "packed",
  shipped: "shipping",
  completed: "completed",
  cancelled: "cancelled",
  return_requested: "returnRequested",
  refunded: "refunded",
};

const methodById = new Map(contract.shippingMethods.map((m) => [m.id, m]));

// Pesanan milik pelanggan demo, terbaru dulu. Harga satuan = salinan saat transaksi.
export const orders = contract.orders
  .filter((o) => o.customerId === demoCustomer.id)
  .sort((a, b) => b.placedAt.localeCompare(a.placedAt))
  .map((o) => {
    const shipment = contract.shipments.find((s) => s.orderId === o.id);
    const method = shipment && methodById.get(shipment.methodId);
    const a = o.shippingAddress;
    return {
      invoice: o.orderNumber,
      status: STATUS[o.status],
      createdAt: o.placedAt,
      lines: contract.orderItems
        .filter((i) => i.orderId === o.id && numericId.has(i.productId))
        .map((i) => ({ productId: numericId.get(i.productId)!, size: i.size as string, quantity: i.quantity, unitPrice: i.finalUnitPrice })),
      shippingCost: o.shippingFee,
      discount: o.voucherDiscount + o.memberDiscount + o.shippingDiscount,
      courier: method ? `${method.courierName} ${method.serviceName.toUpperCase()}` : "",
      trackingNumber: (shipment?.trackingNumber ?? null) as string | null,
      recipient: { address: [a.street, a.city, a.province, a.postalCode].join(", "), phone: a.phone },
    };
  });

// App hanya menampilkan voucher persen yang masih berlaku.
export const vouchers = contract.vouchers
  .filter((v) => v.isActive && v.discountType === "percent" && Date.parse(v.endsAt) > Date.now())
  .map((v) => ({ code: v.code, percentOff: v.value, validUntil: v.endsAt.slice(0, 10), title: v.title }));
