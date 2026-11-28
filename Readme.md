# Implementasi Aplikasi CRUD MySQL Menggunakan Kriptografi Stream XOR

Aplikasi ini dibuat menggunakan bahasa pemrograman JavaScript dengan Node.js sebagai backend, Express.js sebagai framework, dan MySQL sebagai database. Aplikasi menerapkan proses CRUD (Create, Read, Update, Delete) untuk mengelola data kontak yang terdiri dari nama, email, dan nomor telepon.

Dalam implementasi kriptografi, metode Stream XOR digunakan untuk mengenkripsi data sebelum disimpan ke database. Data kontak terlebih dahulu diubah menjadi format JSON, kemudian diproses menggunakan operasi XOR dengan kunci yang digunakan secara berulang. Hasil enkripsi kemudian dikodekan dalam Base64 dan disimpan pada kolom database MySQL.

Pada proses Read, aplikasi mengambil ciphertext dari database, melakukan decoding Base64, kemudian mendekripsi data menggunakan kunci XOR yang sama sehingga data asli dapat ditampilkan kembali. Pada proses Update, data yang baru akan dienkripsi kembali sebelum menggantikan data sebelumnya, sedangkan pada proses Delete data akan dihapus dari database.

Aplikasi ini bertujuan untuk memahami penerapan operasi CRUD pada MySQL serta bagaimana kriptografi simetris Stream XOR dapat digunakan untuk melindungi data saat disimpan dalam database. Metode XOR yang digunakan merupakan simulasi pembelajaran dan belum direkomendasikan untuk pengamanan data pada aplikasi produksi.
