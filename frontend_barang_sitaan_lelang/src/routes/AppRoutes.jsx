import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.js';
import { ROLE_REDIRECT_MAP } from '@/utils/roles.js';
import Login from '@/pages/auth/Login.jsx';
import Register from '@/pages/auth/Register.jsx';
import ForgotPassword from '@/pages/auth/ForgotPassword.jsx';
import ResetPassword from '@/pages/auth/ResetPassword.jsx';
import Unauthorized from '@/pages/Unauthorized.jsx';
import PrivateRoute from '@/routes/PrivateRoute.jsx';
import RoleRoute from '@/routes/RoleRoute.jsx';
import DashboardPage from '@/pages/dashboard/DashboardPage.jsx';
import LelangAktif from '@/pages/peserta/LelangAktif.jsx';
import RiwayatPenawaran from '@/pages/peserta/RiwayatPenawaran.jsx';
import Pembayaran from '@/pages/peserta/Pembayaran.jsx';
import Profil from '@/pages/peserta/Profil.jsx';
import PlaceholderPage from '@/components/common/PlaceholderPage.jsx';

const AppRoutes = () => {
  const { isAuthenticated, role } = useAuth();
  const homeRedirect = isAuthenticated && role ? ROLE_REDIRECT_MAP[role] : '/login';

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route
          path="/dashboard/admin"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/penyitaan"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Penyitaan']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/gudang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Gudang']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/penilai"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Tim Penilai']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/lelang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Lelang']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/peserta"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Peserta Lelang']}>
                <DashboardPage />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/peserta/lelang-aktif"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Peserta Lelang']}>
                <LelangAktif />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/peserta/riwayat-penawaran"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Peserta Lelang']}>
                <RiwayatPenawaran />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/peserta/pembayaran"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Peserta Lelang']}>
                <Pembayaran />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/peserta/profil"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Peserta Lelang']}>
                <Profil />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/penyitaan/barang-sitaan"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Penyitaan']}>
                <PlaceholderPage title="Barang Sitaan" description="Kelola daftar barang sitaan Anda." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/penyitaan/dokumen-barang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Penyitaan']}>
                <PlaceholderPage title="Dokumen Barang" description="Unggah dan verifikasi dokumen barang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/penyitaan/verifikasi-barang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Penyitaan']}>
                <PlaceholderPage title="Verifikasi Barang" description="Proses verifikasi barang sitaan secara cepat." />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/gudang/gudang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Gudang']}>
                <PlaceholderPage title="Gudang" description="Pantau stok dan lokasi gudang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/gudang/lokasi-penyimpanan"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Gudang']}>
                <PlaceholderPage title="Lokasi Penyimpanan" description="Kelola lokasi dan rak barang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/gudang/mutasi-barang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Gudang']}>
                <PlaceholderPage title="Mutasi Barang" description="Pindahkan barang antar lokasi dengan mudah." />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/penilai/penilaian-barang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Tim Penilai']}>
                <PlaceholderPage title="Penilaian Barang" description="Buat laporan penilaian barang lelang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/penilai/riwayat-penilaian"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Tim Penilai']}>
                <PlaceholderPage title="Riwayat Penilaian" description="Lihat hasil penilaian sebelumnya." />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/lelang/jadwal-lelang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Lelang']}>
                <PlaceholderPage title="Jadwal Lelang" description="Kelola jadwal dan sesi lelang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/lelang/kelola-lelang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Lelang']}>
                <PlaceholderPage title="Kelola Lelang" description="Atur lelang dan barang yang dilelang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/lelang/pemenang-lelang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Petugas Lelang']}>
                <PlaceholderPage title="Pemenang Lelang" description="Lihat nama-nama pemenang lelang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Users" description="Kelola data pengguna sistem." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/role"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Role" description="Atur hak akses pengguna." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/barang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Barang" description="Kelola barang sitaan dan inventaris." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/gudang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Gudang" description="Kelola gudang dan penyimpanan." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/penilaian"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Penilaian" description="Kelola proses penilaian barang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/lelang"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Lelang" description="Atur jadwal dan lokasi lelang." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/pembayaran"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Pembayaran" description="Kelola pembayaran dan transaksi." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/laporan"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Laporan" description="Lihat laporan operasional sistem." />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <PrivateRoute>
              <RoleRoute roles={['Super Admin']}>
                <PlaceholderPage title="Settings" description="Atur konfigurasi sistem." />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route path="/" element={<Navigate to={homeRedirect} replace />} />
        <Route path="*" element={<Navigate to={homeRedirect} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
