const { nanoid } = require("nanoid");
const books = require("../books"); // Mengimpor modul books yang berisi daftar buku

const addBook = (request, h) => {
  // Mendapatkan data dari payload request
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

  const id = nanoid(16); // Membuat ID unik untuk buku baru
  const insertedAt = new Date().toISOString(); // Mendapatkan waktu saat buku ditambahkan
  const updatedAt = insertedAt; // Waktu update sama dengan waktu penambahan
  const finished = pageCount === readPage; // Menentukan apakah buku sudah selesai dibaca

  // Membuat objek buku baru
  const newBook = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  // Validasi jika nama buku tidak diisi
  if (!name) {
    const response = h.response({
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    });
    response.code(400); // Mengembalikan status kode 400 (Bad Request)
    return response;
  }

  // Validasi jika readPage lebih besar dari pageCount
  if (readPage > pageCount) {
    const response = h.response({
      status: "fail",
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    });
    response.code(400); // Mengembalikan status kode 400 (Bad Request)
    return response;
  }

  books.push(newBook); // Menambahkan buku baru ke dalam daftar buku

  // Mengecek apakah buku berhasil ditambahkan
  const isSuccess = books.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    const response = h.response({
      status: "success",
      message: "Buku berhasil ditambahkan",
      data: {
        bookId: id,
      },
    });
    response.code(201); // Mengembalikan status kode 201 (Created)
    return response;
  }
};

module.exports = addBook; // Mengekspor fungsi addBook
