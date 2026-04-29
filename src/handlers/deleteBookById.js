const books = require("../books"); // Mengimpor modul books yang berisi daftar buku

const deleteBookById = (request, h) => {
  const { bookId } = request.params; // Mengambil bookId dari parameter request

  const index = books.findIndex((book) => book.id === bookId); // Mencari indeks buku yang sesuai dengan bookId

  if (index !== -1) {
    // Jika buku ditemukan (indeks tidak sama dengan -1)
    books.splice(index, 1); // Menghapus buku dari daftar books berdasarkan indeks
    const response = h.response({
      status: "success",
      message: "Buku berhasil dihapus", // Mengatur pesan sukses penghapusan buku
    });
    response.code(200); // Mengatur kode status HTTP menjadi 200 (OK)
    return response; // Mengembalikan respons sukses
  }

  // Jika buku tidak ditemukan (indeks sama dengan -1)
  const response = h.response({
    status: "fail",
    message: "Buku gagal dihapus. Id tidak ditemukan", // Mengatur pesan gagal penghapusan buku
  });
  response.code(404); // Mengatur kode status HTTP menjadi 404 (Not Found)
  return response; // Mengembalikan respons gagal
};

module.exports = deleteBookById; // Mengekspor fungsi deleteBookById
