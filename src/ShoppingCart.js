class ShoppingCart {
  constructor() {
    this.items = [];
    this.discount = 0;
  }

  addItem(name, price, quantity = 1) {
    if (!name || typeof name !== "string") {
      throw new Error("Item name must be a non-empty string");
    }
    if (typeof price !== "number" || price <= 0) {
      throw new Error("Price must be a positive number");
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }
    this.items.push({ name, price, quantity });
  }

  removeItem(name) {
    const before = this.items.length;
    this.items = this.items.filter((item) => item.name !== name);
    return this.items.length < before;
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice() {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return subtotal - subtotal * (this.discount / 100);
  }

  applyDiscount(percent) {
    if (typeof percent !== "number" || percent < 0 || percent > 100) {
      throw new Error("Discount must be between 0 and 100");
    }
    this.discount = percent;
  }

  clear() {
    this.items = [];
    this.discount = 0;
  }
}

module.exports = ShoppingCart;
