
/*
========================================================
ALGORITMA KRIPTOGRAFI SIMETRIS STREAM XOR
Bahasa Pemrograman : JavaScript
Metode             : Stream XOR
========================================================

File ini berfungsi untuk melakukan proses enkripsi
dan dekripsi data menggunakan operasi logika XOR.

Algoritma ini menggunakan satu kunci yang sama untuk
proses enkripsi maupun dekripsi (kriptografi simetris).
*/


// ======================================================
// 1. FUNGSI ENKRIPSI STREAM XOR
// ======================================================

// Membuat fungsi xorEncrypt() untuk mengenkripsi
// plaintext (data asli) menjadi ciphertext (data terenkripsi).
//
// Parameter:
// text = Data asli yang akan dienkripsi.
// key  = Kunci yang digunakan untuk proses XOR.
function xorEncrypt(text, key) {

    // Mengubah plaintext dari bentuk string menjadi
    // kumpulan byte menggunakan encoding UTF-8.
    //
    // Buffer digunakan agar setiap karakter dapat
    // diproses dalam bentuk nilai byte.
    const data = Buffer.from(text, "utf8");


    // Mengubah kunci enkripsi menjadi kumpulan byte
    // menggunakan encoding UTF-8.
    //
    // Kunci juga harus berbentuk byte agar dapat
    // dilakukan operasi logika XOR dengan data.
    const keyBuffer = Buffer.from(key, "utf8");


    // Memeriksa apakah kunci enkripsi kosong.
    // Jika panjang kunci 0, program akan menghasilkan
    // error karena proses XOR membutuhkan kunci.
    if (keyBuffer.length === 0) {

        throw new Error("Kunci XOR tidak boleh kosong");

    }


    // Membuat Buffer baru dengan ukuran yang sama
    // seperti panjang data asli.
    //
    // Buffer ini digunakan untuk menampung hasil
    // enkripsi setiap byte.
    const result = Buffer.alloc(data.length);


    // Melakukan perulangan untuk memproses setiap byte
    // dari plaintext sampai seluruh data selesai dienkripsi.
    for (let i = 0; i < data.length; i++) {


        // Melakukan operasi logika XOR antara byte data
        // dengan byte kunci enkripsi.
        //
        // data[i] = Byte plaintext.
        // keyBuffer[i % keyBuffer.length] = Byte kunci.
        //
        // Operator % (modulo) digunakan agar kunci
        // diulang kembali ketika panjang data lebih besar
        // daripada panjang kunci.
        //
        // Hasil operasi XOR disimpan ke dalam Buffer result.
        result[i] = data[i] ^ keyBuffer[i % keyBuffer.length];

    }


    // Mengubah hasil enkripsi yang masih berbentuk Buffer
    // menjadi string dengan format Base64.
    //
    // Base64 digunakan agar ciphertext dapat disimpan
    // sebagai teks di dalam database MySQL.
    //
    // Base64 bukan proses enkripsi, melainkan encoding
    // untuk merepresentasikan data byte menjadi teks.
    return result.toString("base64");

}


// ======================================================
// 2. FUNGSI DEKRIPSI STREAM XOR
// ======================================================

// Membuat fungsi xorDecrypt() untuk mengembalikan
// ciphertext menjadi plaintext atau data asli.
//
// Parameter:
// ciphertext = Data yang sudah dienkripsi.
// key        = Kunci yang digunakan saat enkripsi.
function xorDecrypt(ciphertext, key) {


    // Mengubah ciphertext dari format Base64
    // kembali menjadi kumpulan byte menggunakan Buffer.
    //
    // Proses ini diperlukan agar data dapat diproses
    // kembali menggunakan operasi XOR.
    const data = Buffer.from(ciphertext, "base64");


    // Mengubah kunci enkripsi menjadi kumpulan byte
    // menggunakan encoding UTF-8.
    //
    // Kunci yang digunakan harus sama dengan kunci
    // pada saat proses enkripsi.
    const keyBuffer = Buffer.from(key, "utf8");


    // Memeriksa apakah kunci dekripsi kosong.
    // Jika kosong, proses dekripsi dihentikan
    // dan program menghasilkan pesan error.
    if (keyBuffer.length === 0) {

        throw new Error("Kunci XOR tidak boleh kosong");

    }


    // Membuat Buffer baru untuk menampung hasil
    // dekripsi dengan ukuran sesuai panjang ciphertext.
    const result = Buffer.alloc(data.length);


    // Melakukan perulangan untuk memproses setiap byte
    // ciphertext sampai seluruh data selesai didekripsi.
    for (let i = 0; i < data.length; i++) {


        // Melakukan operasi logika XOR antara byte ciphertext
        // dengan byte kunci yang sama seperti saat enkripsi.
        //
        // Operasi XOR memiliki sifat:
        // (P XOR K) XOR K = P
        //
        // Karena menggunakan kunci yang sama,
        // hasilnya akan mengembalikan data asli.
        //
        // Operator modulo (%) digunakan untuk mengulang
        // kunci sesuai panjang ciphertext.
        //
        // Hasil dekripsi disimpan ke dalam Buffer result.
        result[i] = data[i] ^ keyBuffer[i % keyBuffer.length];

    }


    // Mengubah hasil dekripsi dari Buffer menjadi string
    // menggunakan encoding UTF-8.
    //
    // Hasil akhirnya adalah plaintext atau data asli
    // yang dapat dibaca kembali oleh aplikasi.
    return result.toString("utf8");

}


// ======================================================
// 3. EXPORT FUNGSI
// ======================================================

// Mengekspor kedua fungsi agar dapat digunakan
// oleh file JavaScript lainnya, khususnya server.js.
//
// xorEncrypt digunakan untuk proses enkripsi data.
// xorDecrypt digunakan untuk proses dekripsi data.
//
// Dengan module.exports, kedua fungsi dapat dipanggil
// menggunakan require("./xor") pada file server.js.
module.exports = {

    xorEncrypt,
    xorDecrypt

};
