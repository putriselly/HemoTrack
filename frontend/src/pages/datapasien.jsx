import './datapasien.css';
import logo from '../assets/logo.png';
import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function DataPasien() {
    const [dataPasien, setDataPasien] = useState([])
    const [searchPasien, setSearchPasien] = useState('')
    const [currentPage, setCurrentPage] = useState(1);
    const pasienPerPage = 5;
    useEffect (() => {
        const ambilDataPasien = async () => {
            try {
                const response = await fetch('http://localhost:5000/pasien');
                if(!response.ok){
                    throw new Error('Gagal mengambil data pasien');

                }
                const data = await response.json();
                setDataPasien(data);
            }catch(error){
                console.error('Terjadi kesalahan:', error);
            }
        };
        ambilDataPasien();
    }, []);
    const pasienDifilter = dataPasien.filter((pasien) => {
        const nama = pasien.nama_pasien.toLowerCase();
        const id = String(pasien.id_pasien);
        const keyword = searchPasien.toLowerCase();

        return nama.includes(keyword) || id.includes(keyword);
    });
    const totalPages = Math.ceil(pasienDifilter.length / pasienPerPage);
    // Menghitung posisi awal data berdasarkan halaman aktif
    const indexAwal = (currentPage - 1) * pasienPerPage;

    // Mengambil maksimal 5 pasien untuk halaman aktif
    const pasienDitampilkan = pasienDifilter.slice(
        indexAwal,
        indexAwal + pasienPerPage
    );
    useEffect(() => {
        setCurrentPage(1);
    }, [searchPasien]);
    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');
    return (
        <div className="data-pasien">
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
                <button className="logout-button">
                    Log Out
                </button>
            </nav>

            {/* Konten utama */}
            <div className="data-pasien-content">
                {/* Header halaman */}
                <header className="dashboard-header">
                    <h3 className="name-page">Data Pasien</h3>
                    <p className="dokter-name">
                        Selamat Datang, {namaTenagaMedis}
                    </p>
                </header>

                <main>
                    {/* Pencarian pasien */}
                    <div className="search">
                        <input
                            type="text"
                            id="search-pasien"
                            placeholder="Masukan nama/ID pasien"
                            value = {searchPasien}
                            onChange={(e) => setSearchPasien(e.target.value)}
                        />
                        <button>Search</button>
                    </div>

                    {/* Tabel pasien */}
                    <div className="tabel">
                        <table className="tabel-pasien">
                            <thead>
                                <tr>
                                    <th>Nama Pasien</th>
                                    <th>ID Pasien</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pasienDitampilkan.map((pasien) => (
                                    <tr key={pasien.id_pasien}>
                                        <td>{pasien.nama_pasien}</td>
                                        <td>{pasien.id_pasien}</td>
                                        <td>
                                            <NavLink to={`/detail_pasien/${pasien.id_pasien}`} className="btn-detail">
                                                Detail
                                            </NavLink>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Navigasi halaman */}
                        <div className="pagination">
                            <span>{currentPage} dari {totalPages}</span>
                            <div className="pagination-button">
                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    aria-label="Halaman sebelumnya"
                                >
                                    &lt;
                                </button>
                                <button 
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage >= totalPages}
                                    aria-label="Halaman berikutnya"
                                >
                                    &gt;
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default DataPasien;
