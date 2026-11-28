
# CRUD MySQL dengan Kriptografi Simetris Stream XOR

Aplikasi CRUD (Create, Read, Update, Delete) berbasis JavaScript yang terintegrasi dengan database MySQL dan menerapkan algoritma kriptografi simetris Stream XOR untuk mengenkripsi data sebelum disimpan ke dalam database.

## 1. Deskripsi Aplikasi

Aplikasi ini dikembangkan menggunakan JavaScript dengan Node.js sebagai runtime environment, Express.js sebagai framework backend, dan MySQL sebagai sistem manajemen database.

Aplikasi menyediakan fitur pengelolaan data kontak yang terdiri dari nama, email, dan nomor telepon melalui empat operasi utama, yaitu Create, Read, Update, dan Delete.

Dalam penerapan kriptografi, data kontak terlebih dahulu diubah menjadi format JSON, kemudian dienkripsi menggunakan algoritma Stream XOR dengan kunci yang sama untuk proses enkripsi dan dekripsi. Hasil enkripsi dikonversi ke format Base64 agar dapat disimpan dalam database MySQL.

Pada saat data ditampilkan, aplikasi mengambil ciphertext dari database, mengubahnya kembali dari Base64 menjadi byte, kemudian melakukan proses dekripsi menggunakan kunci XOR yang sama sehingga data dapat dibaca kembali dalam bentuk aslinya.

Aplikasi ini dibuat sebagai media pembelajaran untuk memahami integrasi operasi CRUD pada MySQL dengan penerapan konsep kriptografi simetris menggunakan Stream XOR.

## 2. Tujuan Pembuatan

Tujuan pengembangan aplikasi ini adalah:

1. Mengimplementasikan operasi CRUD menggunakan JavaScript dan MySQL.
2. Memahami cara menghubungkan aplikasi Node.js dengan database MySQL.
3. Menerapkan algoritma kriptografi simetris Stream XOR.
4. Memahami proses enkripsi dan dekripsi menggunakan kunci yang sama.
5. Menyimpan data dalam bentuk ciphertext pada database.
6. Memahami integrasi antara frontend, backend, dan database.

## 3. Fitur Aplikasi

Aplikasi ini memiliki beberapa fitur utama:

| Fitur | Keterangan |
|---|---|
| Create | Menambahkan data kontak baru. |
| Read | Menampilkan data kontak yang telah didekripsi. |
| Update | Mengubah data kontak dan mengenkripsi kembali data terbaru. |
| Delete | Menghapus data kontak berdasarkan ID. |
| Stream XOR | Mengenkripsi dan mendekripsi data menggunakan operasi XOR. |
| MySQL Database | Menyimpan data dalam bentuk ciphertext. |
| Auto Number | Menampilkan nomor urut otomatis pada tabel tanpa memperlihatkan ID database. |

## 4. Teknologi yang Digunakan

Teknologi dan library yang digunakan dalam pengembangan aplikasi:

| Teknologi | Fungsi |
|---|---|
| JavaScript | Bahasa pemrograman aplikasi. |
| Node.js | Menjalankan JavaScript pada sisi server. |
| Express.js | Mengelola server dan API. |
| MySQL | Sistem manajemen database. |
| MySQL2 | Menghubungkan Node.js dengan MySQL. |
| Stream XOR | Algoritma kriptografi simetris. |
| HTML | Membuat struktur tampilan aplikasi. |
| CSS | Mengatur desain dan tampilan aplikasi. |
| dotenv | Mengelola konfigurasi melalui file .env. |
| Base64 | Mengubah hasil ciphertext menjadi representasi teks. |

## 5. Struktur Folder Project

Berikut struktur direktori aplikasi:

```text
CRUD-MySQL-Stream-XOR-JavaScript/
│
├── data/
│   ├── server.js
│   └── xor.js
│
├── public/
│   └── index.html
│
├── database.sql
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

Keterangan:

- `data/server.js` : Mengatur backend, koneksi database, dan proses CRUD.
- `data/xor.js` : Berisi fungsi enkripsi dan dekripsi Stream XOR.
- `public/index.html` : Berisi tampilan frontend aplikasi.
- `database.sql` : Berisi struktur tabel database MySQL.
- `package.json` : Menyimpan informasi project dan daftar dependencies.
- `package-lock.json` : Menyimpan versi dependencies yang terpasang.
- `.env` : Menyimpan konfigurasi database dan kunci enkripsi.
- `.gitignore` : Mengatur file yang tidak perlu diunggah ke GitHub.
- `README.md` : Dokumentasi aplikasi dan panduan penggunaan.

## 6. Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat telah memiliki:

1. Node.js versi LTS.
2. NPM (Node Package Manager).
3. MySQL atau XAMPP.
4. Visual Studio Code atau code editor lainnya.
5. Web browser.
6. Git (opsional, untuk mengelola repository GitHub).

Unduh kebutuhan aplikasi melalui tautan berikut:

- Node.js: https://nodejs.org/
- XAMPP: https://www.apachefriends.org/
- Visual Studio Code: https://code.visualstudio.com/
- Git: https://git-scm.com/

## 7. Instalasi dan Konfigurasi Aplikasi

Ikuti langkah-langkah berikut untuk menjalankan aplikasi pada komputer lokal.

### Langkah 1. Clone Repository

Buka terminal atau Git Bash, kemudian jalankan perintah:

```bash
git clone https://github.com/noershefiyanti/CRUD-MySQL-Stream-XOR-JavaScript.git
```

Masuk ke direktori project:

```bash
cd CRUD-MySQL-Stream-XOR-JavaScript
```

Jika project sudah tersedia di komputer, cukup buka folder project tersebut menggunakan Visual Studio Code.

### Langkah 2. Instalasi Dependencies

Buka terminal pada folder utama project, kemudian jalankan:

```bash
npm install
```

Perintah tersebut digunakan untuk menginstal seluruh library yang dibutuhkan aplikasi berdasarkan konfigurasi `package.json`.

Library utama yang digunakan:

- express
- mysql2
- dotenv

### Langkah 3. Menjalankan MySQL

Jika menggunakan XAMPP:

1. Buka aplikasi XAMPP Control Panel.
2. Aktifkan Apache jika ingin menggunakan phpMyAdmin.
3. Aktifkan MySQL.
4. Pastikan MySQL berjalan dengan status Running.

Kemudian buka phpMyAdmin melalui browser:

```text
http://localhost/phpmyadmin
```

### Langkah 4. Membuat Database

Buat database baru dengan nama:

```sql
stream_xor_crud
```

Selanjutnya pilih database tersebut dan buka menu Import.

Pilih file `database.sql` yang tersedia pada folder utama project, kemudian klik Import.

Alternatifnya, jalankan perintah SQL berikut:

```sql
CREATE DATABASE stream_xor_crud;

USE stream_xor_crud;

CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    encrypted_data LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Tabel `contacts` digunakan untuk menyimpan data kontak yang telah dienkripsi.

Keterangan kolom:

| Kolom | Fungsi |
|---|---|
| id | Identitas unik setiap data dan bertambah otomatis. |
| encrypted_data | Menyimpan data kontak dalam bentuk ciphertext Base64. |
| created_at | Menyimpan waktu pembuatan data. |

### Langkah 5. Konfigurasi File .env

Buat file `.env` pada folder utama project.

Isi dengan konfigurasi berikut:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=stream_xor_crud

XOR_KEY=kunci-rahasia-123

PORT=3000
```

Keterangan:

- `DB_HOST` : Alamat server MySQL.
- `DB_USER` : Username database.
- `DB_PASSWORD` : Password database.
- `DB_NAME` : Nama database yang digunakan.
- `XOR_KEY` : Kunci untuk proses enkripsi dan dekripsi.
- `PORT` : Port yang digunakan oleh aplikasi.

Sesuaikan konfigurasi database dengan pengaturan MySQL pada komputer masing-masing.

**Penting:** Gunakan XOR_KEY yang sama selama proses enkripsi dan dekripsi. Jika kunci berubah, data lama tidak dapat didekripsi dengan benar.

Jangan mengunggah file `.env` ke repository GitHub.

### Langkah 6. Menjalankan Aplikasi

Pastikan MySQL sudah aktif dan konfigurasi `.env` sudah benar.

Buka terminal pada folder utama project, kemudian jalankan:

```bash
npm start
```

Jika berhasil, terminal akan menampilkan:

```text
Aplikasi berjalan di http://localhost:3000
```

Buka browser dan akses alamat:

```text
http://localhost:3000
```

Aplikasi CRUD Stream XOR sudah dapat digunakan.

## 8. Cara Menggunakan Aplikasi

Setelah aplikasi berhasil dijalankan, pengguna dapat melakukan empat operasi CRUD berikut.

### A. Create (Menambahkan Data)

1. Buka aplikasi melalui browser.
2. Masukkan nama lengkap.
3. Masukkan alamat email.
4. Masukkan nomor telepon.
5. Klik tombol Simpan Data.

Data akan diubah menjadi JSON, kemudian dienkripsi menggunakan Stream XOR sebelum disimpan ke database MySQL.

### B. Read (Menampilkan Data)

1. Buka halaman aplikasi.
2. Data kontak yang tersimpan akan ditampilkan pada tabel.
3. Backend mengambil ciphertext dari database.
4. Sistem melakukan dekripsi menggunakan kunci XOR.
5. Data asli ditampilkan kembali pada tabel.

Nomor urut pada tabel ditampilkan secara otomatis tanpa memperlihatkan ID asli database.

### C. Update (Mengubah Data)

1. Pilih data yang ingin diperbarui.
2. Klik tombol Edit.
3. Ubah nama, email, atau nomor telepon.
4. Klik tombol Update Data.

Sistem akan mengenkripsi kembali data terbaru dan memperbarui ciphertext pada database MySQL.

### D. Delete (Menghapus Data)

1. Pilih data yang ingin dihapus.
2. Klik tombol Hapus.
3. Konfirmasi penghapusan.
4. Data akan dihapus dari database MySQL.

## 9. Implementasi Kriptografi Stream XOR

Aplikasi menerapkan algoritma Stream XOR sebagai metode kriptografi simetris.

Pada algoritma ini, setiap byte plaintext diproses menggunakan operasi logika XOR dengan byte kunci.

Persamaan enkripsi:

C = P XOR K

Persamaan dekripsi:

P = C XOR K

Keterangan:

- P = Plaintext (data asli).
- C = Ciphertext (data terenkripsi).
- K = Key (kunci enkripsi).
- XOR = Operasi Exclusive OR.

### Proses Enkripsi

1. Data kontak diubah menjadi string JSON.
2. String JSON dikonversi menjadi byte UTF-8.
3. Kunci enkripsi dikonversi menjadi byte UTF-8.
4. Setiap byte data diproses dengan operasi XOR terhadap byte kunci.
5. Kunci diulang menggunakan operator modulo (%) apabila panjang data melebihi panjang kunci.
6. Hasil XOR dikonversi ke format Base64.
7. Ciphertext disimpan ke database MySQL.

### Proses Dekripsi

1. Ciphertext diambil dari database.
2. Data Base64 dikonversi kembali menjadi byte.
3. Setiap byte diproses menggunakan operasi XOR dengan kunci yang sama.
4. Hasil dekripsi dikonversi kembali menjadi teks UTF-8.
5. String JSON diubah menjadi objek JavaScript.
6. Data asli ditampilkan kembali pada aplikasi.

### Contoh Penyimpanan Data

Data yang dimasukkan pengguna:

```text
Nama     : Budi Santoso
Email    : budi@gmail.com
Telepon  : 08123456789
```

Data yang tersimpan di database:

```text
encrypted_data:
[Ciphertext dalam format Base64]
```

Dengan demikian, isi kolom `encrypted_data` tidak menampilkan data kontak dalam bentuk plaintext.

**Catatan keamanan:** Implementasi Stream XOR pada aplikasi ini menggunakan pengulangan kunci sehingga ditujukan untuk simulasi pembelajaran. Metode ini tidak aman untuk penggunaan produksi. Base64 hanya encoding, bukan enkripsi.

## 10. Struktur Endpoint API

Backend menyediakan beberapa endpoint untuk mengelola data kontak.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/contacts` | Menambahkan data baru. |
| GET | `/api/contacts` | Mengambil dan mendekripsi seluruh data. |
| PUT | `/api/contacts/:id` | Memperbarui data berdasarkan ID. |
| DELETE | `/api/contacts/:id` | Menghapus data berdasarkan ID. |

## 11. Pengujian Aplikasi

Pengujian dilakukan untuk memastikan seluruh fitur CRUD dan penerapan Stream XOR berjalan sesuai fungsinya.

| No. | Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | Menambahkan data | Data berhasil disimpan dalam bentuk ciphertext. |
| 2 | Menampilkan data | Ciphertext berhasil didekripsi dan ditampilkan. |
| 3 | Memperbarui data | Data terbaru berhasil dienkripsi dan disimpan. |
| 4 | Menghapus data | Data berhasil dihapus dari database. |
| 5 | Memeriksa database | Kolom encrypted_data berisi ciphertext Base64. |
| 6 | Menggunakan kunci yang sama | Data dapat didekripsi kembali. |

## 12. Troubleshooting

Beberapa masalah yang mungkin terjadi ketika menjalankan aplikasi:

**A. Error: ECONNREFUSED**

Penyebab:
- MySQL belum aktif.
- Alamat atau port database tidak sesuai.

Solusi:
- Aktifkan MySQL melalui XAMPP.
- Periksa konfigurasi DB_HOST pada file `.env`.

**B. Error: Unknown database**

Penyebab:
- Database belum dibuat.
- Nama database pada `.env` tidak sesuai.

Solusi:
- Buat database `stream_xor_crud`.
- Periksa kembali nilai DB_NAME.

**C. Error: Cannot find module**

Penyebab:
- Dependencies belum terinstal.
- Folder node_modules belum tersedia.

Solusi:

```bash
npm install
```

**D. Data tidak dapat didekripsi**

Penyebab:
- Kunci XOR berbeda dengan kunci saat enkripsi.
- Data ciphertext mengalami perubahan atau kerusakan.

Solusi:
- Pastikan XOR_KEY sama dengan kunci saat data dienkripsi.
- Periksa isi kolom encrypted_data.

**E. Error: EADDRINUSE**

Penyebab:
- Port 3000 sedang digunakan aplikasi lain.

Solusi:
- Tutup aplikasi yang menggunakan port tersebut.
- Atau ubah nilai PORT pada file `.env`.

## 13. Informasi Pengembang

Project ini dibuat untuk memenuhi tugas pembelajaran mengenai implementasi CRUD MySQL dengan kriptografi simetris Stream XOR.

**Bahasa Pemrograman:** JavaScript

**Runtime:** Node.js

**Framework:** Express.js

**Database:** MySQL

**Metode Kriptografi:** Stream XOR

**Repository GitHub:**

https://github.com/noershefiyanti/CRUD-MySQL-Stream-XOR-JavaScript

---

## Lisensi

Project ini dikembangkan untuk keperluan pembelajaran dan pendidikan.
