import { useEffect, useMemo, useState } from 'react';
import { FaChartPie, FaClipboardList, FaShoppingCart, FaBoxOpen, FaUsers, FaClock, FaShieldAlt } from 'react-icons/fa';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';
import dashboardService from '@/services/dashboardService.js';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';

const dashboardCardsConfig = [
  {
    key: 'activeAuctions',
    title: 'Lelang Aktif',
    icon: FaChartPie,
    gradient: 'from-cyan-500 to-sky-600',
  },
  {
    key: 'totalItems',
    title: 'Barang Terdaftar',
    icon: FaBoxOpen,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    key: 'incomingPayments',
    title: 'Pembayaran Baru',
    icon: FaClipboardList,
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    key: 'totalTransactions',
    title: 'Transaksi',
    icon: FaShoppingCart,
    gradient: 'from-orange-500 to-amber-500',
  },
];

const panelItems = [
  {
    title: 'Pengguna Baru 7 Hari',
    key: 'newUsersLast7Days',
    icon: FaUsers,
    iconClass: 'bg-sky-500/10 text-sky-600',
  },
  {
    title: 'Barang Masuk 7 Hari',
    key: 'newItemsLast7Days',
    icon: FaClock,
    iconClass: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    title: 'Transaksi Baru 7 Hari',
    key: 'newPaymentsLast7Days',
    icon: FaShieldAlt,
    iconClass: 'bg-indigo-500/10 text-indigo-600',
  },
];

const formatDateTime = (value) => {
  try {
    return new Date(value).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return value || '-';
  }
};

export default function DashboardPage() {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);
  const [summary, setSummary] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');

    try {
      const summaryResponse = await dashboardService.summary();
      const activityResponse = await dashboardService.activity();

      setSummary(summaryResponse?.summary || summaryResponse || {});
      setActivity(activityResponse?.activity || activityResponse || []);
    } catch (err) {
      setError('Gagal memuat data dashboard. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  const dashboardCards = useMemo(
    () =>
      dashboardCardsConfig.map((card) => ({
        ...card,
        value: summary?.[card.key] ?? 0,
      })),
    [summary],
  );

  return (
    <DashboardLayout menu={menu} title="Dashboard" subtitle={`Selamat datang kembali, ${user?.nama_lengkap || 'Pengguna'}`}>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-4xl bg-linear-to-r from-sky-700 via-slate-900 to-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20">
          <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-200/80">Ringkasan Dashboard</p>
                  <h1 className="text-4xl font-semibold sm:text-5xl">Halo, {user?.nama_lengkap || 'Peserta'}.</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200/90 sm:text-base">
                    Pantau status lelang, aktivitas terbaru, dan statistik penting dalam tampilan dashboard yang lebih rapi.
                  </p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.32em] text-sky-100/80">Peran Anda</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{user?.role || 'Peserta Lelang'}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/10">
                  <p className="text-sm uppercase tracking-[0.32em] text-sky-100/80">Total Pengguna</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{summary?.totalUsers ?? 0}</p>
                  <p className="mt-3 text-sm text-slate-200/80">Jumlah akun terdaftar dalam sistem.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/10">
                  <p className="text-sm uppercase tracking-[0.32em] text-sky-100/80">Pembayaran Tertunda</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{summary?.incomingPayments ?? 0}</p>
                  <p className="mt-3 text-sm text-slate-200/80">Jumlah pembayaran yang belum selesai.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {dashboardCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.key} className={`rounded-4xl bg-linear-to-br ${card.gradient} p-6 ring-1 ring-white/10 shadow-lg shadow-slate-950/10 backdrop-blur-xl`}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15 text-white shadow-inner shadow-slate-950/20">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.28em] text-slate-200/80">{card.title}</p>
                        <p className="mt-3 text-3xl font-semibold text-white">{card.value.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-80 items-center justify-center rounded-4xl bg-white p-10 shadow-xl shadow-slate-900/10">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="rounded-4xl bg-rose-50 p-8 text-rose-700 shadow-sm ring-1 ring-rose-200">
            <p className="text-lg font-semibold">Terjadi kesalahan</p>
            <p className="mt-3 text-sm">{error}</p>
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
            <div className="space-y-6">
              <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Ringkasan Lelang</h2>
                    <p className="mt-2 text-sm text-slate-500">Status saat ini dan rincian aktivitas sistem.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-2 text-sm text-slate-600">Data diperbarui setiap 15 detik</div>
                </div>

                <div className="mt-8 grid gap-5 xl:grid-cols-2">
                  <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Lelang Aktif</p>
                    <p className="mt-4 text-4xl font-semibold text-slate-900">{summary?.activeAuctions ?? 0}</p>
                    <p className="mt-4 text-sm text-slate-500">Jumlah lelang yang saat ini aktif dan dapat diikuti.</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Barang Tersedia</p>
                    <p className="mt-4 text-4xl font-semibold text-slate-900">{summary?.totalItems ?? 0}</p>
                    <p className="mt-4 text-sm text-slate-500">Total barang sitaan yang tercatat di sistem.</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Transaksi</p>
                    <p className="mt-4 text-4xl font-semibold text-slate-900">{summary?.totalTransactions ?? 0}</p>
                    <p className="mt-4 text-sm text-slate-500">Total transaksi yang sudah dicatat.</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Pembayaran Baru</p>
                    <p className="mt-4 text-4xl font-semibold text-slate-900">{summary?.incomingPayments ?? 0}</p>
                    <p className="mt-4 text-sm text-slate-500">Transaksi pembayaran baru yang perlu ditindaklanjuti.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Aktivitas Terbaru</h2>
                    <p className="mt-2 text-sm text-slate-500">Catatan perubahan dan tindakan terakhir dari pengguna.</p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {activity.length === 0 ? (
                    <div className="rounded-[1.75rem] border border-dashed border-slate-200 bg-slate-50 p-7 text-slate-500">
                      Tidak ada aktivitas terbaru.
                    </div>
                  ) : (
                    activity.map((item, index) => (
                      <div key={`${item.activity}-${index}`} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-base font-semibold text-slate-900">{item.activity}</p>
                            <p className="mt-1 text-sm text-slate-500">Pengguna: {item.user}</p>
                          </div>
                          <p className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                            {formatDateTime(item.created_at)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 className="text-2xl font-semibold text-slate-900">Statistik Mingguan</h2>
                <p className="mt-2 text-sm text-slate-500">Perkembangan penting selama satu minggu terakhir.</p>
                <div className="mt-8 grid gap-4">
                  {panelItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.key} className="flex items-center gap-4 rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5">
                        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${item.iconClass}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">{item.title}</p>
                          <p className="mt-2 text-3xl font-semibold text-slate-900">{summary?.[item.key] ?? 0}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-4xl bg-linear-to-br from-sky-700 to-indigo-700 p-8 text-white shadow-2xl shadow-slate-950/20">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-sky-100/80">Ringkasan Cepat</p>
                    <h2 className="mt-3 text-2xl font-semibold">Kondisi Sistem Saat Ini</h2>
                  </div>
                </div>
                <div className="mt-8 grid gap-4">
                  <div className="rounded-[1.75rem] bg-white/10 p-6">
                    <p className="text-sm text-slate-200/80">Total Pengguna</p>
                    <p className="mt-4 text-4xl font-semibold text-white">{summary?.totalUsers ?? 0}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/10 p-6">
                    <p className="text-sm text-slate-200/80">Total Barang</p>
                    <p className="mt-4 text-4xl font-semibold text-white">{summary?.totalItems ?? 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
