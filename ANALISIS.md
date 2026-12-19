# Analisis Pengujian — standarisasi-coding

## 1. Apa yang diuji?

Modul `src/User.js` diuji lewat 3 test pada `tests/User.test.js`:

| Skenario       | Metode             | Kasus uji                         |
| -------------- | ------------------ | --------------------------------- |
| Tampilan nama  | `getDisplayName()` | Mengembalikan `"Nama (email)"`    |
| Ganti nama     | `changeName()`     | Nama berhasil diperbarui          |
| Validasi input | `changeName("")`   | Melempar error untuk input kosong |

## 2. Mengapa metode itu dipilih?

- `getDisplayName()` adalah method publik yang menampilkan hasil gabungan
  dua field — rawan berubah format, sehingga wajib dikunci dengan assert string.
- `changeName()` menyimpan state object; diuji dari sisi return value DAN
  sisi perubahan state (`user.name`).
- Cabang error (`throw`) diuji terpisah supaya kegagalan validasi tidak
  tersembunyi di balik test bahagia.

## 3. Pola AAA yang digunakan

Setiap test dibagi tiga blok eksplisit:

- **Arrange** — siapkan object `new User(...)`
- **Act** — panggil method yang sedang diuji
- **Assert** — `expect(...).toBe(...)` / `toThrow(...)`

Keuntihan: gagal baca → langsung tahu bagian mana yang bermasalah.

## 4. Batasan (edge case) yang belum diuji

- `changeName(null)`, `changeName(undefined)`, `changeName(123)`
- `getDisplayName()` dengan email kosong
- Spasi berlebih (`"   "`), karakter khusus, emoji pada nama
- Panjang nama berlebihan (ribuan karakter)

## 5. Skenario yang mungkin terlewat

- Konstruktor dipanggil tanpa argumen (`new User()`)
- Email tidak divalidasi formatnya sama sekali (belum ada aturan format)
- Perubahan nama dua kali berturut-turut (konsistensi state)
