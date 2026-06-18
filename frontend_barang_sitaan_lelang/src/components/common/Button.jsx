const Button = ({ type = 'button', loading = false, children, className = '', ...props }) => {
  return (
    <button
      type={type}
      disabled={loading}
      className={`inline-flex w-full items-center justify-center gap-3 rounded-3xl bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-700/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-sky-600/25 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      {...props}
    >
      {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {children}
    </button>
  );
};

export default Button;
