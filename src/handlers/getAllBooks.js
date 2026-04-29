// Mengimpor data buku dari file "../books"
const books = require("../books");

// Fungsi untuk mendapatkan semua buku berdasarkan query yang dimasukkan (name, reading, finished)
const getAllBooks = (request, h) => {
  // Mengambil nilai query parameters dari request (name, reading, finished)
  const { name, reading, finished } = request.query;

  // Inisialisasi sortedBooks dengan data buku yang sudah diimpor
  let sortedBooks = books;

  // Filter buku berdasarkan query parameter 'name' jika ada
  if (name !== undefined) {
    // Menggunakan metode filter untuk memilih buku yang namanya mengandung string yang sesuai dengan query 'name'
    sortedBooks = books.filter((b) =>
      b.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  // Jika query parameter 'name' tidak ada, cek apakah ada query parameter 'reading'
  else if (reading !== undefined) {
    // Filter buku berdasarkan status sedang dibaca (reading), dengan mengkonversi nilai ke boolean
    sortedBooks = books.filter((b) => b.reading === !!Number(reading));
  }
  // Jika query parameter 'reading' tidak ada, cek apakah ada query parameter 'finished'
  else if (finished !== undefined) {
    // Filter buku berdasarkan status selesai dibaca (finished), dengan mengkonversi nilai ke boolean
    sortedBooks = books.filter((b) => b.finished === !!Number(finished));
  }

  // Jika tidak ada buku yang sesuai dengan query parameter, kembalikan respons dengan data kosong
  if (sortedBooks.length === 0) {
    const response = h.response({
      status: "success",
      data: {
        books: [], // Mengembalikan array kosong karena tidak ada buku yang ditemukan
      },
    });
    response.code(200); // Menetapkan kode status HTTP 200
    return response; // Mengembalikan respons
  }

  // Jika buku ditemukan, kembalikan buku yang difilter dengan format tertentu (id, name, publisher)
  const response = h.response({
    status: "success",
    data: {
      books: sortedBooks.map((book) => ({
        id: book.id, // Menyertakan ID buku
        name: book.name, // Menyertakan nama buku
        publisher: book.publisher, // Menyertakan penerbit buku
      })),
    },
  });
  response.code(200); // Menetapkan kode status HTTP 200
  return response; // Mengembalikan respons
};

// Mengekspor fungsi getAllBooks agar bisa digunakan di modul lain
module.exports = getAllBooks;
