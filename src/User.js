class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  getDisplayName() {
    return `${this.name} (${this.email})`;
  }

  changeName(newName) {
    if (!newName || typeof newName !== "string") {
      throw new Error("Name must be a non-empty string");
    }
    this.name = newName.trim();
    return this.name;
  }
}

module.exports = User;
