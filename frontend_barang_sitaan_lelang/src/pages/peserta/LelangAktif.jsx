import { useMemo, useState } from 'react';
import { FiSearch, FiClock, FiArrowRight, FiMapPin, FiTag } from 'react-icons/fi';
import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';
import Button from '@/components/common/Button.jsx';

const auctionItems = [
  {
    id: 'LB-001',
    name: 'Sepeda Motor Yamaha',
    category: 'Kendaraan',
    location: 'Bekasi',
    currentBid: 2350000,
    closing: '2 jam 45 menit',
    status: 'Berlangsung',
  },
  {
    id: 'LB-002',
    name: 'Laptop Gaming 15 inch',
    category: 'Elektronik',
    location: 'Jakarta Selatan',
    currentBid: 7200000,
    closing: '5 jam 12 menit',
    status: 'Berlangsung',
  },
  {
    id: 'LB-003',
    name: 'Perhiasan Emas 24K',
    category: 'Perhiasan',
    location: 'Bandung',
    currentBid: 14500000,
    closing: '10 jam 3 menit',
    status: 'Berlangsung',
  },
];

const summaryCards = [
  { title: 'Total Lelang', value: 18 },
  { title: 'Dipantau', value: 7 },
  { title: 'Taruhan Teratas', value: 'Rp 14.500.000' },
];

const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const LelangAktif = () => {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);
  const [query, setQuery] = useState('');

  const filteredAuctions = useMemo(
    () => auctionItems.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase()) || item.location.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <DashboardLayout menu={menu} title="Lelang Aktif" subtitle={`Halo ${user?.nama_lengkap || 'Peserta'}, lihat lelang yang sedang berjalan.`}>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Lelang Aktif</p>
                <h1 className="mt-3 text-3xl font-semibold text-slate-900">Pantau semua lelang yang sedang berlangsung.</h1>
                <p className="mt-3 text-sm text-slate-500">Temukan barang favorit, lihat harga terbaru, dan ajukan penawaran sebelum waktu habis.</p>
              </div>
              <Button className="max-w-max">Buat Penawaran Baru</Button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {summaryCards.map((card) => (
                <div key={card.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{card.title}</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{card.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-4xl bg-linear-to-br from-sky-700 to-cyan-600 p-8 text-white shadow-2xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-200/80">Agenda Cepat</p>
            <h2 className="mt-4 text-3xl font-semibold">Selesaikan penawaran sebelum waktu habis.</h2>
            <p className="mt-3 text-sm text-sky-100/90">Gunakan fitur filter untuk mempersempit tampilan dan pilih lelang dengan peluang terbaik.</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm text-sky-100">Lelang Terdekat</p>
                <p className="mt-2 text-xl font-semibold">{auctionItems[0].name}</p>
                <p className="mt-1 text-sm text-sky-100/80">{auctionItems[0].closing} lagi</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm text-sky-100">Jenis Favorit</p>
                <p className="mt-2 text-xl font-semibold">Elektronik & Kendaraan</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Daftar Lelang</h2>
              <p className="mt-2 text-sm text-slate-500">Lihat detail lelang, harga saat ini, dan lokasi barang.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full max-w-sm">
                <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari lelang atau kategori"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-sky-500"
                />
              </div>
              <Button className="w-full max-w-max">Filter</Button>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {filteredAuctions.map((item) => (
              <div key={item.id} className="rounded-4xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-500">
                      <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">{item.category}</span>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        <FiMapPin /> {item.location}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-600">Kode Lelang: {item.id}</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:auto-cols-max xl:grid-flow-col xl:items-center">
                    <div className="rounded-3xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200">
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Harga Saat Ini</p>
                      <p className="mt-3 text-xl font-semibold text-slate-900">{formatCurrency(item.currentBid)}</p>
                    </div>
                    <div className="rounded-3xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200">
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Waktu Tersisa</p>
                      <p className="mt-3 text-xl font-semibold text-slate-900">{item.closing}</p>
                    </div>
                    <Button className="min-w-40">Lihat Detail</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LelangAktif;
