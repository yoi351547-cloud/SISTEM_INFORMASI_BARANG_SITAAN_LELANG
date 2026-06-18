import { useMemo } from 'react';
import { FiClock, FiTrendingUp, FiShield, FiPackage } from 'react-icons/fi';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';

const bidHistory = [
  { id: 'TRX-701', item: 'TV LED 50 inch', auction: 'Elektronik Modern', amount: 2500000, date: '14 Juni 2026', status: 'Menang' },
  { id: 'TRX-702', item: 'Sepeda Motor Honda', auction: 'Kendaraan Ringan', amount: 4450000, date: '13 Juni 2026', status: 'Tertinggal' },
  { id: 'TRX-703', item: 'Smartphone Premium', auction: 'Gadget Terbaru', amount: 3200000, date: '12 Juni 2026', status: 'Diproses' },
  { id: 'TRX-704', item: 'Mesin Cuci 8kg', auction: 'Peralatan Rumah Tangga', amount: 1480000, date: '11 Juni 2026', status: 'Kalah' },
];

const summaryWidgets = [
  { label: 'Total Penawaran', value: 24, icon: FiTrendingUp, className: 'from-sky-600 to-cyan-500' },
  { label: 'Menang', value: 5, icon: FiShield, className: 'from-emerald-600 to-teal-500' },
  { label: 'Dalam Proses', value: 8, icon: FiClock, className: 'from-indigo-600 to-violet-500' },
  { label: 'Kalah', value: 11, icon: FiPackage, className: 'from-rose-600 to-fuchsia-500' },
];

const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const RiwayatPenawaran = () => {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);

  return (
    <DashboardLayout menu={menu} title="Riwayat Penawaran" subtitle={`Hai ${user?.nama_lengkap || 'Peserta'}, review semua penawaran Anda.`}>
      <div className="space-y-6">
        <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-sky-500">Riwayat Penawaran</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Lihat perkembangan lelang dan hasil penawaran Anda.</h1>
              <p className="mt-3 text-sm text-slate-500">Semua penawaran tersimpan rapi, jadi Anda bisa memantau status dan hasil secara cepat.</p>
            </div>
            <div className="inline-flex items-center rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-700">
              <span className="mr-3 inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500" />Akun aktif
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryWidgets.map((widget) => {
              const Icon = widget.icon;
              return (
                <div key={widget.label} className={`rounded-3xl bg-linear-to-br ${widget.className} p-6 text-white shadow-lg shadow-slate-950/10`}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.32em] text-sky-100/90">{widget.label}</p>
                      <p className="mt-4 text-3xl font-semibold">{widget.value}</p>
                    </div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/15 text-white">
                      <Icon className="h-6 w-6" />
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
              <h2 className="text-2xl font-semibold text-slate-900">Detail Penawaran</h2>
              <p className="mt-2 text-sm text-slate-500">Telusuri setiap sukses dan penawaran yang masih menunggu konfirmasi.</p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <FiClock className="h-4 w-4" /> Terbaru
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-4xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.3em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Item</th>
                  <th className="px-6 py-4">Lelang</th>
                  <th className="px-6 py-4">Penawaran</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {bidHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.id}</td>
                    <td className="px-6 py-4">{row.item}</td>
                    <td className="px-6 py-4">{row.auction}</td>
                    <td className="px-6 py-4">{formatCurrency(row.amount)}</td>
                    <td className="px-6 py-4">{row.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${row.status === 'Menang' ? 'bg-emerald-100 text-emerald-700' : row.status === 'Diproses' ? 'bg-sky-100 text-sky-700' : row.status === 'Kalah' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>{row.status}</span>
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

export default RiwayatPenawaran;
