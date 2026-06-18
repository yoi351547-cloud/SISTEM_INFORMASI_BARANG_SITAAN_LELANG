import { ROLE_NAMES } from './roles.js';

export const PERMISSIONS = {
  [ROLE_NAMES.SUPER_ADMIN]: ['manage_users', 'manage_barang', 'manage_lelang', 'view_reports'],
  [ROLE_NAMES.PETUGAS_PENYITAAN]: ['manage_penjualan', 'manage_dokumen'],
  [ROLE_NAMES.PETUGAS_GUDANG]: ['manage_inventory', 'view_storage'],
  [ROLE_NAMES.TIM_PENILAI]: ['manage_penilaian', 'view_penilaian'],
  [ROLE_NAMES.PETUGAS_LELANG]: ['manage_lelang', 'view_pemenang'],
  [ROLE_NAMES.PESERTA_LELANG]: ['bid_in_lelang', 'view_profile'],
};

export const canAccess = (role, permission) => {
  if (!role) return false;
  return PERMISSIONS[role]?.includes(permission) ?? false;
};
