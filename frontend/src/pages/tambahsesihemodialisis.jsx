import './tambahsesihemodialisis.css';
import logo from '../assets/logo.png';
import { NavLink, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function TambahSesiHemodialisis() {
    // Mengambil ID pasien dari URL
    const { id } = useParams();

    // Menyimpan informasi pasien
    const [pasien, setPasien] = useState(null);
    // Menyimpan input form sesi hemodialisis
    const [tanggalSesi, setTanggalSesi] = useState('');
    const [durasi, setDurasi] = useState('');
    const [beratBadanSebelum, setBeratBadanSebelum] = useState('');
    // Menyimpan berat badan pasien setelah sesi
    const [beratBadanSesudah, setBeratBadanSesudah] = useState('');
    const [ktV, setKtV] = useState('');
    useEffect(() => {
        // Mengambil informasi pasien berdasarkan ID
        fetch(`http://localhost:5000/pasien/${id}`)
            .then((response) => response.json())
            .then((data) => setPasien(data))
            .catch((error) => console.error('Gagal mengambil data pasien:', error));
    }, [id]);

    const idTenagaMedis = localStorage.getItem('id_tenaga_medis');
    const handleSimpan = async () => {
        // Mengambil ID tenaga medis yang sedang login
        const idTenagaMedis = localStorage.getItem('id_tenaga_medis');

        // Menyiapkan data yang akan dikirim ke backend
        const dataSesi = {
            id_pasien: id,
            id_tenaga_medis: idTenagaMedis,
            tanggal_sesi: tanggalSesi,
            durasi: durasi,
            berat_badan_sebelumnya: beratBadanSebelum,
            berat_badan_sesudah: beratBadanSesudah,
            kt_v: ktV
        };

        try {
            // Mengirim data sesi ke backend menggunakan POST
            const response = await fetch('http://localhost:5000/sesi_hemodialisis', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataSesi)
            });

            // Mengubah respons backend menjadi JSON
            const result = await response.json();

            // Menampilkan pesan dari backend
            alert(result.message);

        } catch (error) {
            // Menangani error ketika backend tidak dapat dihubungi
            console.error('Error:', error);
            alert('Terjadi kesalahan saat menyimpan sesi hemodialisis');
        }
    };

    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');

    return (
        <div className="tambah-sesi-hemodialisis">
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
            <div className="tambah-sesi-content">
                <header className="dashboard-header">
                    <h3 className="name-page">
                        Tambah Sesi Hemodialisis
                    </h3>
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
                        <p className="nama-pasien">{pasien?.nama_pasien}</p>
                        <p className="id-pasien">
                            Id Pasien: {pasien?.id_pasien}
                        </p>
                    </section>

                    {/* Informasi sesi hemodialisis */}
                    <section className="informasi-sesi">
                        <h3>Informasi Sesi Hemodialisis</h3>

                        <form>
                            <div className="form-input-sesi">
                                <label htmlFor="tanggal-sesi">
                                    Tanggal Pemeriksaan
                                </label>
                                <input
                                    type="date"
                                    id="tanggal-sesi"
                                    name="tanggal_sesi"
                                    value={tanggalSesi}
                                    onChange={(e) => setTanggalSesi(e.target.value)}
                                />

                                <label htmlFor="durasi">
                                    Durasi
                                </label>
                                <input
                                    type="text"
                                    id="durasi"
                                    name="durasi"
                                    placeholder="Masukan Durasi"
                                    value={durasi}
                                    onChange={(e) => setDurasi(e.target.value)}
                                />
                                <small>
                                    Contoh format: jam atau menit
                                </small>
                            </div>

                            {/* Data pengukuran */}
                            <h3 className="judul-pengukuran">
                                Data Pengukuran
                            </h3>

                            <div className="form-input-sesi">
                                <label htmlFor="berat-sebelum">
                                    Berat Badan Sebelum
                                </label>
                                <input
                                    type="number"
                                    id="berat-sebelum"
                                    name="berat_badan_sebelum"
                                    placeholder="Masukan Berat Badan Sebelum"
                                    step="any"
                                    value={beratBadanSebelum}
                                    onChange={(e) => setBeratBadanSebelum(e.target.value)}
                                />
                                <div className="form-input-sesi">
                                    <label>Berat Badan Sesudah HD (kg)</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={beratBadanSesudah}
                                        onChange={(e) => setBeratBadanSesudah(e.target.value)}
                                        placeholder="Masukkan berat badan sesudah HD"
                                    />
                                </div>
                                <label htmlFor="kt-v">
                                    Kt/V
                                </label>
                                <input
                                    type="number"
                                    id="kt-v"
                                    name="kt_v"
                                    placeholder="Masukan Nilai Kt/V"
                                    step="any"
                                        value={ktV}
                                        onChange={(e) => setKtV(e.target.value)}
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

export default TambahSesiHemodialisis;
