import './editpasien.css';
import logo from '../assets/logo.png';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function EditPasien() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [pasien, setPasien] = useState({
        nama_pasien: '',
        tanggal_lahir: '',
        jenis_kelamin: '',
        alamat: ''
    });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/pasien/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pasien)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message);
            }
            alert(data.message);
            navigate(`/detail_pasien/${id}`);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        const ambilPasien = async () => {
            try {
                const response = await fetch(`http://localhost:5000/pasien/${id}`);
                if (!response.ok) {
                    throw new Error('Gagal mengambil data pasien');
                }
                const data = await response.json();
                // Input date membutuhkan format YYYY-MM-DD
                const [hari, bulan, tahun] = data.tanggal_lahir.split('-');
                setPasien({
                    nama_pasien: data.nama_pasien,
                    tanggal_lahir: `${tahun}-${bulan}-${hari}`,
                    jenis_kelamin: data.jenis_kelamin,
                    alamat: data.alamat
                });
            } catch (error) {
                setError(error.message);
            }
        };
        ambilPasien();
    }, [id]);

    const namaTenagaMedis = localStorage.getItem('nama_tenaga_medis');

    return (
        <div className="edit-pasien">
            <nav className="sidebar">
                <img src={logo} alt="hemotrack-logo" className="dashboard-logo" />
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

            <div className="edit-pasien-content">
                <header className="dashboard-header">
                    <h3 className="name-page">Edit Pasien</h3>
                    <p className="dokter-name">
                        Selamat Datang, {namaTenagaMedis}
                    </p>
                </header>

                <main>
                    <h3 className="info-pasien">Informasi Pasien</h3>
                    {error && <p>{error}</p>}

                    <form onSubmit={handleSubmit}>
                        <div className="input">
                            <label htmlFor="nama-lengkap">Nama Lengkap</label>
                            <input
                                type="text"
                                id="nama-lengkap"
                                value={pasien.nama_pasien}
                                onChange={(e) => setPasien({
                                    ...pasien,
                                    nama_pasien: e.target.value
                                })}
                                placeholder='Masukan Nama Lengkap'
                            />

                            <label htmlFor="tanggal-lahir">Tanggal Lahir</label>
                            <input
                                type="date"
                                id="tanggal-lahir"
                                value={pasien.tanggal_lahir}
                                onChange={(e) => setPasien({
                                    ...pasien,
                                    tanggal_lahir: e.target.value
                                })}
                            />

                            <label htmlFor="jenis-kelamin">Jenis Kelamin</label>
                            <select
                                id="jenis-kelamin"
                                value={pasien.jenis_kelamin}
                                onChange={(e) => setPasien({
                                    ...pasien,
                                    jenis_kelamin: e.target.value
                                })}
                            >
                                <option value="" disabled>Pilih jenis kelamin</option>
                                <option value="laki-laki">Laki-laki</option>
                                <option value="perempuan">Perempuan</option>
                            </select>

                            <label htmlFor="alamat">Alamat</label>
                            <input
                                type="text"
                                id="alamat"
                                value={pasien.alamat}
                                onChange={(e) => setPasien({
                                    ...pasien,
                                    alamat: e.target.value
                                })}
                                placeholder='Masukan Alamat'
                            />
                        </div>
                        <div className="form-button">
                            {/* Aktifkan setelah proses simpan dibuat */}
                            <button type="submit" onClick={() => navigate(`/detail_pasien/${id}`)}>Simpan</button>
                            <button type="button" onClick={() => navigate(`/detail_pasien/${id}`)}>
                                Batal
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
}

export default EditPasien;