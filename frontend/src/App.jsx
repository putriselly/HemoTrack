import { Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import DataPasien from './pages/datapasien';
import TambahPasien from './pages/tambahpasien';
import TambahPemeriksaan from './pages/tambahpemeriksaan';
import TambahSesiHemodialisis from './pages/tambahsesihemodialisis';
import DetailPasien from './pages/detailpasien';
import EditPasien from './pages/editpasien';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/data_pasien" element={<DataPasien />} />
            <Route path="/tambah_pasien" element={<TambahPasien />} />
            <Route path="/tambah_pemeriksaan/:id" element={<TambahPemeriksaan />} />
            <Route path="/tambah_sesi_hemodialisis/:id" element={<TambahSesiHemodialisis />} />
            <Route path="/detail_pasien/:id" element={<DetailPasien />} />
            <Route path="/edit_pasien/:id" element={<EditPasien />} />
        </Routes>
    );
}

export default App;