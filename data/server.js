
/*
========================================================
APLIKASI CRUD MYSQL MENGGUNAKAN KRIPTOGRAFI STREAM XOR
Bahasa Pemrograman : JavaScript (Node.js)
Framework          : Express.js
Database           : MySQL
Metode Kriptografi : Stream XOR
========================================================

File ini berfungsi sebagai backend aplikasi yang
menghubungkan frontend, database MySQL, dan algoritma
kriptografi Stream XOR.

Fitur utama:
1. CREATE : Menambahkan data.
2. READ   : Membaca dan menampilkan data.
3. UPDATE : Memperbarui data.
4. DELETE : Menghapus data.
*/


// ======================================================
// 1. IMPORT LIBRARY DAN KONFIGURASI AWAL
// ======================================================

// Memanggil dotenv untuk membaca konfigurasi dari file .env.
// File .env berisi pengaturan database dan kunci enkripsi.
require("dotenv").config();

// Memanggil Express.js untuk membuat server dan mengelola API.
const express = require("express");

// Memanggil MySQL2 dengan Promise untuk menghubungkan
// aplikasi JavaScript dengan database MySQL.
const mysql = require("mysql2/promise");

// Memanggil modul path bawaan Node.js untuk mengatur
// alamat folder dan lokasi file.
const path = require("path");

// Mengambil fungsi enkripsi dan dekripsi dari file xor.js.
// xorEncrypt digunakan untuk mengenkripsi data.
// xorDecrypt digunakan untuk mengembalikan data asli.
const { xorEncrypt, xorDecrypt } = require("./xor");

// Membuat objek aplikasi Express sebagai server backend.
const app = express();

// Mengaktifkan middleware JSON agar server dapat membaca
// data yang dikirim oleh frontend dalam format JSON.
app.use(express.json());


// ======================================================
// 2. MENGAKSES FOLDER PUBLIC
// ======================================================

// Mengatur folder public sebagai tempat penyimpanan
// file frontend seperti HTML, CSS, JavaScript, dan gambar.
//
// __dirname menunjukkan lokasi folder data.
// ".." berarti naik satu tingkat ke folder utama.
// "public" merupakan folder tempat index.html disimpan.
//
// Dengan konfigurasi ini, frontend dapat diakses
// melalui server Express.
app.use(express.static(path.join(__dirname, "..", "public")));


// ======================================================
// 3. KONEKSI DATABASE MYSQL
// ======================================================

// Membuat connection pool untuk mengelola koneksi
// aplikasi dengan database MySQL.
//
// Konfigurasi database diambil dari file .env
// agar informasi koneksi tidak ditulis langsung
// di dalam kode program.
const pool = mysql.createPool({

    // Menentukan alamat server database MySQL.
    host: process.env.DB_HOST,

    // Menentukan username untuk mengakses MySQL.
    user: process.env.DB_USER,

    // Menentukan password database MySQL.
    password: process.env.DB_PASSWORD,

    // Menentukan nama database yang digunakan.
    database: process.env.DB_NAME,

    // Mengatur agar permintaan koneksi menunggu
    // jika seluruh koneksi sedang digunakan.
    waitForConnections: true,

    // Membatasi jumlah koneksi maksimal sebanyak 10.
    connectionLimit: 10

});


// ======================================================
// 4. MENENTUKAN KUNCI ENKRIPSI
// ======================================================

// Mengambil kunci enkripsi dari file .env.
//
// XOR_KEY digunakan pada proses enkripsi dan dekripsi.
// Karena Stream XOR termasuk kriptografi simetris,
// kunci yang digunakan pada kedua proses harus sama.
const XOR_KEY = process.env.XOR_KEY;


// ======================================================
// 5. CREATE - MENAMBAHKAN DATA
// ======================================================

// Membuat endpoint POST untuk menerima data baru
// yang dikirimkan oleh frontend.
//
// URL    : /api/contacts
// Method : POST
//
// Fungsi async digunakan agar program dapat menunggu
// proses enkripsi dan penyimpanan ke database.
app.post("/api/contacts", async (req, res) => {

    try {

        // Mengambil data nama, email, dan telepon
        // yang dikirimkan pengguna melalui frontend.
        const { name, email, phone } = req.body;


        // Memeriksa apakah seluruh kolom sudah diisi.
        // Jika terdapat data kosong, proses dihentikan
        // dan server mengirimkan status HTTP 400.
        if (!name || !email || !phone) {

            return res.status(400).json({
                message: "Semua data harus diisi!"
            });

        }


        // Mengubah objek data pengguna menjadi string JSON.
        // JSON.stringify() diperlukan karena fungsi enkripsi
        // menerima data dalam bentuk string.
        const data = JSON.stringify({
            name,
            email,
            phone
        });


        // Melakukan enkripsi terhadap data menggunakan
        // algoritma Stream XOR melalui fungsi xorEncrypt().
        //
        // Parameter pertama : Data asli (plaintext).
        // Parameter kedua  : Kunci enkripsi (XOR_KEY).
        //
        // Hasilnya berupa ciphertext yang siap disimpan.
        const encrypted = xorEncrypt(data, XOR_KEY);


        // Menyimpan ciphertext ke dalam tabel contacts
        // pada kolom encrypted_data.
        //
        // INSERT INTO digunakan untuk menambahkan data.
        // Tanda (?) merupakan parameter query SQL.
        // [encrypted] berisi hasil enkripsi data pengguna.
        //
        // await digunakan untuk menunggu proses penyimpanan
        // sampai selesai sebelum melanjutkan program.
        await pool.execute(
            "INSERT INTO contacts (encrypted_data) VALUES (?)",
            [encrypted]
        );


        // Mengirimkan respons HTTP 201 (Created)
        // jika data berhasil ditambahkan ke database.
        res.status(201).json({
            message: "Data berhasil ditambahkan!"
        });


    } catch (error) {

        // Menampilkan detail kesalahan pada terminal
        // untuk membantu proses pemeriksaan program.
        console.error(error);

        // Mengirimkan respons HTTP 500 jika terjadi
        // kesalahan saat proses penambahan data.
        res.status(500).json({
            message: "Gagal menambahkan data!"
        });

    }

});


// ======================================================
// 6. READ - MEMBACA DAN MENAMPILKAN DATA
// ======================================================

// Membuat endpoint GET untuk mengambil seluruh data
// kontak yang tersimpan di database MySQL.
//
// URL    : /api/contacts
// Method : GET
app.get("/api/contacts", async (req, res) => {

    try {

        // Mengambil ID, ciphertext, dan waktu pembuatan
        // dari tabel contacts.
        //
        // ORDER BY id DESC digunakan untuk mengurutkan
        // data berdasarkan ID terbesar ke terkecil.
        const [rows] = await pool.execute(
            "SELECT id, encrypted_data, created_at FROM contacts ORDER BY id DESC"
        );


        // Melakukan proses dekripsi terhadap setiap baris
        // data yang diperoleh dari database.
        //
        // map() digunakan untuk memproses seluruh data
        // satu per satu dan menghasilkan array baru.
        const contacts = rows.map(row => {


            // Mengubah ciphertext menjadi plaintext
            // menggunakan fungsi xorDecrypt().
            //
            // Parameter pertama : Ciphertext dari MySQL.
            // Parameter kedua  : Kunci enkripsi XOR_KEY.
            //
            // Kunci yang digunakan harus sama dengan
            // kunci pada saat proses enkripsi.
            const decrypted = xorDecrypt(
                row.encrypted_data,
                XOR_KEY
            );


            // Mengubah hasil dekripsi dari string JSON
            // menjadi objek JavaScript menggunakan JSON.parse().
            //
            // ID database tetap disertakan untuk kebutuhan
            // proses UPDATE dan DELETE.
            //
            // Spread operator (...) digunakan untuk
            // memasukkan seluruh properti hasil dekripsi.
            //
            // created_at digunakan untuk menyertakan
            // waktu pembuatan data.
            return {
                id: row.id,
                ...JSON.parse(decrypted),
                created_at: row.created_at
            };

        });


        // Mengirimkan seluruh data yang sudah didekripsi
        // kepada frontend dalam format JSON.
        //
        // Frontend kemudian menampilkan data tersebut
        // ke dalam tabel aplikasi.
        res.json(contacts);


    } catch (error) {

        // Menampilkan detail kesalahan pada terminal.
        console.error(error);

        // Mengirimkan respons HTTP 500 jika proses
        // pembacaan atau dekripsi data mengalami kegagalan.
        res.status(500).json({
            message: "Gagal membaca data!"
        });

    }

});


// ======================================================
// 7. UPDATE - MEMPERBARUI DATA
// ======================================================

// Membuat endpoint PUT untuk memperbarui data kontak
// berdasarkan ID yang dipilih oleh pengguna.
//
// URL    : /api/contacts/:id
// Method : PUT
//
// Parameter :id digunakan untuk menentukan data
// yang akan diperbarui.
app.put("/api/contacts/:id", async (req, res) => {

    try {

        // Mengambil data terbaru dari frontend.
        const { name, email, phone } = req.body;

        // Mengambil ID dari parameter URL.
        const id = req.params.id;


        // Memeriksa apakah seluruh data sudah diisi.
        // Jika ada kolom kosong, proses UPDATE dihentikan.
        if (!name || !email || !phone) {

            return res.status(400).json({
                message: "Semua data harus diisi!"
            });

        }


        // Mengubah data terbaru menjadi string JSON
        // sebelum dilakukan proses enkripsi.
        const data = JSON.stringify({
            name,
            email,
            phone
        });


        // Mengenkripsi kembali data terbaru menggunakan
        // algoritma Stream XOR dan kunci yang sama.
        //
        // Hasil enkripsi akan menggantikan ciphertext lama.
        const encrypted = xorEncrypt(data, XOR_KEY);


        // Menjalankan perintah SQL UPDATE untuk memperbarui
        // ciphertext pada baris dengan ID yang dipilih.
        //
        // SET digunakan untuk mengganti isi kolom.
        // WHERE id digunakan untuk menentukan data tertentu.
        // [encrypted, id] merupakan parameter query SQL.
        const [result] = await pool.execute(
            "UPDATE contacts SET encrypted_data = ? WHERE id = ?",
            [encrypted, id]
        );


        // Memeriksa apakah data dengan ID tersebut ditemukan.
        // Jika affectedRows bernilai 0, berarti tidak ada
        // baris data yang berhasil diperbarui.
        if (result.affectedRows === 0) {

            // Mengirimkan status HTTP 404 jika data
            // yang ingin diperbarui tidak ditemukan.
            return res.status(404).json({
                message: "Data tidak ditemukan!"
            });

        }


        // Mengirimkan pesan kepada frontend jika proses
        // pembaruan data berhasil dilakukan.
        res.json({
            message: "Data berhasil diperbarui!"
        });


    } catch (error) {

        // Menampilkan detail kesalahan pada terminal.
        console.error(error);

        // Mengirimkan respons HTTP 500 jika terjadi
        // kesalahan saat proses UPDATE.
        res.status(500).json({
            message: "Gagal memperbarui data!"
        });

    }

});


// ======================================================
// 8. DELETE - MENGHAPUS DATA
// ======================================================

// Membuat endpoint DELETE untuk menghapus data kontak
// berdasarkan ID yang dipilih oleh pengguna.
//
// URL    : /api/contacts/:id
// Method : DELETE
app.delete("/api/contacts/:id", async (req, res) => {

    try {

        // Mengambil ID data dari parameter URL.
        const id = req.params.id;


        // Menjalankan perintah SQL DELETE untuk menghapus
        // data dari tabel contacts berdasarkan ID tertentu.
        //
        // WHERE id digunakan agar hanya data yang dipilih
        // yang dihapus dari database.
        const [result] = await pool.execute(
            "DELETE FROM contacts WHERE id = ?",
            [id]
        );


        // Memeriksa apakah data berhasil ditemukan dan dihapus.
        // Jika affectedRows bernilai 0, berarti data tidak ada.
        if (result.affectedRows === 0) {

            // Mengirimkan respons HTTP 404 jika data
            // yang ingin dihapus tidak ditemukan.
            return res.status(404).json({
                message: "Data tidak ditemukan!"
            });

        }


        // Mengirimkan pesan kepada frontend jika proses
        // penghapusan data berhasil dilakukan.
        res.json({
            message: "Data berhasil dihapus!"
        });


    } catch (error) {

        // Menampilkan detail kesalahan pada terminal.
        console.error(error);

        // Mengirimkan respons HTTP 500 jika terjadi
        // kesalahan saat proses DELETE.
        res.status(500).json({
            message: "Gagal menghapus data!"
        });

    }

});


// ======================================================
// 9. MENJALANKAN SERVER
// ======================================================

// Menentukan port yang digunakan oleh server.
// Nilai diambil dari file .env.
// Jika tidak tersedia, server menggunakan port 3000.
const PORT = process.env.PORT || 3000;


// Membuat fungsi asynchronous untuk memulai server.
// Fungsi ini akan memastikan database dapat diakses
// sebelum server mulai menerima permintaan pengguna.
async function startServer() {

    try {

        // Melakukan pemeriksaan koneksi database MySQL.
        //
        // SELECT 1 merupakan query sederhana yang digunakan
        // untuk memastikan database dapat diakses.
        // Query ini tidak mengubah isi database.
        await pool.query("SELECT 1");


        // Menjalankan server Express menggunakan port
        // yang telah ditentukan sebelumnya.
        //
        // Jika server berhasil berjalan, alamat aplikasi
        // akan ditampilkan pada terminal.
        app.listen(PORT, () => {

            console.log(
                `Aplikasi berjalan di http://localhost:${PORT}`
            );

        });


    } catch (error) {

        // Menampilkan pesan kesalahan jika koneksi
        // ke database MySQL gagal dilakukan.
        console.error(
            "Koneksi database gagal:",
            error.message
        );


        // Menghentikan aplikasi dengan kode status 1
        // sebagai tanda bahwa terjadi kesalahan.
        process.exit(1);

    }

}


// Memanggil fungsi startServer() untuk memulai aplikasi.
// Sebelum server berjalan, program akan memeriksa
// koneksi database terlebih dahulu.
startServer();
