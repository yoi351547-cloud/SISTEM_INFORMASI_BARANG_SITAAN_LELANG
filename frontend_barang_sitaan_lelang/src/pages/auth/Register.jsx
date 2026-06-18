import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiCreditCard, FiEye, FiEyeOff, FiLock, FiMail, FiPhone, FiUpload, FiUser } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import AuthLayout from '@/layouts/AuthLayout.jsx';
import Button from '@/components/common/Button.jsx';
import Input from '@/components/common/Input.jsx';
import useAuth from '@/hooks/useAuth.js';
import { ROLE_REDIRECT_MAP } from '@/utils/roles.js';

const IS_TESTING = false;

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register: registerUser, login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const fileRegister = register('foto_ktp');

  const password = watch('password');

  const onFileChange = (event) => {
    const file = event.target.files?.[0];
    const allowedTypes = ['image/jpeg', 'image/png'];
    const maxSize = 5 * 1024 * 1024;

    if (file && !allowedTypes.includes(file.type)) {
      toast.error('Format file harus JPG atau PNG');
      return;
    }

    if (file && file.size > maxSize) {
      toast.error('Ukuran file maksimal 5MB');
      return;
    }

    setSelectedFile(file || null);
    setValue('foto_ktp', file || null, { shouldValidate: true });
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const selectedFileName = selectedFile?.name || 'Belum ada file dipilih';

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('nama_lengkap', values.nama_lengkap);
      formData.append('nik', values.nik || '');
      formData.append('email', values.email);
      formData.append('no_hp', values.no_hp);
      formData.append('password', values.password);
      if (selectedFile) {
        formData.append('foto_ktp', selectedFile);
      }

      const response = await registerUser(formData);
      toast.success(response?.message || 'Registrasi berhasil');
      const loginResponse = await login({ email: values.email, password: values.password });
      const redirectPath = ROLE_REDIRECT_MAP[loginResponse.role || loginResponse.user?.role] || '/dashboard/admin';
      navigate(redirectPath, { replace: true });
    } catch (error) {
      const backendMessage = error?.message || (error?.errors && error.errors[0]?.msg);
      toast.error(backendMessage || 'Registrasi gagal, coba lagi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <AuthLayout
        formTitle="Buat Akun Baru"
        formSubtitle="Lengkapi data untuk menjadi peserta lelang"
        footerText="Sudah punya akun?"
        footerLinkText="Masuk sekarang"
        footerLinkTo="/login"
      >
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate encType="multipart/form-data">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="nama_lengkap"
              label="Nama Lengkap"
              type="text"
              placeholder="Nama lengkap"
              icon={<FiUser />}
              error={errors.nama_lengkap}
              {...register('nama_lengkap', {
                required: 'Nama lengkap wajib diisi',
              })}
            />
            <Input
              id="nik"
              label="NIK (opsional jika belum punya KTP)"
              type="text"
              placeholder="16 digit NIK"
              icon={<FiCreditCard />}
              error={errors.nik}
              {...register('nik', {
                pattern: {
                  value: /^\d{16}$/,
                  message: 'NIK harus 16 digit angka jika diisi',
                },
              })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="name@domain.com"
              icon={<FiMail />}
              error={errors.email}
              {...register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email tidak valid',
                },
              })}
            />
            <Input
              id="no_hp"
              label="No HP"
              type="tel"
              placeholder="08xx-xxxx-xxxx"
              icon={<FiPhone />}
              error={errors.no_hp}
              {...register('no_hp', {
                required: 'Nomor HP wajib diisi',
              })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Minimal 8 karakter"
              icon={<FiLock />}
              suffix={
                <button
                  type="button"
                  className="text-slate-500 transition hover:text-slate-900"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              }
              error={errors.password}
              {...register('password', {
                required: 'Password wajib diisi',
                minLength: {
                  value: 8,
                  message: 'Password minimal 8 karakter',
                },
              })}
            />
            <Input
              id="confirmPassword"
              label="Konfirmasi Password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Ulangi password"
              icon={<FiLock />}
              suffix={
                <button
                  type="button"
                  className="text-slate-500 transition hover:text-slate-900"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              }
              error={errors.confirmPassword}
              {...register('confirmPassword', {
                required: 'Konfirmasi password wajib diisi',
                validate: (value) => value === password || 'Password harus sama',
              })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="foto_ktp" className="block text-sm font-medium text-slate-700">
              Upload Foto KTP (opsional jika belum punya KTP)
            </label>
            <label
              htmlFor="foto_ktp"
              className="flex cursor-pointer items-center justify-between gap-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 transition duration-300 hover:border-[#2563EB] hover:bg-slate-100"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#2563EB]/10 text-[#2563EB]">
                  <FiUpload className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900">{selectedFile ? 'Ganti file KTP' : 'Pilih file KTP'}</p>
                  <p className="text-xs text-slate-500">{selectedFileName} • JPG/PNG, maksimal 5MB</p>
                </div>
              </div>
              <span className="rounded-3xl bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2563EB]">
                {selectedFile ? 'Ganti' : 'Unggah'}
              </span>
            </label>
            <input
              id="foto_ktp"
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              {...fileRegister}
              onChange={(event) => {
                fileRegister.onChange(event);
                onFileChange(event);
              }}
            />
            {errors.foto_ktp && <p className="text-xs text-rose-500">{errors.foto_ktp.message}</p>}
          </div>

          {previewUrl && (
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="mb-3 text-sm font-semibold text-slate-700">Preview Foto KTP</p>
              <img src={previewUrl} alt="Preview KTP" className="max-h-56 w-full rounded-3xl object-contain" />
            </div>
          )}

          <label className="inline-flex items-center gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 bg-white text-[#2563EB] focus:ring-[#2563EB]"
              {...register('accepted', {
                required: 'Anda harus menyetujui syarat dan ketentuan',
              })}
            />
            Saya menyetujui syarat dan ketentuan
          </label>
          {errors.accepted && <p className="text-xs text-rose-500">{errors.accepted.message}</p>}

          <Button type="submit" loading={loading}>
            Daftar Sekarang
          </Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default Register;
