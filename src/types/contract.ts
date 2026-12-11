// Tipe TypeScript Lumora. DIHASILKAN dari model/entities.mjs oleh `npm run build`. Jangan ubah manual.
// Semua nilai ID adalah UUID (string), uang adalah Rupiah bulat, waktu adalah ISO 8601 UTC.

export type LocalizedText = { id: string; en: string };

export type ProductStatus = "draft" | "active" | "archived";
export type size = "XS" | "S" | "M" | "L" | "XL";
export type StockMovementType = "receipt" | "reservation" | "release" | "sale" | "return" | "adjustment" | "damage";
export type StoreCreditTransactionReason = "return" | "goodwill" | "used" | "expired";
export type ReviewStatus = "pending" | "published" | "hidden";
export type SupportTicketPriority = "low" | "normal" | "high";
export type SupportTicketStatus = "open" | "in_progress" | "closed";
export type VoucherDiscountType = "percent" | "amount" | "shipping";
export type VoucherAudience = "all" | "first_order" | "tier";
export type paymentMethod = "card" | "virtual_account" | "qris" | "ewallet";
export type OrderStatus = "pending_payment" | "packed" | "shipped" | "completed" | "cancelled" | "return_requested" | "refunded";
export type PaymentStatus = "pending" | "paid" | "failed" | "expired" | "refunded" | "partially_refunded";
export type ReturnRequestResolution = "refund" | "store_credit" | "exchange";
export type ReturnRequestStatus = "requested" | "approved" | "rejected" | "received" | "completed";
export type RefundDestination = "original_payment" | "store_credit";
export type RefundStatus = "requested" | "paid" | "failed";
export type ShipmentStatus = "pending" | "shipped" | "in_transit" | "delivered" | "returned";
export type BannerPlacement = "home_journal" | "home_menswear" | "home_womenswear" | "home_quote" | "home_join";
export type channel = "all" | "web" | "app";
export type EditorialType = "campaign" | "lookbook";
export type PopupAudience = "all" | "guest";
export type NotificationCampaignChannel = "push" | "email" | "whatsapp";
export type NotificationCampaignAudience = "all" | "members" | "gold_plus" | "inactive_90d";
export type NotificationCampaignStatus = "draft" | "scheduled" | "sent" | "cancelled";

/** Pohon kategori (maksimal 2 tingkat). Kategori utama: Pria dan Wanita; anaknya subkategori. */
export interface Category {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Induk; kosong untuk kategori utama */
  parentId: string | null;
  /** Nama kategori */
  name: LocalizedText;
  /** Bagian URL, huruf kecil dan tanda hubung */
  slug: string;
  /** Deskripsi */
  description: LocalizedText | null;
  /** Path gambar di penyimpanan media */
  image: string | null;
  /** Urutan tampil */
  sortOrder: number;
  /** Tampil di toko */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Kumpulan produk bertema (mis. SS27). Berbeda dengan editorial/lookbook yang berisi foto dan cerita. */
export interface Collection {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Nama koleksi */
  name: LocalizedText;
  /** Bagian URL */
  slug: string;
  /** Deskripsi */
  description: LocalizedText | null;
  /** Gambar sampul */
  image: string | null;
  /** Urutan tampil */
  sortOrder: number;
  /** Tampil di toko */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Produk. Stok tidak di sini, melainkan per ukuran di productVariants. */
export interface Product {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kode produk (induk dari SKU varian) */
  sku: string;
  /** Bagian URL */
  slug: string;
  /** Nama produk (tidak diterjemahkan) */
  name: string;
  /** Kategori paling spesifik (subkategori) */
  categoryId: string;
  /** Nama warna */
  color: string;
  /** Deskripsi dua bahasa */
  description: LocalizedText;
  /** Harga normal sebelum diskon */
  price: number;
  /** Diskon produk, 0 sampai 100 */
  discountPercent: number;
  /** Modal/HPP, hanya untuk backoffice */
  cost: number | null;
  /** Berat per unit, gram, dasar ongkir */
  weightGram: number;
  /** Foto utama */
  imagePrimary: string;
  /** Foto detail/hover */
  imageHover: string | null;
  /** Tampil di bagian Pilihan Kami */
  isFeatured: boolean;
  /** Hanya active yang tampil di toko */
  status: ProductStatus;
  /** Judul halaman */
  seoTitle: string | null;
  /** Deskripsi meta */
  seoDescription: string | null;
  /** Hapus lunak */
  deletedAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Relasi banyak-ke-banyak produk dan koleksi. */
export interface ProductCollection {
  /** Produk */
  productId: string;
  /** Koleksi */
  collectionId: string;
  /** Urutan dalam koleksi */
  sortOrder: number;
}

/** Satu ukuran dari satu produk. Stok tersedia = stockOnHand - stockReserved. */
export interface ProductVariant {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Produk */
  productId: string;
  /** Ukuran */
  size: size;
  /** SKU varian: SKU produk + ukuran */
  sku: string;
  /** Fisik di gudang, termasuk yang sedang ditahan untuk pesanan belum bayar */
  stockOnHand: number;
  /** Ditahan untuk pesanan yang belum dibayar */
  stockReserved: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Buku besar stok, hanya ditambah, tidak pernah diubah. stockOnHand = jumlah onHandDelta; stockReserved = jumlah reservedDelta. */
export interface StockMovement {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Varian */
  variantId: string;
  /** receipt: barang masuk; reservation: pesanan dibuat; release: pesanan batal sebelum bayar; sale: dibayar; return: barang retur kembali */
  type: StockMovementType;
  /** Perubahan stok fisik */
  onHandDelta: number;
  /** Perubahan stok tertahan */
  reservedDelta: number;
  /** Pesanan terkait */
  orderId: string | null;
  /** Keterangan */
  reason: string | null;
  /** Staf pelaku; kosong jika oleh sistem */
  actorId: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
}

/** Tabel ukuran dalam cm untuk halaman produk. */
export interface SizeGuide {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kategori utama; kosong berlaku umum */
  categoryId: string | null;
  /** Ukuran */
  size: size;
  /** Lebar dada */
  chestCm: number;
  /** Panjang */
  lengthCm: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Diskon terjadwal per produk. Diskon efektif = yang terbesar antara discountPercent produk dan flash sale aktif. */
export interface FlashSale {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Nama */
  name: LocalizedText;
  /** Produk */
  productId: string;
  /** Diskon */
  discountPercent: number;
  /** Batas unit yang dijual dengan harga ini */
  stockLimit: number;
  /** Mulai */
  startsAt: string;
  /** Selesai */
  endsAt: string;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Level member. Level pelanggan dihitung dari total belanja pesanan selesai 12 bulan terakhir. */
export interface MemberTier {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** member, silver, gold, platinum */
  code: string;
  /** Nama */
  name: string;
  /** Minimal belanja 12 bulan */
  minSpend: number;
  /** Diskon member */
  discountPercent: number;
  /** Gratis ongkir */
  freeShipping: boolean;
  /** Urutan naik level */
  sortOrder: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Akun pelanggan. Dipakai bersama oleh web dan app. */
export interface Customer {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Huruf kecil, unik */
  email: string;
  /** Nama depan */
  firstName: string;
  /** Nama belakang */
  lastName: string;
  /** Nomor ponsel */
  phone: string;
  /** Tanggal lahir; usia minimal 18 tahun */
  birthDate: string | null;
  /** Level saat ini (hasil hitung, disimpan sebagai cache) */
  tierId: string;
  /** Saldo kredit toko; harus sama dengan jumlah storeCreditTransactions */
  storeCreditBalance: number;
  /** Setuju menerima promosi */
  marketingOptIn: boolean;
  /** Akun aktif */
  isActive: boolean;
  /** Login terakhir */
  lastLoginAt: string | null;
  /** Hapus lunak */
  deletedAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Buku alamat. Pesanan menyalin alamat saat dibuat, jadi mengubah di sini tidak memengaruhi pesanan lama. */
export interface CustomerAddress {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pemilik */
  customerId: string;
  /** Rumah, Kantor, dst. */
  label: string;
  /** Penerima */
  recipientName: string;
  /** Telepon penerima */
  phone: string;
  /** Jalan dan nomor */
  street: string;
  /** Kecamatan */
  district: string;
  /** Kota/kabupaten */
  city: string;
  /** Provinsi */
  province: string;
  /** Kode pos, 5 digit */
  postalCode: string;
  /** Negara */
  country: string;
  /** Alamat utama */
  isDefault: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Buku besar kredit toko (berlaku 6 bulan sejak diterbitkan). Hanya ditambah. */
export interface StoreCreditTransaction {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pelanggan */
  customerId: string;
  /** Positif: masuk; negatif: dipakai/kedaluwarsa */
  amount: number;
  /** Sebab */
  reason: StoreCreditTransactionReason;
  /** Pesanan terkait */
  orderId: string | null;
  /** Kedaluwarsa untuk kredit masuk */
  expiresAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
}

/** Daftar favorit pelanggan. */
export interface WishlistItem {
  /** Pelanggan */
  customerId: string;
  /** Produk */
  productId: string;
  /** Waktu dibuat (UTC) */
  createdAt: string;
}

/** Ulasan produk, hanya dari pembeli (orderItemId wajib untuk ulasan asli). Tayang setelah dimoderasi. */
export interface Review {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Produk */
  productId: string;
  /** Penulis */
  customerId: string;
  /** Barang yang dibeli */
  orderItemId: string | null;
  /** 1 sampai 5 */
  rating: number;
  /** Isi */
  comment: string;
  /** Moderasi */
  status: ReviewStatus;
  /** Balasan toko */
  reply: string | null;
  /** Waktu balasan */
  repliedAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Tiket bantuan pelanggan. */
export interface SupportTicket {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Mis. TK-1001 */
  ticketNumber: string;
  /** Pelanggan */
  customerId: string;
  /** Pesanan terkait */
  orderId: string | null;
  /** Subjek */
  subject: string;
  /** Pesan */
  message: string;
  /** Prioritas */
  priority: SupportTicketPriority;
  /** Status */
  status: SupportTicketStatus;
  /** Balasan */
  reply: string | null;
  /** Ditangani oleh */
  assignedToId: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pelanggan buletin (boleh belum punya akun). */
export interface NewsletterSubscriber {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Huruf kecil, unik */
  email: string;
  /** Masih berlangganan */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Voucher. Satu pesanan maksimal satu voucher. Jumlah terpakai dihitung dari voucherRedemptions, tidak disimpan. */
export interface Voucher {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kode, huruf besar */
  code: string;
  /** Judul */
  title: LocalizedText;
  /** Deskripsi */
  description: LocalizedText | null;
  /** percent: persen dari subtotal; amount: nominal; shipping: potongan ongkir */
  discountType: VoucherDiscountType;
  /** Persen (0-100) atau Rupiah, tergantung jenis */
  value: number;
  /** Batas potongan untuk jenis percent */
  maxDiscount: number | null;
  /** Minimal belanja */
  minSpend: number;
  /** Kuota total; kosong tanpa batas */
  quota: number | null;
  /** Batas per pelanggan */
  perCustomerLimit: number;
  /** Siapa yang boleh memakai */
  audience: VoucherAudience;
  /** Wajib jika audience tier */
  tierId: string | null;
  /** Mulai */
  startsAt: string;
  /** Selesai */
  endsAt: string;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Kartu hadiah. */
export interface GiftCard {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kode */
  code: string;
  /** Nilai awal */
  initialAmount: number;
  /** Saldo */
  balance: number;
  /** Penerima */
  recipientEmail: string | null;
  /** Kedaluwarsa */
  expiresAt: string;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Metode pembayaran yang dibuka di checkout. */
export interface PaymentMethod {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kode metode */
  code: paymentMethod;
  /** Nama tampil */
  name: string;
  /** Dibuka di checkout */
  isActive: boolean;
  /** Urutan */
  sortOrder: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pesanan. Harga, diskon, dan alamat disalin saat dibuat. Pembayaran dan pengiriman ada di tabel sendiri. */
export interface Order {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Nomor invoice, mis. LMA-20261208-249275 */
  orderNumber: string;
  /** Pembeli */
  customerId: string;
  /** Siklus pesanan; lihat docs/order-lifecycle.md */
  status: OrderStatus;
  /** Jumlah harga barang setelah diskon produk/flash sale */
  itemsSubtotal: number;
  /** Voucher yang dipakai */
  voucherId: string | null;
  /** Potongan voucher (bukan ongkir) */
  voucherDiscount: number;
  /** Potongan level member */
  memberDiscount: number;
  /** Ongkir sebelum potongan */
  shippingFee: number;
  /** Potongan ongkir (gratis ongkir atau voucher ongkir) */
  shippingDiscount: number;
  /** Total yang dibayar */
  grandTotal: number;
  /** Salinan alamat saat pesanan dibuat */
  shippingAddress: { recipientName: string; phone: string; street: string; district: string; city: string; province: string; postalCode: string; country: string };
  /** Catatan pembeli */
  customerNote: string | null;
  /** Catatan staf, tidak tampil ke pembeli */
  internalNote: string | null;
  /** Waktu dibuat */
  placedAt: string;
  /** Batas bayar; lewat dari ini pesanan otomatis batal */
  paymentExpiresAt: string | null;
  /** Selesai */
  completedAt: string | null;
  /** Dibatalkan */
  cancelledAt: string | null;
  /** Alasan batal */
  cancelReason: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Baris pesanan. Nama, SKU, dan harga disalin saat beli, sehingga perubahan produk tidak mengubah pesanan lama. */
export interface OrderItem {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesanan */
  orderId: string;
  /** Varian yang dibeli */
  variantId: string;
  /** Produk */
  productId: string;
  /** Nama saat beli */
  productName: string;
  /** SKU varian saat beli */
  sku: string;
  /** Ukuran */
  size: size;
  /** Warna */
  color: string;
  /** Harga normal saat beli */
  unitPrice: number;
  /** Diskon efektif saat beli */
  discountPercent: number;
  /** Harga satuan setelah diskon */
  finalUnitPrice: number;
  /** Jumlah */
  quantity: number;
  /** finalUnitPrice x quantity */
  lineTotal: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Percobaan pembayaran. Satu pesanan boleh punya beberapa (mis. gagal lalu coba metode lain). */
export interface Payment {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesanan */
  orderId: string;
  /** Metode */
  method: paymentMethod;
  /** Penyedia pembayaran */
  provider: string | null;
  /** ID transaksi di penyedia */
  providerReference: string | null;
  /** Status */
  status: PaymentStatus;
  /** Jumlah yang ditagih */
  amount: number;
  /** Waktu bayar */
  paidAt: string | null;
  /** Batas bayar */
  expiresAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pemakaian voucher; satu baris per pesanan. */
export interface VoucherRedemption {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Voucher */
  voucherId: string;
  /** Pelanggan */
  customerId: string;
  /** Pesanan */
  orderId: string;
  /** Potongan yang diberikan */
  amount: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
}

/** Permintaan retur/tukar. Diajukan maksimal 14 hari setelah barang diterima; barang diskon tidak dapat diretur. */
export interface ReturnRequest {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesanan */
  orderId: string;
  /** Alasan */
  reason: string;
  /** Penyelesaian yang diminta/disetujui */
  resolution: ReturnRequestResolution;
  /** Status */
  status: ReturnRequestStatus;
  /** Staf pemutus */
  decidedById: string | null;
  /** Waktu putus */
  decidedAt: string | null;
  /** Catatan staf */
  note: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pengembalian dana ke metode asal atau kredit toko. */
export interface Refund {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesanan */
  orderId: string;
  /** Pembayaran asal */
  paymentId: string | null;
  /** Retur terkait; kosong untuk pembatalan */
  returnRequestId: string | null;
  /** Jumlah */
  amount: number;
  /** Tujuan */
  destination: RefundDestination;
  /** Status */
  status: RefundStatus;
  /** Waktu diproses */
  processedAt: string | null;
  /** Staf pemroses */
  processedById: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Kurir dan layanannya. */
export interface ShippingMethod {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** jne, sicepat */
  courierCode: string;
  /** Nama kurir */
  courierName: string;
  /** reg, yes */
  serviceCode: string;
  /** Nama layanan */
  serviceName: string;
  /** Dibuka di checkout */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Kelompok provinsi untuk tarif. */
export interface ShippingZone {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Nama zona */
  name: string;
  /** Daftar provinsi */
  provinces: string[];
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Tarif = baseFee + perKgFee x kg (dibulatkan ke atas). Berat = jumlah weightGram x quantity. */
export interface ShippingRate {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Zona */
  zoneId: string;
  /** Layanan */
  methodId: string;
  /** Tarif dasar (kg pertama) */
  baseFee: number;
  /** Tambahan per kg berikutnya */
  perKgFee: number;
  /** Estimasi tercepat */
  etaMinDays: number;
  /** Estimasi terlama */
  etaMaxDays: number;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pengiriman satu pesanan. Dibuat saat pesanan mulai dikemas; resi diisi saat dikirim. */
export interface Shipment {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesanan */
  orderId: string;
  /** Layanan */
  methodId: string;
  /** Nomor resi */
  trackingNumber: string | null;
  /** Status */
  status: ShipmentStatus;
  /** Ongkir; sama dengan orders.shippingFee */
  fee: number;
  /** Berat total */
  weightGram: number;
  /** Dikirim */
  shippedAt: string | null;
  /** Diterima */
  deliveredAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Banner beranda. Tayang jika isActive dan tanggal sedang berlaku. */
export interface Banner {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Judul */
  title: LocalizedText;
  /** Posisi */
  placement: BannerPlacement;
  /** Gambar */
  image: string;
  /** Tujuan */
  link: string;
  /** Web, app, atau keduanya */
  channel: channel;
  /** Urutan */
  sortOrder: number;
  /** Mulai */
  startsAt: string;
  /** Selesai */
  endsAt: string;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Slide hero beranda: foto model yang menampilkan satu produk. */
export interface HeroSlide {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Produk yang ditampilkan */
  productId: string;
  /** Foto model */
  modelImage: string;
  /** Warna latar, hex */
  tint: string;
  /** Web, app, atau keduanya */
  channel: channel;
  /** Urutan */
  sortOrder: number;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Konten editorial: campaign dan lookbook. */
export interface Editorial {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Jenis */
  type: EditorialType;
  /** Bagian URL */
  slug: string;
  /** Judul */
  title: string;
  /** Ringkasan */
  summary: LocalizedText;
  /** Gambar */
  image: string;
  /** Tanggal terbit */
  publishedAt: string;
  /** Tayang */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Teks berjalan di atas beranda. */
export interface TickerMessage {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pesan */
  text: LocalizedText;
  /** Urutan */
  sortOrder: number;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pop-up pengumuman. */
export interface Popup {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Judul */
  title: LocalizedText;
  /** Gambar */
  image: string | null;
  /** Tujuan */
  link: string | null;
  /** Target */
  audience: PopupAudience;
  /** Mulai */
  startsAt: string;
  /** Selesai */
  endsAt: string;
  /** Aktif */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Susunan bagian beranda: bisa diurutkan dan dimatikan. */
export interface HomeSection {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** hero, ticker, featured, journal, departments, lookbook, quote, stores, join */
  code: string;
  /** Nama internal */
  title: string;
  /** Urutan */
  sortOrder: number;
  /** Tampil */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Halaman statis dan legal. Isi berupa bagian (judul dan paragraf) per bahasa. */
export interface Page {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** about, terms-of-service, privacy-policy */
  slug: string;
  /** Judul */
  title: LocalizedText;
  /** Objek {id: Section[], en: Section[]} */
  content: { id: Array<{ heading: string; paragraphs: Array<string> }>; en: Array<{ heading: string; paragraphs: Array<string> }> };
  /** Tayang */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pertanyaan umum. */
export interface Faq {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Pertanyaan */
  question: LocalizedText;
  /** Jawaban */
  answer: LocalizedText;
  /** Urutan */
  sortOrder: number;
  /** Tayang */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Toko fisik. */
export interface Store {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Kota/nama */
  name: string;
  /** Lokasi singkat */
  venue: string;
  /** Alamat */
  address: string;
  /** Telepon */
  phone: string;
  /** Jam buka */
  openingHours: Array<{ days: "weekdays" | "sunday"; open: string; close: string }>;
  /** Foto */
  image: string | null;
  /** Urutan */
  sortOrder: number;
  /** Tampil */
  isActive: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pustaka media. Berkas disimpan di penyimpanan objek; tabel ini mencatat path-nya. Kolom gambar di tabel lain berisi path ini. */
export interface MediaAsset {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Path unik di penyimpanan */
  path: string;
  /** Nama berkas */
  name: string;
  /** Jenis berkas */
  mimeType: string;
  /** Lebar px */
  width: number | null;
  /** Tinggi px */
  height: number | null;
  /** Ukuran */
  sizeBytes: number | null;
  /** Teks alternatif */
  altText: LocalizedText | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Pesan terjadwal ke pelanggan (push, email, WhatsApp). */
export interface NotificationCampaign {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Judul */
  title: string;
  /** Isi */
  message: string;
  /** Kanal */
  channel: NotificationCampaignChannel;
  /** Target */
  audience: NotificationCampaignAudience;
  /** Jadwal kirim */
  scheduledAt: string;
  /** Terkirim */
  sentAt: string | null;
  /** Status */
  status: NotificationCampaignStatus;
  /** Pembuat */
  createdById: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Role staf dan izinnya. */
export interface StaffRole {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** superadmin, manager, content, warehouse, cs, finance */
  code: string;
  /** Nama */
  name: string;
  /** Kode izin; lihat docs/permissions.md */
  permissions: string[];
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Akun staf backoffice, terpisah dari akun pelanggan. */
export interface StaffUser {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Huruf kecil, unik */
  email: string;
  /** Nama */
  name: string;
  /** Role */
  roleId: string;
  /** Boleh login */
  isActive: boolean;
  /** Login terakhir */
  lastLoginAt: string | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Jejak aktivitas staf. Hanya ditambah. */
export interface AuditLog {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Staf; kosong untuk sistem */
  actorId: string | null;
  /** create, update, delete, login, ... */
  action: string;
  /** Nama tabel */
  entity: string;
  /** ID baris */
  entityId: string | null;
  /** Ringkasan */
  summary: string;
  /** Data sebelum dan sesudah */
  metadata: unknown | null;
  /** Waktu dibuat (UTC) */
  createdAt: string;
}

/** Pengaturan toko (satu baris). Aturan dari Syarat & Ketentuan disimpan di sini agar tidak hardcode di web dan app. */
export interface StoreSettings {
  /** Kunci utama (UUID, dibuat backend, disarankan v7) */
  id: string;
  /** Email support */
  supportEmail: string;
  /** Telepon */
  phone: string;
  /** WhatsApp, format internasional tanpa + */
  whatsapp: string;
  /** Alamat kantor */
  address: string;
  /** Gratis ongkir jika subtotal setelah diskon >= ini */
  freeShippingThreshold: number;
  /** Batas waktu bayar */
  paymentDeadlineHours: number;
  /** Pembatalan oleh pembeli dengan refund penuh */
  cancelWindowHours: number;
  /** Batas pengajuan retur sejak diterima */
  returnWindowDays: number;
  /** Masa berlaku kredit toko */
  storeCreditValidMonths: number;
  /** Usia minimal pendaftaran */
  minAge: number;
  /** Stok dianggap menipis */
  lowStockThreshold: number;
  /** Tutup sementara */
  maintenanceMode: boolean;
  /** Waktu dibuat (UTC) */
  createdAt: string;
  /** Waktu diubah (UTC) */
  updatedAt: string;
}

/** Nama koleksi data di folder data/ untuk setiap tipe. */
export interface Dataset {
  categories: Category[];
  collections: Collection[];
  products: Product[];
  productCollections: ProductCollection[];
  productVariants: ProductVariant[];
  stockMovements: StockMovement[];
  sizeGuides: SizeGuide[];
  flashSales: FlashSale[];
  memberTiers: MemberTier[];
  customers: Customer[];
  customerAddresses: CustomerAddress[];
  storeCreditTransactions: StoreCreditTransaction[];
  wishlistItems: WishlistItem[];
  reviews: Review[];
  supportTickets: SupportTicket[];
  newsletterSubscribers: NewsletterSubscriber[];
  vouchers: Voucher[];
  giftCards: GiftCard[];
  paymentMethods: PaymentMethod[];
  orders: Order[];
  orderItems: OrderItem[];
  payments: Payment[];
  voucherRedemptions: VoucherRedemption[];
  returnRequests: ReturnRequest[];
  refunds: Refund[];
  shippingMethods: ShippingMethod[];
  shippingZones: ShippingZone[];
  shippingRates: ShippingRate[];
  shipments: Shipment[];
  banners: Banner[];
  heroSlides: HeroSlide[];
  editorials: Editorial[];
  tickerMessages: TickerMessage[];
  popups: Popup[];
  homeSections: HomeSection[];
  pages: Page[];
  faqs: Faq[];
  stores: Store[];
  mediaAssets: MediaAsset[];
  notificationCampaigns: NotificationCampaign[];
  staffRoles: StaffRole[];
  staffUsers: StaffUser[];
  auditLogs: AuditLog[];
  storeSettings: StoreSettings[];
}
