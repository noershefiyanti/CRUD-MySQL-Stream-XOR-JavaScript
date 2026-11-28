require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const { xorEncrypt, xorDecrypt } = require("./xor");

const app = express();

app.use(express.json());

// Mengakses folder public dari folder utama
app.use(express.static(path.join(__dirname, "..", "public")));

// Koneksi database MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// Kunci enkripsi
const XOR_KEY = process.env.XOR_KEY;


// ================================
// CREATE - MENAMBAHKAN DATA
// ================================

app.post("/api/contacts", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "Semua data harus diisi!"
            });
        }

        // Mengubah data menjadi JSON
        const data = JSON.stringify({
            name,
            email,
            phone
        });

        // Mengenkripsi data menggunakan XOR
        const encrypted = xorEncrypt(data, XOR_KEY);

        // Menyimpan ciphertext ke MySQL
        await pool.execute(
            "INSERT INTO contacts (encrypted_data) VALUES (?)",
            [encrypted]
        );

        res.status(201).json({
            message: "Data berhasil ditambahkan!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Gagal menambahkan data!"
        });
    }
});


// ================================
// READ - MENAMPILKAN DATA
// ================================

app.get("/api/contacts", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            "SELECT id, encrypted_data, created_at FROM contacts ORDER BY id DESC"
        );

        // Mendekripsi data dari MySQL
        const contacts = rows.map(row => {
            const decrypted = xorDecrypt(
                row.encrypted_data,
                XOR_KEY
            );

            return {
                id: row.id,
                ...JSON.parse(decrypted),
                created_at: row.created_at
            };
        });

        res.json(contacts);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Gagal membaca data!"
        });
    }
});


// ================================
// UPDATE - MENGUBAH DATA
// ================================

app.put("/api/contacts/:id", async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const id = req.params.id;

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "Semua data harus diisi!"
            });
        }

        // Mengubah data menjadi JSON
        const data = JSON.stringify({
            name,
            email,
            phone
        });

        // Mengenkripsi data baru
        const encrypted = xorEncrypt(data, XOR_KEY);

        // Memperbarui data di MySQL
        const [result] = await pool.execute(
            "UPDATE contacts SET encrypted_data = ? WHERE id = ?",
            [encrypted, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Data tidak ditemukan!"
            });
        }

        res.json({
            message: "Data berhasil diperbarui!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Gagal memperbarui data!"
        });
    }
});


// ================================
// DELETE - MENGHAPUS DATA
// ================================

app.delete("/api/contacts/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const [result] = await pool.execute(
            "DELETE FROM contacts WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Data tidak ditemukan!"
            });
        }

        res.json({
            message: "Data berhasil dihapus!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Gagal menghapus data!"
        });
    }
});


// ================================
// MENJALANKAN SERVER
// ================================

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Memeriksa koneksi database
        await pool.query("SELECT 1");

        app.listen(PORT, () => {
            console.log(
                `Aplikasi berjalan di http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Koneksi database gagal:",
            error.message
        );

        process.exit(1);
    }
}

startServer();