// 1. Definisi interface
interface Book {
  id: number;
  judul: string;
  kategori: string;
  harga: number;
  stok: number;
}

// 2. Data buku
const books: Book[] = [
  { id: 1, judul: "TS Dasar", kategori: "Pemrograman", harga: 150000, stok: 10 },
  { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
  { id: 3, judul: "Data Structures", kategori: "Ilmu Komputer", harga: 180000, stok: 8 },
  { id: 4, judul: "React JS", kategori: "Web", harga: 220000, stok: 12 },
  { id: 5, judul: "AI Dasar", kategori: "Ilmu Komputer", harga: 250000, stok: 4 }
];

// 1. Daftar buku berdasarkan kategori (pakai filter)
function byCategory(kategori: string): Book[] {
  return books.filter(book => book.kategori === kategori);
}
console.log("1. Buku kategori Web:", byCategory("Web"));

// 2. Total nilai gudang (stok * harga) pakai map
const totalGudang = books.map(book => ({
  judul: book.judul,
  total: book.stok * book.harga
}));
console.log("2. Total nilai gudang:", totalGudang);

// 3. Tambahkan stok untuk penjualan terbesar
// (cari stok terbesar, tambahkan 10)
function tambahStokTerbesar() {
  let maxBook = books.reduce((prev, curr) => (curr.stok > prev.stok ? curr : prev));
  maxBook.stok += 10;
  return maxBook;
}
console.log("3. Setelah tambah stok:", tambahStokTerbesar());

// 4. Konversi ke format ringkas (pakai map)
const ringkas = books.map(book => `${book.judul} — Rp${book.harga} (Stok: ${book.stok})`);
console.log("4. Format ringkas:", ringkas);

// 5. Tampilkan semua judul buku (forEach)
console.log("5. Semua judul:");
books.forEach(book => console.log(book.judul));
