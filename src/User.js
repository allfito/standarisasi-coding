/**
 * Model representasi seorang pengguna aplikasi.
 *
 * Setiap instance menyimpan nama dan email yang sudah distandarisasi
 * (dipangkas spasi di awal/akhir) sehingga aman ditampilkan langsung.
 */
class User {
  /**
   * Membuat instance User baru dengan validasi input.
   *
   * @param {string} name - Nama lengkap pengguna (wajib non-kosong).
   * @param {string} email - Alamat email pengguna (wajib non-kosong).
   * @throws {Error} Jika name atau email bukan string non-kosong.
   */
  constructor(name, email) {
    User.#assertNonEmptyString(name, "name");
    User.#assertNonEmptyString(email, "email");
    this.name = name.trim();
    this.email = email.trim();
  }

  /**
   * Mengembalikan nama tampilan berformat "nama (email)".
   *
   * @returns {string} Representasi tampilan pengguna.
   */
  getDisplayName() {
    return `${this.name} (${this.email})`;
  }

  /**
   * Mengganti nama pengguna setelah validasi dan normalisasi spasi.
   *
   * Nama dipangkas (trim) terlebih dahulu, sehingga input seperti "   "
   * ditolak dengan error, bukan lolos menjadi string kosong.
   *
   * @param {string} newName - Nama baru (wajib non-kosong setelah trim).
   * @returns {string} Nama baru yang sudah dipangkas.
   * @throws {Error} Jika newName bukan string non-kosong.
   */
  changeName(newName) {
    if (typeof newName !== "string") {
      throw new Error("Name must be a non-empty string");
    }
    const normalizedName = newName.trim();
    if (normalizedName.length === 0) {
      throw new Error("Name must be a non-empty string");
    }
    this.name = normalizedName;
    return this.name;
  }

  /**
   * Validasi bersama untuk field teks wajib milik kelas User.
   *
   * @param {*} value - Nilai yang akan divalidasi.
   * @param {string} field - Nama field untuk konteks pesan error.
   * @throws {Error} Jika value bukan string non-kosong.
   */
  static #assertNonEmptyString(value, field) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new Error(`${field} must be a non-empty string`);
    }
  }
}

module.exports = User;
