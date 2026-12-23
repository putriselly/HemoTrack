const express = require('express'); // ambil isi package express
const app = express(); // pakai isi express
const cors = require('cors'); // package untuk express berinteraksi dengan frontend
require('dotenv').config(); // membaca konfigurasi di env
const db = require('./database'); // import database
const PORT = 5000; // port untuk express
app.use(cors()); // memasang middleware cors ke app
app.use(express.json()); // memasang middleware agar bisa membaca JSON
const bcrypt = require('bcrypt');

app.get('/', (req, res) => {
    res.send('HemoTrack Backend Berhasil Berjalan!');
});

// GET semua data pasien
app.get('/pasien', (req, res) => {
    const sql = 'SELECT * FROM pasien';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal mengambil data pasien' });
        }
        res.json(results);
    });
});

// POST menambahkan data pasien
app.post('/pasien', (req, res) => {
    const { nama_pasien, tanggal_lahir, jenis_kelamin, alamat } = req.body;
    const sql = 'INSERT INTO pasien (nama_pasien, tanggal_lahir, jenis_kelamin, alamat) VALUES (?, ?, ?, ?)';
    db.query(sql, [nama_pasien, tanggal_lahir, jenis_kelamin, alamat], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal menambahkan data pasien' });
        }
        res.status(201).json({ message: 'Data pasien berhasil ditambahkan' });
    });
});

// GET semua data pemeriksaan pasien
app.get('/pemeriksaan_pasien', (req, res) => {
    const sql = 'SELECT * FROM pemeriksaan';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal mengambil data pemeriksaan pasien' });
        }
        res.json(results);
    });
});


// POST menambahkan data pemeriksaan pasien
app.post('/pemeriksaan_pasien', (req, res) => {
    const { id_pasien, id_tenaga_medis, id_jenis_pemeriksaan, nilai_hasil, satuan, tanggal_pemeriksaan, waktu_pemeriksaan } = req.body;
    const sql = 'INSERT INTO pemeriksaan (id_pasien, id_tenaga_medis, id_jenis_pemeriksaan, nilai_hasil, satuan, tanggal_pemeriksaan, waktu_pemeriksaan) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [id_pasien, id_tenaga_medis, id_jenis_pemeriksaan, nilai_hasil, satuan, tanggal_pemeriksaan, waktu_pemeriksaan], (err, results) => {
        if (err) {
            // Menampilkan penyebab kegagalan dari MySQL
            console.error('Error pemeriksaan:', err);
            return res.status(500).json({
                message: 'Gagal menambahkan data pemeriksaan pasien'
            });
        }
        res.status(201).json({ message: 'Data pemeriksaan pasien berhasil ditambahkan' });
    });
});

// GET semua data sesi hemodialisis
app.get('/sesi_hemodialisis', (req, res) => {
    // Mengambil data sesi dengan format tanggal YYYY-MM-DD
    const sql = `
        SELECT
            id_sesi,
            id_pasien,
            id_tenaga_medis,
            DATE_FORMAT(tanggal_sesi, '%Y-%m-%d') AS tanggal_sesi,
            durasi,
            berat_badan_sebelumnya,
            berat_badan_sesudah,
            kt_v
        FROM sesi_hemodialisis
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Gagal mengambil data sesi hemodialisis pasien'
            });
        }
        res.json(results);
    });
});

// POST menambahkan data sesi hemodialisis
app.post('/sesi_hemodialisis', (req, res) => {
    const { id_pasien, id_tenaga_medis, tanggal_sesi, durasi, berat_badan_sebelumnya, berat_badan_sesudah, kt_v } = req.body;
    const sql = 'INSERT INTO sesi_hemodialisis (id_pasien, id_tenaga_medis, tanggal_sesi, durasi, berat_badan_sebelumnya, berat_badan_sesudah, kt_v) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [id_pasien, id_tenaga_medis, tanggal_sesi, durasi, berat_badan_sebelumnya, berat_badan_sesudah, kt_v], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal menambahkan data sesi hemodialisis pasien' });
        }
        res.status(201).json({ message: 'Data sesi hemodialisis pasien berhasil ditambahkan' });
    });
});

// GET detail pasien berdasarkan ID
app.get('/pasien/:id', (req, res) => {
    const id = req.params.id;
    const sql = `
        SELECT *, DATE_FORMAT(tanggal_lahir, '%d-%m-%Y') AS tanggal_lahir
        FROM pasien
        WHERE id_pasien = ?
    `;
    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal mengambil detail pasien' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Pasien tidak ditemukan' });
        }
        res.json(results[0]);
    });
});

// GET riwayat pemeriksaan berdasarkan ID pasien
app.get('/pasien/:id/pemeriksaan', (req, res) => {
    const id = req.params.id;
    const sql = `
        SELECT
            pemeriksaan.nilai_hasil,
            pemeriksaan.satuan,
            DATE_FORMAT(pemeriksaan.tanggal_pemeriksaan, '%Y-%m-%d') AS tanggal_pemeriksaan,
            pemeriksaan.waktu_pemeriksaan,
            jenis_pemeriksaan.nama_pemeriksaan,
            tenaga_medis.nama_tenaga_medis
        FROM pemeriksaan
        JOIN jenis_pemeriksaan
        ON pemeriksaan.id_jenis_pemeriksaan = jenis_pemeriksaan.id_jenis_pemeriksaan
        JOIN tenaga_medis
        ON pemeriksaan.id_tenaga_medis = tenaga_medis.id_tenaga_medis
        WHERE pemeriksaan.id_pasien = ?
    `;
    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal mengambil riwayat pemeriksaan' });
        }
        res.json(results);
    });
});

//get banyak total pasien dan total HD
app.get('/dashboard/ringkasan', (req, res) => {
    const query = `
        SELECT
            (SELECT COUNT(*) FROM pasien) AS total_pasien,
            (SELECT COUNT(*) FROM sesi_hemodialisis) AS total_hd
    `;
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Gagal mengambil ringkasan dashboard',
                error: err.message
            });
        }
        res.json(results[0]);
    });
});

// get 5 pasien terbaru
app.get('/dashboard/pasien-terbaru', (req, res) => {
    const query = `
        SELECT id_pasien, nama_pasien
        FROM pasien
        ORDER BY tanggal_terdaftar DESC
        LIMIT 5
    `;
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Gagal mengambil data pasien terbaru',
                error: err.message
            });
        }
        res.json(results);
    });
});

// post untuk informasi login
app.post('/login', (req, res) => {
    console.log('ENDPOINT LOGIN DIPANGGIL');
    const {username, password} = req.body
    const sql = `
        SELECT akun.*, tenaga_medis.id_tenaga_medis, tenaga_medis.nama_tenaga_medis
        FROM akun
        JOIN tenaga_medis ON akun.id_akun = tenaga_medis.id_akun
        WHERE akun.username = ?
    `;
    db.query(sql, [username], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Terjadi kesalahan server' });
        }
        if (results.length === 0) {
            return res.status(401).json({ message: 'Username atau password salah' });
        }
        const akun = results[0];
        console.log('Kolom hasil JOIN:', Object.keys(akun));
        console.log('Data akun:', akun);
        bcrypt.compare(password, akun.password_hash, (err, cocok) => {
            if (err) {
                return res.status(500).json({ message: 'Gagal memverifikasi password' });
            }
            if (!cocok) {
                return res.status(401).json({ message: 'Username atau password salah' });
            }
            if (akun.status_akun !== 'aktif') {
                return res.status(403).json({ message: 'Akun tidak aktif' });
            }
            return res.status(200).json({
                message: 'Login berhasil',
                success: true,
                id_tenaga_medis: akun.id_tenaga_medis,
                nama_tenaga_medis: akun.nama_tenaga_medis,
            });
        });
    })
})

app.put('/pasien/:id', (req, res) => {
    const id = req.params.id;
    const { nama_pasien, tanggal_lahir, jenis_kelamin, alamat } = req.body;
    // Memperbarui data pasien berdasarkan ID
    const sql = `
        UPDATE pasien
        SET nama_pasien = ?, tanggal_lahir = ?, jenis_kelamin = ?, alamat = ?
        WHERE id_pasien = ?
    `;
    db.query(sql, [nama_pasien, tanggal_lahir, jenis_kelamin, alamat, id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Gagal memperbarui data pasien' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Pasien tidak ditemukan' });
        }
        res.json({ message: 'Data pasien berhasil diperbarui' });
    });
});

app.get('/pasien/:id/sesi-hemodialisis', (req, res) => {
    const id = req.params.id;

    // Mengambil riwayat sesi berdasarkan ID pasien
    const sql = `
        SELECT
            id_sesi,
            id_tenaga_medis,
            DATE_FORMAT(tanggal_sesi, '%Y-%m-%d') AS tanggal_sesi,
            durasi,
            berat_badan_sebelumnya,
            berat_badan_sesudah,
            kt_v
        FROM sesi_hemodialisis
        WHERE id_pasien = ?
        ORDER BY tanggal_sesi DESC
    `;

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Gagal mengambil riwayat sesi hemodialisis'
            });
        }

        res.json(results);
    });
});

// Mengaktifkan server saat dijalankan secara lokal
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}

// Mengekspor aplikasi agar bisa digunakan oleh Vercel
module.exports = app;
