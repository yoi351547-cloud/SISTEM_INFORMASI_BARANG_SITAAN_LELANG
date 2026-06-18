import { Link } from 'react-router-dom';

const Unauthorized = () => (
  <div className="relative min-h-screen overflow-hidden bg-slate-100 text-slate-900">
    <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
    <div className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
    <div className="relative flex min-h-screen items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-4xl bg-white/95 p-10 shadow-2xl ring-1 ring-slate-200/80">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900">Akses Tidak Diizinkan</h1>
          <p className="mt-4 text-slate-500">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
          <Link
            to="/login"
            className="mt-8 inline-flex rounded-3xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Kembali ke Login
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default Unauthorized;
