import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const AuthLayout = ({ formTitle, formSubtitle, footerText, footerLinkText, footerLinkTo, children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-950 via-sky-900 to-cyan-700 text-slate-900">
      <div className="pointer-events-none absolute -left-28 top-12 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-[42rem] overflow-hidden rounded-[2.5rem] bg-white shadow-[0_35px_70px_rgba(15,23,42,0.18)] ring-1 ring-sky-200/40">
          <div className="bg-gradient-to-r from-sky-600 to-cyan-500 px-8 py-10 text-center text-white">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20 shadow-lg shadow-sky-500/20">
              <FiHome className="h-8 w-8" />
            </div>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              {formTitle}
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-100 sm:text-base">
              {formSubtitle}
            </p>
          </div>

          <div className="px-8 py-10 sm:px-10">{children}</div>

          <p className="mt-4 text-center text-sm text-slate-600 px-8 pb-8 sm:px-10">
            {footerText}{' '}
            <Link to={footerLinkTo} className="font-semibold text-sky-700 transition hover:text-sky-900">
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
