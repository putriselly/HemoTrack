import { useState, useEffect } from 'react';
import './dashboard.css';
import logo from '../assets/logo.png';
import { NavLink } from 'react-router-dom';

function Dashboard() {
    const [ringkasan, setRingkasan] = useState({
        total_pasien: 0,
        total_hd: 0
    });
    const [pasienTerbaru, setPasienTerbaru] = useState([])
    useEffect(() => {
        // Fungsi untuk mengambil data ringkasan dari backend
        const ambilRingkasan = async () => {
            try {
                const response = await fetch('http://localhost:5000/dashboard/ringkasan');
                // Memastikan permintaan berhasil
                if (!response.ok) {
                    throw new Error('Gagal mengambil data ringkasan');
                }
                // Mengubah respons menjadi objek JavaScript
                const data = await response.json();
                // Menyimpan data ke state
                setRingkasan(data);
            } catch (error) {
                console.error('Terjadi kesalahan:', error);
            }
        };
        ambilRingkasan();
    }, []);
    useEffect(() => {
        const ambilPasisienTerbaru = async () => {
            try {
                const response = await fetch('http://localhost:5000/dashboard/pasien-terbaru');
                if(!response.ok){
                    throw new Error('Gagal mengambil data pasien terbaru');
                }
                const data = await response.json();
                console.log('Data dari backend:', data);
                console.log('Apakah array:', Array.isArray(data));
                setPasienTerbaru(data)
            } catch (error){
                console.error('Terjadi kesalahan:', error);
            }
        };
        ambilPasisienTerbaru();
    }, []);
    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');
    return (
        <div className="dashboard">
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
            <div className="dashboard-content">
                <header className="dashboard-header">
                    <h3 className="name-page">Dashboard</h3>
                    <p className="dokter-name">
                        Selamat Datang, {namaTenagaMedis}
                    </p>
                </header>
                <main>
                    <div className="total-pasien">
                        <h3>{ringkasan.total_pasien}</h3>
                        <h3>Total Pasien</h3>
                    </div>

                    <div className="total-HD">
                        <h3>{ringkasan.total_hd}</h3>
                        <h3>Total HD</h3>
                    </div>
                    <h3 className="data-pasien-terbaru">
                        Data Pasien Terbaru
                    </h3>
                    <div className="table-pasien-terbaru">
                        <table className="table-pasien">
                            <thead>
                                <tr>
                                    <th>Nama Pasien</th>
                                    <th>ID Pasien</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pasienTerbaru.map((pasien) => (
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
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Dashboard;
