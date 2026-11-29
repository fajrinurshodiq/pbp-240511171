
# LKP 4A - RESTful API Sederhana dengan Express

## Deskripsi
Project ini merupakan RESTful API sederhana menggunakan
Node.js dan Express untuk mengelola data barang dengan
operasi CRUD (Create, Read, Update, Delete).

## Teknologi
- Node.js
- Express.js
- Nodemon
- Postman

## Cara Menjalankan Project

1. Buka terminal pada folder lpk-4a.
2. Instal dependency:

   npm install

3. Jalankan server:

   npm run dev

4. Server berjalan pada:

   http://localhost:3000

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | /api/items | Menampilkan semua item |
| GET | /api/items/:id | Menampilkan item berdasarkan ID |
| POST | /api/items | Menambahkan item |
| PUT | /api/items/:id | Memperbarui item |
| DELETE | /api/items/:id | Menghapus item |

## Contoh Data POST

{
  "nama": "Keyboard",
  "harga": 300000
}

## Pengujian
Pengujian API dilakukan menggunakan Postman
dengan lima request CRUD.

Bukti pengujian tersedia di folder screenshots.
