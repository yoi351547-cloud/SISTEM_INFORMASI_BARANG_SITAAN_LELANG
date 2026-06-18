import { useState } from 'react';
import { FiUser, FiMail, FiPhone, FiLock, FiShield } from 'react-icons/fi';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';
import Button from '@/components/common/Button.jsx';
import Input from '@/components/common/Input.jsx';

const Profil = () => {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);
  const [profile, setProfile] = useState({
    nama_lengkap: user?.nama_lengkap || 'Nama Peserta',
    email: user?.email || 'user@example.com',
    no_hp: user?.no_hp || '0812xxxxxxx',
    nik: user?.nik || '1234567890123456',
  });

  const handleChange = (field) => (event) => {
    setProfile((prev) => ({ ...prev, [field]: event.target.value }));
  };

  return (
    <DashboardLayout menu={menu} title="Profil" subtitle="Perbarui data dan lihat informasi akun Anda.">
      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-slate-100 text-4xl font-bold text-slate-700">{user?.nama_lengkap?.charAt(0) || 'P'}</div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Akun Saya</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">{profile.nama_lengkap}</h1>
              <p className="mt-2 text-sm text-slate-500">{user?.role || 'Peserta Lelang'}</p>
            </div>
          </div>

          <div className="mt-8 space-y-4 rounded-4xl bg-slate-50 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Status Akun</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Terverifikasi</p>
              </div>
              <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Aktif</span>
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
              <FiShield className="h-5 w-5 text-sky-500" />
              <p className="text-sm text-slate-600">Keamanan akun Anda terjaga dengan otentikasi standar dan verifikasi data.</p>
            </div>
          </div>
        </div>

        <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Informasi Profil</h2>
              <p className="mt-2 text-sm text-slate-500">Perbarui data kontak dan identitas Anda dengan cepat.</p>
            </div>
            <Button type="button">Unggah Dokumen</Button>
          </div>

          <form className="mt-8 space-y-5">
            <Input id="nama_lengkap" label="Nama Lengkap" icon={<FiUser />} value={profile.nama_lengkap} onChange={handleChange('nama_lengkap')} />
            <Input id="email" label="Email" icon={<FiMail />} type="email" value={profile.email} onChange={handleChange('email')} />
            <Input id="no_hp" label="No HP" icon={<FiPhone />} value={profile.no_hp} onChange={handleChange('no_hp')} />
            <Input id="nik" label="NIK" icon={<FiLock />} value={profile.nik} onChange={handleChange('nik')} />
            <Button type="button">Simpan Perubahan</Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profil;
