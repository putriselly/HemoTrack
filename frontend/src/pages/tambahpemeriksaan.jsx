import './tambahpemeriksaan.css';
import logo from '../assets/logo.png';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function TambahPemeriksaan() {
    // Mengambil ID tenaga medis yang sedang login
    const idTenagaMedis = localStorage.getItem('id_tenaga_medis');
    // Mengambil ID pasien dari URL
    const { id } = useParams();

    // Menyimpan informasi pasien
    const [pasien, setPasien] = useState(null);
    // Mengambil informasi pasien dari backend
    // Menyimpan data input pemeriksaan
    const [jenisPemeriksaan, setJenisPemeriksaan] = useState('');
    const [nilaiHasil, setNilaiHasil] = useState('');
    const [satuan, setSatuan] = useState('');
    const [tanggalPemeriksaan, setTanggalPemeriksaan] = useState('');
    const [waktuPemeriksaan, setWaktuPemeriksaan] = useState('');
    useEffect(() => {
        const fetchPasien = async () => {
            try {
                const response = await fetch(`http://localhost:5000/pasien/${id}`);
                const data = await response.json();
                setPasien(data);
            } catch (error) {
                console.error('Gagal mengambil informasi pasien:', error);
            }
        };
        fetchPasien();
    }, [id]);
    const handleSimpan = async () => {
        // Menyiapkan data pemeriksaan
        const dataPemeriksaan = {
            id_pasien: id,
            id_tenaga_medis: idTenagaMedis,
            id_jenis_pemeriksaan: jenisPemeriksaan,
            nilai_hasil: nilaiHasil,
            satuan: satuan,
            tanggal_pemeriksaan: tanggalPemeriksaan,
            waktu_pemeriksaan: waktuPemeriksaan
        };
        try {
            const response = await fetch('http://localhost:5000/pemeriksaan_pasien', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataPemeriksaan)
            });
            const data = await response.json();
            if (!response.ok) {
                alert(data.message);
                return;
            }
            alert(data.message);
        } catch (error) {
            alert('Tidak dapat terhubung ke server');
        }
    };
    const navigate = useNavigate();
    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');
    return (
        <div className="tambah-pemeriksaan">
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
            <div className="tambah-pemeriksaan-content">
                <header className="dashboard-header">
                    <h3 className="name-page">Tambah Pemeriksaan</h3>
                    <p className="dokter-name">
                        Selamat Datang, {namaTenagaMedis}
                    </p>
                </header>

                <main>
                    {/* Informasi pasien */}
                    <section className="info-pasien">
                        <h3 className="judul-info-pasien">
                            Informasi Pasien
                        </h3>
                        {pasien && (
                            <>
                                <p className="nama-pasien">{pasien.nama_pasien}</p>
                                <p className="id-pasien">Id Pasien: {pasien.id_pasien}</p>
                            </>
                        )}
                    </section>

                    {/* Form informasi pemeriksaan */}
                    <section className="input-pemeriksaan">
                        <h3>Informasi Pemeriksaan</h3>

                        <form>
                            <div className="form-input-pemeriksaan">
                                <label htmlFor="jenis-pemeriksaan">
                                    Jenis Pemeriksaan
                                </label>
                                <select
                                        id="jenis-pemeriksaan"
                                        name="jenis_pemeriksaan"
                                        className="select-jenis-pemeriksaan"
                                        value={jenisPemeriksaan}
                                        onChange={(e) => setJenisPemeriksaan(e.target.value)}
                                >
                                    <option value="" disabled>
                                        Pilih Jenis Pemeriksaan
                                    </option>
                                    <option value="1">Hemoglobin (Hb)</option>
                                    <option value="2">Ureum</option>
                                    <option value="3">Kreatinin</option>
                                    <option value="4">Kalium</option>
                                    <option value="5">Natrium</option>
                                    <option value="6">Kalsium</option>
                                    <option value="7">Fosfat</option>
                                    <option value="8">Albumin</option>
                                    <option value="9">Gula Darah</option>
                                </select>
                                <label htmlFor="nilai-hasil">
                                    Nilai Hasil
                                </label>
                                <input
                                    type="number"
                                    id="nilai-hasil"
                                    name="nilai_hasil"
                                    placeholder='Masukan Nilai Hasil'
                                    step="any"
                                    value={nilaiHasil}
                                    onChange={(e) => setNilaiHasil(e.target.value)}
                                />

                                <label htmlFor="satuan">
                                    Satuan
                                </label>
                                <input
                                    type="text"
                                    id="satuan"
                                    name="satuan"
                                    placeholder='Masukan satuan'
                                    value={satuan}
                                    onChange={(e) => setSatuan(e.target.value)}
                                />

                                <label htmlFor="tanggal-pemeriksaan">
                                    Tanggal Pemeriksaan
                                </label>
                                <input
                                    type="date"
                                    id="tanggal-pemeriksaan"
                                    name="tanggal_pemeriksaan"
                                    value={tanggalPemeriksaan}
                                    onChange={(e) => setTanggalPemeriksaan(e.target.value)}
                                />

                                <label htmlFor="waktu">
                                    Waktu
                                </label>
                                <input
                                    type="time"
                                    id="waktu-pemeriksaan"
                                    name="waktu_pemeriksaan"
                                    value={waktuPemeriksaan}
                                    onChange={(e) => setWaktuPemeriksaan(e.target.value)}
                                />
                            </div>

                            {/* Tombol form */}
                            <div className="form-button">
                                <button type="button" onClick={handleSimpan}>
                                    Simpan
                                </button>
                                <button type="button" onClick={() => navigate(`/detail_pasien/${id}`)}>
                                    Batal
                                </button>
                            </div>
                        </form>
                    </section>
                </main>
            </div>
        </div>
    );
}

export default TambahPemeriksaan;
