import { useMemo } from 'react';
import useAuth from './useAuth.js';
import { ROLE_NAMES } from '@/utils/roles.js';

const useRole = () => {
  const { role } = useAuth();

  const permissions = useMemo(() => {
    if (!role) return [];
    if (role === ROLE_NAMES.SUPER_ADMIN) return ['admin'];
    if (role === ROLE_NAMES.PETUGAS_PENYITAAN) return ['penyitaan'];
    if (role === ROLE_NAMES.PETUGAS_GUDANG) return ['gudang'];
    if (role === ROLE_NAMES.TIM_PENILAI) return ['penilai'];
    if (role === ROLE_NAMES.PETUGAS_LELANG) return ['lelang'];
    if (role === ROLE_NAMES.PESERTA_LELANG) return ['peserta'];
    return [];
  }, [role]);

  return { role, permissions };
};

export default useRole;
