import { NavLink, useNavigate } from 'react-router-dom';
import { FiBell, FiSearch, FiMail, FiLogOut } from 'react-icons/fi';
import useAuth from '@/hooks/useAuth.js';

const DashboardLayout = ({ menu, title, subtitle, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-sky-950 text-white lg:w-80 lg:border-r lg:border-b-0">
          <div className="flex flex-col gap-8 border-b border-sky-800 px-6 py-7">
            <div className="space-y-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-600/20 text-2xl font-bold text-sky-300">
                SI
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Sistem Informasi</p>
                <p className="mt-3 text-2xl font-semibold leading-tight text-white">Barang Sitaan & Lelang</p>
              </div>
            </div>
          </div>

          <div className="px-6 py-6">
            <div className="rounded-4xl bg-sky-900/95 p-5 shadow-lg shadow-slate-950/20 ring-1 ring-sky-700">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-3xl bg-sky-500/15 text-sky-200 ring-1 ring-sky-400" />
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-sky-300">{user?.role || 'Peserta Lelang'}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{user?.nama_lengkap || 'Dummy Ismy'}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-sky-300">{user?.email || 'ismy@gmail.com'}</p>
            </div>
          </div>

          <div className="space-y-2 px-6">
            {menu.map((item) => (
              <NavLink
                key={item.label}
                to={item.path || '#'}
                end
                className={({ isActive }) =>
                  `block rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10'
                      : 'text-slate-200 hover:bg-slate-800/90 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto border-t border-sky-800 px-6 py-6">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
            >
              <span className="inline-flex items-center justify-center gap-2">
                <FiLogOut className="h-4 w-4" /> Logout
              </span>
            </button>
          </div>
        </aside>

        <main className="flex-1 p-6 lg:p-10">
          <div className="mb-6 flex flex-col gap-4 rounded-4xl bg-white px-6 py-6 shadow-sm ring-1 ring-slate-200/80 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xl font-semibold text-slate-900">{title}</p>
              <p className="mt-2 text-slate-500">{subtitle}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative hidden sm:block">
                <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari data..."
                  className="w-80 rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-sky-500"
                />
              </div>
              <div className="inline-flex items-center gap-3">
                <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-700 transition hover:bg-slate-100">
                  <FiBell className="h-5 w-5" />
                </button>
                <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-700 transition hover:bg-slate-100">
                  <FiMail className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
