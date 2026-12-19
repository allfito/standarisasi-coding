/** Skala pembulatan harga: 10^2 (2 di belakang koma). */
const PRICE_SCALE = 100;
/** Batas atas diskon dalam persen. */
const DISCOUNT_PERCENT_MAX = 100;

/**
 * Keranjang belanja sederhana.
 *
 * Menambah/menghapus item, menghitung jumlah barang dan total harga
 * setelah diskon. Semua angka harga dibulatkan ke 2 desimal agar
 * bebas dari galat floating point.
 */
class ShoppingCart {
  /** Membuat keranjang kosong tanpa diskon. */
  constructor() {
    this.items = [];
    this.discount = 0;
  }

  /**
   * Menambahkan satu jenis item ke keranjang.
   *
   * @param {string} name - Nama item (wajib non-kosong).
   * @param {number} price - Harga satuan (harus bilangan positif).
   * @param {number} [quantity=1] - Jumlah item (bilangan bulat positif).
   * @throws {Error} Jika name, price, atau quantity tidak valid.
   */
  addItem(name, price, quantity = 1) {
    ShoppingCart.#assertItemName(name);
    ShoppingCart.#assertItemPrice(price);
    ShoppingCart.#assertItemQuantity(quantity);
    this.items.push({ name, price, quantity });
  }

  /**
   * Menghapus item pertama dengan nama tertentu dari keranjang.
   *
   * @param {string} name - Nama item yang akan dihapus.
   * @returns {boolean} true jika ada item yang dihapus.
   */
  removeItem(name) {
    const before = this.items.length;
    this.items = this.items.filter((item) => item.name !== name);
    return this.items.length < before;
  }

  /**
   * Menjumlahkan seluruh quantity item di keranjang.
   *
   * @returns {number} Total jumlah barang (0 jika keranjang kosong).
   */
  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Menghitung total harga setelah diskon, dibulatkan ke 2 desimal.
   *
   * @returns {number} Total harga akhir (0 jika keranjang kosong).
   */
  getTotalPrice() {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const discountRatio = this.discount / DISCOUNT_PERCENT_MAX;
    const total = subtotal - subtotal * discountRatio;
    return Math.round(total * PRICE_SCALE) / PRICE_SCALE;
  }

  /**
   * Menerapkan diskon persen untuk seluruh item.
   *
   * @param {number} percent - Persentase diskon (0 sampai 100).
   * @throws {Error} Jika percent di luar rentang 0-100.
   */
  applyDiscount(percent) {
    ShoppingCart.#assertDiscountPercent(percent);
    this.discount = percent;
  }

  /** Mengosongkan keranjang dan mereset diskon ke 0. */
  clear() {
    this.items = [];
    this.discount = 0;
  }

  /**
   * Validasi nama item.
   *
   * @param {string} name - Nama item yang akan divalidasi.
   * @throws {Error} Jika name bukan string non-kosong.
   */
  static #assertItemName(name) {
    if (typeof name !== "string" || name.trim().length === 0) {
      throw new Error("Item name must be a non-empty string");
    }
  }

  /**
   * Validasi harga satuan.
   *
   * @param {number} price - Harga yang akan divalidasi.
   * @throws {Error} Jika price bukan angka positif.
   */
  static #assertItemPrice(price) {
    if (typeof price !== "number" || price <= 0) {
      throw new Error("Price must be a positive number");
    }
  }

  /**
   * Validasi jumlah item.
   *
   * @param {number} quantity - Jumlah yang akan divalidasi.
   * @throws {Error} Jika quantity bukan bilangan bulat positif.
   */
  static #assertItemQuantity(quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }
  }

  /**
   * Validasi persentase diskon.
   *
   * @param {number} percent - Persentase yang akan divalidasi.
   * @throws {Error} Jika percent di luar rentang 0-100.
   */
  static #assertDiscountPercent(percent) {
    if (
      typeof percent !== "number" ||
      percent < 0 ||
      percent > DISCOUNT_PERCENT_MAX
    ) {
      throw new Error(`Discount must be between 0 and ${DISCOUNT_PERCENT_MAX}`);
    }
  }
}

module.exports = ShoppingCart;
