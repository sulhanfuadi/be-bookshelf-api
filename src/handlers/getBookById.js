// Mengimpor data buku dari file "../books"
const books = require("../books");

// Fungsi untuk mendapatkan buku berdasarkan ID
const getBookById = (request, h) => {
  // Mengambil nilai bookId dari parameter URL
  const { bookId } = request.params;

  // Mencari buku yang sesuai dengan bookId menggunakan filter dan mengambil elemen pertama
  const book = books.filter((book) => book.id === bookId)[0];

  // Jika buku ditemukan (tidak undefined), kembalikan respons dengan data buku
  if (book !== undefined) {
    const response = h.response({
      status: "success",
      data: {
        book, // Mengembalikan data buku yang ditemukan
      },
    });
    response.code(200); // Menetapkan kode status HTTP 200
    return response; // Mengembalikan respons
  }

  // Jika buku tidak ditemukan, kembalikan respons dengan pesan gagal
  const response = h.response({
    status: "fail",
    message: "Buku tidak ditemukan", // Pesan jika buku tidak ada
  });
  response.code(404); // Menetapkan kode status HTTP 404 (Not Found)
  return response; // Mengembalikan respons
};

// Mengekspor fungsi getBookById agar bisa digunakan di modul lain
module.exports = getBookById;
