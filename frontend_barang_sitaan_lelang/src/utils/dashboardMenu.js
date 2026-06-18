export const getDashboardMenu = (role) => {
  switch (role) {
    case 'Super Admin':
      return [
        { label: 'Dashboard', path: '/dashboard/admin' },
        { label: 'Users', path: '/admin/users' },
        { label: 'Role', path: '/admin/role' },
        { label: 'Barang', path: '/admin/barang' },
        { label: 'Gudang', path: '/admin/gudang' },
        { label: 'Penilaian', path: '/admin/penilaian' },
        { label: 'Lelang', path: '/admin/lelang' },
        { label: 'Pembayaran', path: '/admin/pembayaran' },
        { label: 'Laporan', path: '/admin/laporan' },
        { label: 'Settings', path: '/admin/settings' },
      ];
    case 'Petugas Penyitaan':
      return [
        { label: 'Dashboard', path: '/dashboard/penyitaan' },
        { label: 'Barang Sitaan', path: '/penyitaan/barang-sitaan' },
        { label: 'Dokumen Barang', path: '/penyitaan/dokumen-barang' },
        { label: 'Verifikasi Barang', path: '/penyitaan/verifikasi-barang' },
      ];
    case 'Petugas Gudang':
      return [
        { label: 'Dashboard', path: '/dashboard/gudang' },
        { label: 'Gudang', path: '/gudang/gudang' },
        { label: 'Lokasi Penyimpanan', path: '/gudang/lokasi-penyimpanan' },
        { label: 'Mutasi Barang', path: '/gudang/mutasi-barang' },
      ];
    case 'Tim Penilai':
      return [
        { label: 'Dashboard', path: '/dashboard/penilai' },
        { label: 'Penilaian Barang', path: '/penilai/penilaian-barang' },
        { label: 'Riwayat Penilaian', path: '/penilai/riwayat-penilaian' },
      ];
    case 'Petugas Lelang':
      return [
        { label: 'Dashboard', path: '/dashboard/lelang' },
        { label: 'Jadwal Lelang', path: '/lelang/jadwal-lelang' },
        { label: 'Kelola Lelang', path: '/lelang/kelola-lelang' },
        { label: 'Pemenang Lelang', path: '/lelang/pemenang-lelang' },
      ];
    case 'Peserta Lelang':
      return [
        { label: 'Dashboard', path: '/dashboard/peserta' },
        { label: 'Lelang Aktif', path: '/peserta/lelang-aktif' },
        { label: 'Riwayat Penawaran', path: '/peserta/riwayat-penawaran' },
        { label: 'Pembayaran', path: '/peserta/pembayaran' },
        { label: 'Profil', path: '/peserta/profil' },
      ];
    default:
      return [{ label: 'Dashboard', path: '/dashboard/peserta' }];
  }
};
