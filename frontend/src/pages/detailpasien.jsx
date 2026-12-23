import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import './detailpasien.css';
import logo from '../assets/logo.png';
import { NavLink, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function DetailPasien() {
    // Mengambil ID pasien dari URL
    const { id } = useParams();

    const [pasien, setPasien] = useState({});
    const [riwayat, setRiwayat] = useState([]);
    const [errorRiwayat, setErrorRiwayat] = useState('');
    const [loadingRiwayat, setLoadingRiwayat] = useState(true);

    const [riwayatSesi, setRiwayatSesi] = useState([]);
    const [errorSesi, setErrorSesi] = useState('');
    const [loadingSesi, setLoadingSesi] = useState(true);

    // Mengatur pagination riwayat pemeriksaan
    const [currentPage, setCurrentPage] = useState(1);
    const riwayatPerPage = 5;

    // Menyimpan jenis pemeriksaan yang dipilih untuk grafik
    const [jenisPemeriksaan, setJenisPemeriksaan] = useState('');

    // Mengambil informasi pasien berdasarkan ID
    useEffect(() => {
        const ambilPasien = async () => {
            try {
                const response = await fetch(`http://localhost:5000/pasien/${id}`);

                if (!response.ok) {
                    throw new Error('Gagal mengambil detail pasien');
                }

                const data = await response.json();
                setPasien(data);
            } catch (error) {
                console.error('Terjadi kesalahan:', error);
            }
        };

        ambilPasien();
    }, [id]);

    // Mengambil riwayat pemeriksaan berdasarkan ID pasien
    useEffect(() => {
        const ambilRiwayat = async () => {
            try {
                setLoadingRiwayat(true);
                setErrorRiwayat('');

                const response = await fetch(
                    `http://localhost:5000/pasien/${id}/pemeriksaan`
                );

                if (!response.ok) {
                    throw new Error('Gagal mengambil riwayat pemeriksaan');
                }

                const data = await response.json();

                // Mengurutkan pemeriksaan dari tanggal terbaru
                const dataTerurut = data.sort((a, b) => {
                    return new Date(b.tanggal_pemeriksaan) -
                        new Date(a.tanggal_pemeriksaan);
                });

                setRiwayat(dataTerurut);
                setCurrentPage(1);
            } catch (error) {
                console.error('Terjadi kesalahan:', error);
                setErrorRiwayat(error.message);
            } finally {
                setLoadingRiwayat(false);
            }
        };

        ambilRiwayat();
    }, [id]);

    // Mengambil riwayat sesi hemodialisis berdasarkan ID pasien
    useEffect(() => {
        const ambilRiwayatSesi = async () => {
            try {
                setLoadingSesi(true);
                setErrorSesi('');
                const response = await fetch(
                    `http://localhost:5000/pasien/${id}/sesi-hemodialisis`
                );
                if (!response.ok) {
                    throw new Error('Gagal mengambil riwayat sesi hemodialisis');
                }
                const data = await response.json();
                setRiwayatSesi(data);
            } catch (error) {
                console.error('Terjadi kesalahan:', error);
                setErrorSesi(error.message);
            } finally {
                setLoadingSesi(false);
            }
        };
        ambilRiwayatSesi();
    }, [id]);

    // Menghitung jumlah halaman
    const totalPages = Math.max(
        1,
        Math.ceil(riwayat.length / riwayatPerPage)
    );

    // Menghitung posisi awal data pada halaman aktif
    const indexAwal = (currentPage - 1) * riwayatPerPage;

    // Mengambil data pemeriksaan untuk halaman aktif
    const riwayatDitampilkan = riwayat.slice(
        indexAwal,
        indexAwal + riwayatPerPage
    );

    // Mengatur pagination riwayat sesi hemodialisis
    const [currentPageSesi, setCurrentPageSesi] = useState(1);
    const sesiPerPage = 5;
    const totalPagesSesi = Math.max(
        1,
        Math.ceil(riwayatSesi.length / sesiPerPage)
    );
    const indexAwalSesi = (currentPageSesi - 1) * sesiPerPage;
    const sesiDitampilkan = riwayatSesi.slice(
        indexAwalSesi,
        indexAwalSesi + sesiPerPage
    );

    const dataGrafik = riwayat.filter((item) => {
        return item.nama_pemeriksaan.toLowerCase() === jenisPemeriksaan;
    });

    // Menyaring hasil yang valid dan menyiapkan data grafik
    const dataGrafikTerurut = dataGrafik
        .filter((item) =>
            item.nilai_hasil != null &&
            String(item.nilai_hasil).trim() !== '' &&
            Number.isFinite(Number(item.nilai_hasil))
        )
        .map((item) => ({
            tanggal: item.tanggal_pemeriksaan,
            nilai: Number(item.nilai_hasil),
            satuan: item.satuan
        }))
        .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');

    return (
        <div className="detail-pasien">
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
            <div className="detail-pasien-content">
                <header className="dashboard-header">
                    <h3 className="name-page">Detail Pasien</h3>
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

                        <p className="nama-pasien">{pasien.nama_pasien}</p>
                        <p className="id-pasien">
                            Id Pasien: {pasien.id_pasien}
                        </p>
                        <p className="tanggal-lahir">
                            Tanggal Lahir: {pasien.tanggal_lahir}
                        </p>
                        <p className="alamat">
                            Alamat: {pasien.alamat}
                        </p>

                        <div className="aksi-pasien">
                            <NavLink to={`/edit_pasien/${pasien.id_pasien}`}>
                                Edit Pasien
                            </NavLink>
                        </div>
                    </section>

                    {/* Grafik perkembangan */}
                    <section className="grafik-perkembangan">
                        <h3 className="judul-grafik">
                            Grafik Perkembangan
                        </h3>

                        <label htmlFor="jenis-pemeriksaan">
                            Pilih jenis pemeriksaan yang ingin dilihat:
                        </label>

                        <select
                                id="jenis-pemeriksaan"
                                name="jenis_pemeriksaan"
                                value={jenisPemeriksaan}
                                onChange={(e) => setJenisPemeriksaan(e.target.value)}
                        >
                            <option value="" disabled>
                                Pilih Jenis Pemeriksaan
                            </option>
                            <option value="hemoglobin">Hemoglobin (Hb)</option>
                            <option value="ureum">Ureum</option>
                            <option value="kreatinin">Kreatinin</option>
                            <option value="kalium">Kalium</option>
                            <option value="natrium">Natrium</option>
                            <option value="kalsium">Kalsium</option>
                            <option value="fosfat">Fosfat</option>
                            <option value="albumin">Albumin</option>
                            <option value="gula-darah">Gula Darah</option>
                        </select>

                        {/* Tempat grafik ditampilkan nantinya */}
                        {/* Menampilkan grafik berdasarkan jenis pemeriksaan */}
                        <div className="grafik">
                            {!jenisPemeriksaan ? (
                                <p>Silakan pilih jenis pemeriksaan.</p>
                            ) : dataGrafikTerurut.length === 0 ? (
                                <p>Belum ada data pemeriksaan.</p>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={dataGrafikTerurut}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="tanggal"
                                            tickFormatter={(tanggal) =>
                                                new Date(tanggal).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    timeZone: 'UTC'
                                                })
                                            }
                                        />
                                        <YAxis />
                                        <Tooltip
                                            formatter={(value, name, props) => [
                                                `${value} ${props.payload.satuan ?? ''}`,
                                                'Nilai Hasil'
                                            ]}
                                        />
                                        <Line
                                            type="linear"
                                            dataKey="nilai"
                                            name="Nilai Hasil"
                                            stroke="#16876b"
                                            strokeWidth={3}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </section>

                    {/* Riwayat pemeriksaan */}
                    <section className="riwayat-pemeriksaan">
                        <h3>Riwayat Pemeriksaan</h3>
                        <p>Daftar hasil pemeriksaan berdasarkan tanggal</p>

                        <table className="tabel-riwayat-pemeriksaan">
                            <thead>
                                <tr>
                                    <th>Tanggal</th>
                                    <th>Jenis</th>
                                    <th>Nilai Hasil</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loadingRiwayat ? (
                                    <tr>
                                        <td colSpan="3">
                                            Memuat riwayat pemeriksaan...
                                        </td>
                                    </tr>
                                ) : errorRiwayat ? (
                                    <tr>
                                        <td colSpan="3">{errorRiwayat}</td>
                                    </tr>
                                ) : riwayatDitampilkan.length > 0 ? (
                                    riwayatDitampilkan.map((item, index) => (
                                        <tr key={`${item.tanggal_pemeriksaan}-${item.waktu_pemeriksaan}-${index}`}>
                                            <td>{item.tanggal_pemeriksaan}</td>
                                            <td>{item.nama_pemeriksaan}</td>
                                            <td>{item.nilai_hasil}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3">
                                            Belum ada riwayat pemeriksaan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="pagination">
                            <span>
                                {currentPage} dari {totalPages}
                            </span>

                            <div className="pagination-button">
                                <button
                                    type="button"
                                    aria-label="Halaman sebelumnya"
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                >
                                    &lt;
                                </button>

                                <button
                                    type="button"
                                    aria-label="Halaman berikutnya"
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                >
                                    &gt;
                                </button>
                            </div>
                        </div>

                        <div className="aksi-riwayat">
                            <NavLink to={`/tambah_pemeriksaan/${pasien.id_pasien}`}>
                                Tambah Pemeriksaan
                            </NavLink>
                        </div>
                    </section>

                    {/* Riwayat sesi hemodialisis */}
                    <section className="riwayat-sesi-hemodialisis">
                        <h3>Riwayat Sesi Hemodialisis</h3>
                        <p>Jumlah sesi dan catatan setiap sesi</p>
                        <table className="tabel-riwayat-hemodialisis">
                            <thead>
                                <tr>
                                    <th>Tanggal</th>
                                    <th>Durasi</th>
                                    <th>KT/V</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loadingSesi ? (
                                    <tr>
                                        <td colSpan="3">
                                            Memuat riwayat sesi hemodialisis...
                                        </td>
                                    </tr>
                                ) : errorSesi ? (
                                    <tr>
                                        <td colSpan="3">{errorSesi}</td>
                                    </tr>
                                ) : sesiDitampilkan.length > 0 ? (
                                    sesiDitampilkan.map((item) => (
                                        <tr key={item.id_sesi}>
                                            <td>{item.tanggal_sesi}</td>
                                            <td>{item.durasi} menit</td>
                                            <td>{item.kt_v ?? '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3">
                                            Belum ada riwayat sesi hemodialisis.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* Pagination sesi hemodialisis */}
                        <div className="pagination">
                            <span>{currentPageSesi} dari {totalPagesSesi}</span>
                            <div className="pagination-button">
                                <button
                                    type="button"
                                    aria-label="Halaman sebelumnya"
                                    disabled={currentPageSesi === 1}
                                    onClick={() => setCurrentPageSesi(currentPageSesi - 1)}
                                >
                                    &lt;
                                </button>
                                <button
                                    type="button"
                                    aria-label="Halaman berikutnya"
                                    disabled={currentPageSesi === totalPagesSesi}
                                    onClick={() => setCurrentPageSesi(currentPageSesi + 1)}
                                >
                                    &gt;
                                </button>
                            </div>
                        </div>
                        <div className="aksi-riwayat">
                            <NavLink  to={`/tambah_sesi_hemodialisis/${pasien.id_pasien}`}>
                                Tambah Sesi
                            </NavLink>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}

export default DetailPasien;
