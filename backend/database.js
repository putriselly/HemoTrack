const mysql = require('mysql2') // import library mysql
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
}); // membuat koneksi ke database

db.connect((err) => {
    if (err){
        console.error('Koneksi database gagal:', err.message);
        return;
    }
    console.log('Berhasil terhubung ke database HemoTrack!');
}); // test apakah database terkoneksi

module.exports = db;