import { useMemo } from 'react';
import { FiCreditCard, FiDollarSign, FiClock, FiLock } from 'react-icons/fi';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';
import Button from '@/components/common/Button.jsx';

const payments = [
  { id: 'INV-1101', amount: 2250000, due: '18 Juni 2026', status: 'Menunggu', method: 'Transfer Bank' },
  { id: 'INV-1102', amount: 1250000, due: '20 Juni 2026', status: 'Lunas', method: 'E-wallet' },
  { id: 'INV-1103', amount: 3450000, due: '23 Juni 2026', status: 'Menunggu', method: 'Transfer Bank' },
];

const stats = [
  { label: 'Total Tagihan', value: 'Rp 6.950.000', icon: FiDollarSign },
  { label: 'Tagihan Belum Dibayar', value: '2', icon: FiClock },
  { label: 'Pembayaran Lunas', value: '1', icon: FiLock },
];

const Pembayaran = () => {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);

  return (
    <DashboardLayout menu={menu} title="Pembayaran" subtitle={`Halo ${user?.nama_lengkap || 'Peserta'}, kelola pembayaran Anda di sini.`}>
      <div className="space-y-6">
        <div className="rounded-4xl bg-linear-to-br from-slate-950 via-sky-900 to-cyan-700 p-8 text-white shadow-2xl shadow-slate-950/20">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-sky-200/80">Status Pembayaran</p>
              <h1 className="mt-3 text-3xl font-semibold">Total tagihan terbaru dan status transaksi Anda.</h1>
              <p className="mt-3 text-sm text-sky-100/80">Bayar cepat agar lelang Anda tetap berjalan tanpa gangguan.</p>
            </div>
            <Button className="w-full max-w-max bg-white/10 text-white hover:bg-white/20">Ajukan Pembayaran</Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-3xl bg-white/10 p-6">
                  <div className="flex items-center gap-3 text-sky-100">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-sky-100/80">{stat.label}</p>
                      <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Tagihan Aktif</h2>
              <p className="mt-2 text-sm text-slate-500">Bayar sebelum jatuh tempo agar penawaran Anda tetap valid.</p>
            </div>
            <Button className="w-full max-w-max">Lihat Semua Tagihan</Button>
          </div>

          <div className="mt-8 overflow-hidden rounded-4xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.3em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Invoice</th>
                  <th className="px-6 py-4">Jumlah</th>
                  <th className="px-6 py-4">Metode</th>
                  <th className="px-6 py-4">Jatuh Tempo</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{payment.id}</td>
                    <td className="px-6 py-4">{payment.amount.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</td>
                    <td className="px-6 py-4">{payment.method}</td>
                    <td className="px-6 py-4">{payment.due}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${payment.status === 'Lunas' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{payment.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Button type="button" className="w-full max-w-max bg-slate-950 text-white hover:bg-slate-800">Bayar</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Pembayaran;
