// Mengimpor data buku dari file "../books"
const books = require("../books");

// Fungsi untuk memperbarui data buku berdasarkan ID
const updateBookById = (request, h) => {
  // Mengambil bookId dari parameter URL
  const { bookId } = request.params;

  // Mengambil data dari request payload (data yang akan diperbarui)
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = request.payload;

  // Membuat timestamp untuk waktu update
  const updatedAt = new Date().toISOString();

  // Validasi jika nama buku tidak ada (name undefined atau kosong)
  if (!name) {
    const response = h.response({
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku", // Pesan kesalahan karena nama buku tidak diisi
    });
    response.code(400); // Menetapkan kode status HTTP 400 (Bad Request)
    return response; // Mengembalikan respons
  }

  // Validasi jika nilai readPage lebih besar dari pageCount (tidak mungkin ada halaman yang dibaca lebih banyak dari total halaman)
  if (readPage > pageCount) {
    const response = h.response({
      status: "fail",
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount", // Pesan kesalahan untuk validasi ini
    });
    response.code(400); // Menetapkan kode status HTTP 400 (Bad Request)
    return response; // Mengembalikan respons
  }

  // Mencari index buku yang memiliki ID yang sama dengan bookId
  const index = books.findIndex((book) => book.id === bookId);

  // Jika buku ditemukan (index tidak -1), lakukan pembaruan data
  if (index !== -1) {
    // Memperbarui data buku pada index yang sesuai dengan data baru
    books[index] = {
      ...books[index], // Mengambil data lama dari buku dan menggabungkannya dengan data baru
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      reading,
      updatedAt, // Menambahkan timestamp update
    };

    // Mengirimkan respons sukses jika pembaruan berhasil
    const response = h.response({
      status: "success",
      message: "Buku berhasil diperbarui", // Pesan sukses
    });
    response.code(200); // Menetapkan kode status HTTP 200 (OK)
    return response; // Mengembalikan respons
  }

  // Jika buku dengan ID tersebut tidak ditemukan, kirim respons gagal
  const response = h.response({
    status: "fail",
    message: "Gagal memperbarui buku. Id tidak ditemukan", // Pesan kesalahan karena ID buku tidak ditemukan
  });
  response.code(404); // Menetapkan kode status HTTP 404 (Not Found)
  return response; // Mengembalikan respons
};

// Mengekspor fungsi updateBookById agar bisa digunakan di modul lain
module.exports = updateBookById;
