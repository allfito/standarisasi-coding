const ShoppingCart = require("../src/ShoppingCart");

describe("ShoppingCart", () => {
  // --- addItem (5 test) ---
  test("addItem menambahkan item ke keranjang", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000);
    expect(cart.items).toHaveLength(1);
  });

  test("addItem menyimpan nama, harga, dan jumlah", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000, 2);
    expect(cart.items[0]).toEqual({ name: "Apel", price: 5000, quantity: 2 });
  });

  test("addItem melempar error jika nama kosong", () => {
    const cart = new ShoppingCart();
    expect(() => cart.addItem("", 5000)).toThrow(
      "Item name must be a non-empty string",
    );
  });

  test("addItem melempar error jika harga negatif", () => {
    const cart = new ShoppingCart();
    expect(() => cart.addItem("Apel", -100)).toThrow(
      "Price must be a positive number",
    );
  });

  test("addItem melempar error jika jumlah bukan bilangan bulat positif", () => {
    const cart = new ShoppingCart();
    expect(() => cart.addItem("Apel", 5000, 1.5)).toThrow(
      "Quantity must be a positive integer",
    );
  });

  // --- removeItem (3 test) ---
  test("removeItem menghapus item berdasarkan nama", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000);
    cart.removeItem("Apel");
    expect(cart.items).toHaveLength(0);
  });

  test("removeItem mengembalikan true jika item ditemukan", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000);
    expect(cart.removeItem("Apel")).toBe(true);
  });

  test("removeItem mengembalikan false jika item tidak ada", () => {
    const cart = new ShoppingCart();
    expect(cart.removeItem("Mangga")).toBe(false);
  });

  // --- getTotalItems (2 test) ---
  test("getTotalItems menjumlahkan seluruh quantity", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000, 2);
    cart.addItem("Pisang", 3000, 3);
    expect(cart.getTotalItems()).toBe(5);
  });

  test("getTotalItems kosong adalah 0", () => {
    const cart = new ShoppingCart();
    expect(cart.getTotalItems()).toBe(0);
  });

  // --- getTotalPrice (3 test) ---
  test("getTotalPrice menghitung subtotal tanpa diskon", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000, 2);
    expect(cart.getTotalPrice()).toBe(10000);
  });

  test("getTotalPrice menerapkan diskon", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 100000, 1);
    cart.applyDiscount(10);
    expect(cart.getTotalPrice()).toBe(90000);
  });

  test("getTotalPrice keranjang kosong adalah 0", () => {
    const cart = new ShoppingCart();
    expect(cart.getTotalPrice()).toBe(0);
  });

  // --- applyDiscount + clear (2 test) ---
  test("applyDiscount melempar error jika persen di luar 0-100", () => {
    const cart = new ShoppingCart();
    expect(() => cart.applyDiscount(150)).toThrow(
      "Discount must be between 0 and 100",
    );
  });

  test("clear mengosongkan keranjang dan mereset diskon", () => {
    const cart = new ShoppingCart();
    cart.addItem("Apel", 5000);
    cart.applyDiscount(10);
    cart.clear();
    expect(cart.items).toHaveLength(0);
    expect(cart.getTotalPrice()).toBe(0);
  });
});
