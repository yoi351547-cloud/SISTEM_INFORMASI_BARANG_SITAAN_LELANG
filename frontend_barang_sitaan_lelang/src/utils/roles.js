export const ROLE_NAMES = {
  SUPER_ADMIN: 'Super Admin',
  PETUGAS_PENYITAAN: 'Petugas Penyitaan',
  PETUGAS_GUDANG: 'Petugas Gudang',
  TIM_PENILAI: 'Tim Penilai',
  PETUGAS_LELANG: 'Petugas Lelang',
  PESERTA_LELANG: 'Peserta Lelang',
};

export const ROLE_REDIRECT_MAP = {
  [ROLE_NAMES.SUPER_ADMIN]: '/dashboard/admin',
  [ROLE_NAMES.PETUGAS_PENYITAAN]: '/dashboard/penyitaan',
  [ROLE_NAMES.PETUGAS_GUDANG]: '/dashboard/gudang',
  [ROLE_NAMES.TIM_PENILAI]: '/dashboard/penilai',
  [ROLE_NAMES.PETUGAS_LELANG]: '/dashboard/lelang',
  [ROLE_NAMES.PESERTA_LELANG]: '/dashboard/peserta',
};
