// Sample catalogue, kept in step with the website (apps/web/src/features/*/data).
export const banners = {
  journal: require("../../assets/images/banners/journal.webp"),
  menswear: require("../../assets/images/banners/menswear.webp"),
  womenswear: require("../../assets/images/banners/womenswear.webp"),
  quote: require("../../assets/images/banners/quote.webp"),
  join: require("../../assets/images/banners/join.webp"),
};

export const product = [
  {
    id: 1,
    name: "Archive Patch Hoodie",
    category: "men",
    image: require("../../assets/images/products/product-1.webp"),
    image2: require("../../assets/images/products/product-1-detail.webp"),
    price: 549000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Onyx",
    size: "S",
    sizes: ["S", "M", "L", "XL"],
    sku: "SP25BFAB019140L",
    description: { id: "Fleece 330gsm berbulu halus dengan potongan boxy dan sablon patch arsip di dada serta saku.", en: "330gsm brushed fleece in a boxy fit, finished with screen-printed archive patches on the chest and pocket." },
  },
  {
    id: 2,
    name: "Utility Chore Jacket",
    category: "men",
    image: require("../../assets/images/products/product-2.webp"),
    image2: require("../../assets/images/products/product-2-detail.webp"),
    price: 689000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Khaki",
    size: "S",
    sizes: ["S", "M", "L", "XL"],
    sku: "SP25BFAB019141L",
    description: { id: "Twill katun dengan empat saku tempel, ujung lurus, dan kancing bergaya tanduk.", en: "Garment-dyed cotton twill with four patch pockets, a straight hem and horn-effect buttons." },
  },
  {
    id: 3,
    name: "Heart Print Tee",
    category: "men",
    image: require("../../assets/images/products/product-3.webp"),
    image2: require("../../assets/images/products/product-3-detail.webp"),
    price: 229000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Ultraviolet",
    size: "S",
    sizes: ["S", "M", "L", "XL"],
    sku: "SP25BFAB019142L",
    description: { id: "Katun combed 240gsm, longgar di badan, dengan grafis hati timbul di dada.", en: "240gsm combed cotton, relaxed through the body, with a puff-print heart graphic on the chest." },
  },
  {
    id: 4,
    name: "Piqué Long Sleeve Polo",
    category: "men",
    image: require("../../assets/images/products/product-4.webp"),
    image2: require("../../assets/images/products/product-4-detail.webp"),
    price: 399000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Chalk",
    size: "S",
    sizes: ["S", "M", "L", "XL"],
    sku: "SP25BFAB019143L",
    description: { id: "Rajut piqué katun dengan kerah lembut, plaket tiga kancing, dan bordir senada.", en: "Cotton piqué knit with a soft spread collar, three-button placket and a tonal embroidered crest." },
  },
  {
    id: 5,
    name: "Raglan Boxy Crop Tee",
    category: "women",
    image: require("../../assets/images/products/product-5.webp"),
    image2: require("../../assets/images/products/product-5-detail.webp"),
    price: 199000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Off White",
    size: "S",
    sizes: ["XS", "S", "M", "L"],
    sku: "SP25BFAB019144L",
    description: { id: "Lengan raglan pada potongan crop boxy dengan bordir senada di ujung bawah.", en: "Raglan sleeves on a cropped, boxy body with a tonal script embroidered at the hem." },
  },
  {
    id: 6,
    name: "Washed Cropped Trucker",
    category: "women",
    image: require("../../assets/images/products/product-6.webp"),
    image2: require("../../assets/images/products/product-6-detail.webp"),
    price: 599000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Butter",
    size: "S",
    sizes: ["XS", "S", "M", "L"],
    sku: "SP25BFAB019145L",
    description: { id: "Kanvas stone-wash berpotongan crop dengan bahu turun dan manset kancing jepret.", en: "Stone-washed canvas in a cropped length, with dropped shoulders and snap-button cuffs." },
  },
  {
    id: 7,
    name: "Textured Kimono Set",
    category: "women",
    image: require("../../assets/images/products/product-7.webp"),
    image2: require("../../assets/images/products/product-7-detail.webp"),
    price: 749000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Ink",
    size: "S",
    sizes: ["S", "M", "L"],
    sku: "SP25BFAB019146L",
    description: { id: "Kimono terbuka bertekstur dengan celana tali senada. Dijual satu set.", en: "Crinkle-textured open kimono with matching drawstring trousers. Sold as a set." },
  },
  {
    id: 8,
    name: "Union Club Rugby Polo",
    category: "women",
    image: require("../../assets/images/products/product-8.webp"),
    image2: require("../../assets/images/products/product-8-detail.webp"),
    price: 459000,
    discount: 0,
    stock: 10,
    weight: 300,
    color: "Black",
    size: "S",
    sizes: ["XS", "S", "M", "L"],
    sku: "SP25BFAB019147L",
    description: { id: "Polo rugby jersey tebal dengan lambang klub bergaya vintage di dada.", en: "Heavy jersey rugby polo with a vintage club crest printed across the chest." },
  },
];

export type Product = (typeof product)[number];

// model<N> shows product <N>; the tint follows the garment.
export const heroSlides = [
  { productId: 1, model: require("../../assets/images/models/model-1.webp"), tint: "#e4e3e0" },
  { productId: 2, model: require("../../assets/images/models/model-2.webp"), tint: "#ebe0cd" },
  { productId: 3, model: require("../../assets/images/models/model-3.webp"), tint: "#e7dff0" },
  { productId: 4, model: require("../../assets/images/models/model-4.webp"), tint: "#e0e6e3" },
  { productId: 5, model: require("../../assets/images/models/model-5.webp"), tint: "#d9e4ef" },
  { productId: 6, model: require("../../assets/images/models/model-6.webp"), tint: "#efe4c8" },
  { productId: 7, model: require("../../assets/images/models/model-7.webp"), tint: "#e6e0d7" },
  { productId: 8, model: require("../../assets/images/models/model-8.webp"), tint: "#ecdedd" },
];

export const collections = [
  { id: 1, title: "Resort Overshirt", image: require("../../assets/images/collections/collection-1.webp") },
  { id: 2, title: "Embroidered Camp Shirt", image: require("../../assets/images/collections/collection-2.webp") },
  { id: 3, title: "Olive Trench", image: require("../../assets/images/collections/collection-3.webp") },
  { id: 4, title: "Cocoa Tie Dress", image: require("../../assets/images/collections/collection-4.webp") },
  { id: 5, title: "Lounge Tee Set", image: require("../../assets/images/collections/collection-5.webp") },
  { id: 6, title: "Cat-Eye Shades", image: require("../../assets/images/collections/collection-6.webp") },
];

export const campaigns = [
  { id: 1, title: "Neon Hours", image: require("../../assets/images/campaigns/campaign-1.webp") },
  { id: 2, title: "Rock Garden", image: require("../../assets/images/campaigns/campaign-2.webp") },
  { id: 3, title: "Forest Floor", image: require("../../assets/images/campaigns/campaign-3.webp") },
  { id: 4, title: "Quiet House", image: require("../../assets/images/campaigns/campaign-4.webp") },
];

export const stores = [
  { id: 1, name: "Jakarta", address: "Jl. Senopati No. 24, Kebayoran Baru", image: require("../../assets/images/stores/store-1.webp") },
  { id: 2, name: "Bandung", address: "Jl. Braga No. 61, Sumur Bandung", image: require("../../assets/images/stores/store-2.webp") },
  { id: 3, name: "Surabaya", address: "Tunjungan Plaza 6, Level 2", image: require("../../assets/images/stores/store-3.webp") },
  { id: 4, name: "Bali", address: "Jl. Batu Mejan, Canggu", image: require("../../assets/images/stores/store-4.webp") },
];

export type OrderStatus = "awaitingPayment" | "packed" | "shipping" | "completed";

// Dummy records, same as the website. Recipient details are placeholders, not a real person.
const recipient = { address: "Jl. Contoh No. 1, Depok, Jawa Barat 16400, Indonesia", phone: "0800-0000-0000" };

export const orders = [
  {
    invoice: "LMA-20250702-249275",
    status: "awaitingPayment" as OrderStatus,
    createdAt: "2025-07-02T09:49:00+07:00",
    lines: [{ productId: 1, size: "S", quantity: 1 }],
    shippingCost: 0,
    discount: 0,
    courier: "SiCepat REG",
    trackingNumber: null as string | null,
    recipient,
  },
  {
    invoice: "LMA-20250615-118204",
    status: "completed" as OrderStatus,
    createdAt: "2025-06-15T14:10:00+07:00",
    lines: [{ productId: 5, size: "M", quantity: 2 }],
    shippingCost: 0,
    discount: 0,
    courier: "JNE REG",
    trackingNumber: "CONTOH-000123" as string | null,
    recipient,
  },
];

export const vouchers = [
  {
    code: "DV-F140",
    percentOff: 25,
    validUntil: "2027-01-20",
    title: { id: "Diskon ongkir untuk pembelian pertama", en: "Delivery discount on your first purchase" },
  },
];
