// Katalog dan konten dari backend Lumora (lumora-api). Diisi sekali saat app dibuka lewat loadCatalog();
// layar baru tampil setelah itu (lihat CatalogGate), jadi semua ekspor di bawah sudah terisi saat dibaca.
import type { ImageSourcePropType } from "react-native";
import type * as C from "@/types/contract";
import { apiGet, mediaIndex, toImage } from "./api";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL"] as const;

export type Product = {
  id: number;
  /** uuid di backend; dipakai untuk checkout nanti. */
  uuid: string;
  slug: string;
  name: string;
  category: "men" | "women";
  image: ImageSourcePropType;
  image2: ImageSourcePropType;
  price: number;
  discount: number;
  stock: number;
  weight: number;
  /** ISO; dipakai untuk urutan Terbaru dan Terlama. */
  createdAt: string;
  color: string;
  size: string;
  sizes: string[];
  sku: string;
  description: { id: string; en: string };
  /** Id varian per ukuran di backend, dipakai saat checkout. */
  variants: { id: string; size: string }[];
};

type ApiProduct = C.Product & {
  effectiveDiscountPercent: number;
  variants: { id: string; size: string; sku: string; available: number }[];
};

// Array dibiarkan sama dan diisi ulang di tempat, supaya impor lama tetap mengarah ke data terbaru.
export const product: Product[] = [];
export const heroSlides: { productId: number; model: ImageSourcePropType; tint: string }[] = [];
export const collections: { id: number; title: string; image: ImageSourcePropType }[] = [];
export const campaigns: { id: number; title: string; image: ImageSourcePropType }[] = [];
export const stores: { id: number; name: string; venue: string; address: string; phone: string; hours: { days: string; open: string; close: string }[]; image: ImageSourcePropType }[] = [];
export const ticker: { id: string; en: string }[] = [];
export const sizeGuide: { size: string; chest: number; length: number }[] = [];
export const banners = {} as Record<"journal" | "menswear" | "womenswear" | "quote" | "join", ImageSourcePropType>;

/** Kontak toko dari /v1/settings (sama dengan yang dipakai web). */
export const site = { phone: "", whatsapp: "" };

const replace = <T,>(target: T[], rows: T[]) => void target.splice(0, target.length, ...rows);

export async function loadCatalog() {
  const [products, categories, hero, editorials, storeRows, bannerRows, tickerRows, sizeRows, media, settings] = await Promise.all([
    apiGet<ApiProduct[]>("products?limit=200"),
    apiGet<C.Category[]>("categories"),
    apiGet<C.HeroSlide[]>("hero-slides?channel=app"),
    apiGet<C.Editorial[]>("editorials"),
    apiGet<C.Store[]>("stores"),
    apiGet<C.Banner[]>("banners?channel=app"),
    apiGet<C.TickerMessage[]>("ticker-messages"),
    apiGet<C.SizeGuide[]>("size-guides"),
    mediaIndex(),
    apiGet<C.StoreSettings>("settings"),
  ]);
  site.phone = settings.phone;
  site.whatsapp = settings.whatsapp;
  const img = (path: string | null) => toImage(media, path);

  const byId = new Map(categories.map((c) => [c.id, c]));
  const rootOf = (id: string): "men" | "women" => {
    let node = byId.get(id);
    while (node?.parentId) node = byId.get(node.parentId);
    return node?.slug === "women" ? "women" : "men";
  };

  // App memakai id angka: nomor urut produk (1, 2, ...). Peta uuid → angka juga dipakai untuk hero dan pesanan.
  numericId.clear();
  products.forEach((p, i) => numericId.set(p.id, i + 1));

  replace(product, products.map((p) => {
    const sizes = SIZE_ORDER.filter((s) => p.variants.some((v) => v.size === s));
    return {
      id: numericId.get(p.id)!, uuid: p.id, slug: p.slug, name: p.name, category: rootOf(p.categoryId),
      image: img(p.imagePrimary), image2: img(p.imageHover ?? p.imagePrimary),
      price: p.price, discount: p.effectiveDiscountPercent,
      stock: p.variants.reduce((sum, v) => sum + Math.max(0, v.available), 0),
      weight: p.weightGram, createdAt: p.createdAt, color: p.color, size: sizes[0] as string, sizes: sizes as string[], sku: p.sku, description: p.description, variants: p.variants.map((v) => ({ id: v.id, size: v.size })),
    };
  }));
  replace(heroSlides, hero.filter((s) => numericId.has(s.productId)).map((s) => ({ productId: numericId.get(s.productId)!, model: img(s.modelImage), tint: s.tint })));
  const editorial = (type: C.EditorialType) => editorials.filter((e) => e.type === type).map((e, i) => ({ id: i + 1, title: e.title, image: img(e.image) }));
  // Di app, "collections" adalah lookbook (editorial bertipe lookbook).
  replace(collections, editorial("lookbook"));
  replace(campaigns, editorial("campaign"));
  replace(stores, storeRows.map((s, i) => ({ id: i + 1, name: s.name, venue: s.venue, address: s.address, phone: s.phone, hours: s.openingHours, image: img(s.image) })));
  replace(ticker, tickerRows.sort((a, b) => a.sortOrder - b.sortOrder).map((m) => m.text));
  replace(sizeGuide, sizeRows.filter((g) => !g.categoryId).map((g) => ({ size: g.size, chest: g.chestCm, length: g.lengthCm })));
  for (const b of bannerRows) banners[b.placement.replace("home_", "") as keyof typeof banners] = img(b.image);
}

const numericId = new Map<string, number>();

// Pesanan dan voucher milik pelanggan: masih contoh lokal sampai login app tersambung ke API.
export type OrderStatus = "awaitingPayment" | "packed" | "shipping" | "completed" | "cancelled" | "returnRequested" | "refunded";

/** Id angka produk di app untuk uuid dari backend. */
export const productIdOf = (uuid: string) => numericId.get(uuid);
