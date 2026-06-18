import DashboardLayout from '@/layouts/DashboardLayout.jsx';
import useAuth from '@/hooks/useAuth.js';
import { getDashboardMenu } from '@/utils/dashboardMenu.js';

const PlaceholderPage = ({ title, description }) => {
  const { user, role } = useAuth();
  const menu = getDashboardMenu(role);

  return (
    <DashboardLayout menu={menu} title={title} subtitle={description || `Halaman ${title}`}>
      <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200/80">
        <h1 className="text-3xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-3 text-slate-600">{description || `Halaman ini sudah berfungsi untuk ${title}.`}</p>
        <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          Konten halaman ini masih placeholder, tetapi navigasi dan layout sudah aktif.
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PlaceholderPage;
