import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import AuthLayout from '@/layouts/AuthLayout.jsx';
import Button from '@/components/common/Button.jsx';
import Input from '@/components/common/Input.jsx';
import authService from '@/services/authService.js';

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.search).get('token');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const password = watch('password');

  const onSubmit = async (values) => {
    if (!token) {
      toast.error('Token reset password tidak ditemukan');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.resetPassword({ token, password: values.password });
      toast.success(response.message || 'Password berhasil diperbarui');
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(error?.message || 'Terjadi kesalahan saat memperbarui password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <AuthLayout
        formTitle="Reset Password"
        formSubtitle="Buat password baru untuk akun Anda"
        footerText="Sudah ingat password?"
        footerLinkText="Kembali ke Login"
        footerLinkTo="/login"
      >
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password Baru
            </label>
            <div className="relative">
              <div className="flex items-center gap-3 rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 transition duration-300 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15">
                <FiLock className="text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimal 8 karakter"
                  className="w-full bg-transparent text-slate-950 outline-none placeholder:text-slate-400"
                  {...register('password', {
                    required: 'Password wajib diisi',
                    minLength: {
                      value: 8,
                      message: 'Password minimal 8 karakter',
                    },
                  })}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-4 text-slate-500 transition hover:text-slate-900"
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-rose-500">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">
              Konfirmasi Password
            </label>
            <div className="relative">
              <div className="flex items-center gap-3 rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 transition duration-300 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15">
                <FiLock className="text-slate-400" />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Ulangi password"
                  className="w-full bg-transparent text-slate-950 outline-none placeholder:text-slate-400"
                  {...register('confirmPassword', {
                    required: 'Konfirmasi password wajib diisi',
                    validate: (value) => value === password || 'Password harus sama',
                  })}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-4 top-4 text-slate-500 transition hover:text-slate-900"
                aria-label={showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-xs text-rose-500">{errors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" loading={loading}>
            Perbarui Password
          </Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default ResetPassword;
