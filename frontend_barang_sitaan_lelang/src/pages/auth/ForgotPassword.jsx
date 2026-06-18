import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiMail } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import AuthLayout from '@/layouts/AuthLayout.jsx';
import Button from '@/components/common/Button.jsx';
import Input from '@/components/common/Input.jsx';
import authService from '@/services/authService.js';

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await authService.forgotPassword({ email: values.email });
      toast.success(response.message || 'Link reset password telah dikirim ke email Anda');
    } catch (error) {
      toast.error(error?.message || 'Gagal mengirim permintaan reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <AuthLayout
        formTitle="Lupa Password"
        formSubtitle="Masukkan email untuk menerima instruksi reset password"
        footerText="Ingat password Anda?"
        footerLinkText="Kembali ke Login"
        footerLinkTo="/login"
      >
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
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
          <Button type="submit" loading={loading}>
            Kirim Link Reset
          </Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default ForgotPassword;
