import './tambahpasien.css';
import logo from '../assets/logo.png';
import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function TambahPasien() {
    const [namaPasien, setNamaPasien] = useState('');
    const [tanggalLahir, setTanggalLahir] = useState('');
    const [jenisKelamin, setJenisKelamin] = useState('');
    const [alamat, setAlamat] = useState('');
    const handleSubmit = async (e) => {
        // Mencegah form melakukan refresh halaman
        e.preventDefault();

        // Menggabungkan seluruh nilai input menjadi satu objek
        const dataPasien = {
            nama_pasien: namaPasien,
            tanggal_lahir: tanggalLahir,
            jenis_kelamin: jenisKelamin,
            alamat: alamat
        };

        try {
            // Mengirim data pasien ke backend
            const response = await fetch('http://localhost:5000/pasien', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataPasien)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Gagal menambahkan pasien');
            }

            alert(data.message);
            setNamaPasien('');
            setTanggalLahir('');
            setJenisKelamin('');
            setAlamat('');

        } catch (error) {
            console.error('Terjadi kesalahan:', error);
            alert(error.message);
        }
    };
    const navigate = useNavigate();
    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');
    return (
        <div className="tambah-pasien">
            {/* Sidebar navigasi */}
            <nav className="sidebar">
                <img
                    src={logo}
                    alt="hemotrack-logo"
                    className="dashboard-logo"
                />
                <p className="name">
                    Hemodialysis Patient Monitoring System
                </p>
                <NavLink to="/dashboard" end>Dashboard</NavLink>
                <NavLink to="/data_pasien">Data Pasien</NavLink>
                <NavLink to="/tambah_pasien">Tambah Pasien</NavLink>
                <button type="button" className="logout-button">
                    Log Out
                </button>
            </nav>

            {/* Konten utama */}
            <div className="tambah-pasien-content">
                <header className="dashboard-header">
                    <h3 className="name-page">Tambah Pasien</h3>
                    <p className="dokter-name">
                        Selamat Datang, {namaTenagaMedis}
                    </p>
                </header>

                <main>
                    <h3 className="info-pasien">Informasi Pasien</h3>

                    {/* Form informasi pasien */}
                    <form onSubmit={handleSubmit}>
                        <div className="input">
                            <label htmlFor="nama-lengkap">
                                Nama Lengkap
                            </label>
                            <input
                                type="text"
                                id="nama-lengkap"
                                name="nama_pasien"
                                placeholder="Masukkan nama lengkap"
                                value = {namaPasien}
                                onChange={(e) => setNamaPasien(e.target.value)}
                            />

                            <label htmlFor="tanggal-lahir">
                                Tanggal Lahir
                            </label>
                            <input
                                type="date"
                                id="tanggal-lahir"
                                name="tanggal_lahir"
                                value = {tanggalLahir}
                                onChange={(e) => setTanggalLahir(e.target.value)}
                            />

                            <label htmlFor="jenis-kelamin">
                                Jenis Kelamin
                            </label>
                            <select
                                id="jenis-kelamin"
                                name="jenis_kelamin"
                                defaultValue=""
                                value = {jenisKelamin}
                                onChange={(e) => setJenisKelamin(e.target.value)}
                            >
                                <option value="" disabled>
                                    Pilih jenis kelamin
                                </option>
                                <option value="laki-laki">
                                    Laki-laki
                                </option>
                                <option value="perempuan">
                                    Perempuan
                                </option>
                            </select>

                            <label htmlFor="alamat">Alamat</label>
                            <input
                                type="text"
                                id="alamat"
                                name="alamat"
                                placeholder="Masukkan alamat"
                                value = {alamat}
                                onChange={(e) => setAlamat(e.target.value)}
                            />
                        </div>
                        <div className="form-button">
                            <button type="submit">Simpan</button>
                            <button
                                type="button"
                                onClick={() => navigate('/data_pasien')}
                            >
                                Batal
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
}

export default TambahPasien;
