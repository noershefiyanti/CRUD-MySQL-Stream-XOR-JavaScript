// Fungsi Enkripsi Stream XOR
function xorEncrypt(text, key) {
    const data = Buffer.from(text, "utf8");
    const keyBuffer = Buffer.from(key, "utf8");

    if (keyBuffer.length === 0) {
        throw new Error("Kunci XOR tidak boleh kosong");
    }

    const result = Buffer.alloc(data.length);

    for (let i = 0; i < data.length; i++) {
        result[i] = data[i] ^ keyBuffer[i % keyBuffer.length];
    }

    return result.toString("base64");
}

// Fungsi Dekripsi Stream XOR
function xorDecrypt(ciphertext, key) {
    const data = Buffer.from(ciphertext, "base64");
    const keyBuffer = Buffer.from(key, "utf8");

    if (keyBuffer.length === 0) {
        throw new Error("Kunci XOR tidak boleh kosong");
    }

    const result = Buffer.alloc(data.length);

    for (let i = 0; i < data.length; i++) {
        result[i] = data[i] ^ keyBuffer[i % keyBuffer.length];
    }

    return result.toString("utf8");
}

// Export fungsi
module.exports = {
    xorEncrypt,
    xorDecrypt
};