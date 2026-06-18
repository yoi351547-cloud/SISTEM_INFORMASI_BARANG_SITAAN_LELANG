import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import Button from '@/components/common/Button.jsx';
import Input from '@/components/common/Input.jsx';
import useAuth from '@/hooks/useAuth.js';
import { ROLE_REDIRECT_MAP } from '@/utils/roles.js';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await login({ email: values.email, password: values.password });
      const redirectPath = ROLE_REDIRECT_MAP[response.role || response.user?.role] || '/dashboard/admin';
      navigate(redirectPath, { replace: true });
      toast.success('Login berhasil');
    } catch (error) {
      toast.error(error?.message || 'Login gagal, periksa kembali data Anda');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100 text-slate-900">
      <Toaster position="top-right" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-2xl" />
      <div className="pointer-events-none absolute -right-40 bottom-12 h-72 w-72 rounded-full bg-sky-100/30 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="w-full max-w-md rounded-4xl bg-white/95 p-8 shadow-2xl ring-1 ring-slate-200/80 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-16 w-16 place-items-center rounded-[1.75rem] bg-sky-100 text-sky-700 shadow-lg shadow-sky-500/10">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 11V5.5L12 2L20 5.5V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 11V19.5L12 22L4 19.5V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 11V7.5H16V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 16H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Sistem Informasi
              <br />
              Barang Sitaan Lelang
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
              Masuk untuk melanjutkan ke sistem
            </p>
          </div>

          <form className="mt-10 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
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
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukkan password"
              icon={<FiLock />}
              error={errors.password}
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
              {...register('password', {
                required: 'Password wajib diisi',
              })}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 bg-white text-sky-600 focus:ring-sky-600"
                  {...register('remember')}
                />
                Ingat saya
              </label>
              <Link to="/forgot-password" className="text-sm font-semibold text-sky-600 transition hover:text-sky-800">
                Lupa password?
              </Link>
            </div>

            <Button type="submit" loading={loading}>
              Masuk Sistem
            </Button>

          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Belum punya akun?{' '}
            <Link to="/register" className="font-semibold text-sky-600 transition hover:text-sky-800">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
