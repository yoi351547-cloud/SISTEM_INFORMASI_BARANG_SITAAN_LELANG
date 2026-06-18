const Input = ({ id, label, icon, suffix, error, className = '', ...props }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <div
        className={`relative flex items-center gap-3 rounded-[1.5rem] border bg-sky-50 px-4 py-3 transition duration-300 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/15 ${
          error ? 'border-rose-300' : 'border-sky-200'
        }`}
      >
        {icon && <span className="text-slate-400">{icon}</span>}
        <input
          id={id}
          className="w-full bg-transparent pr-10 text-slate-950 outline-none placeholder:text-slate-400"
          {...props}
        />
        {suffix && <div className="absolute right-4 top-1/2 -translate-y-1/2">{suffix}</div>}
      </div>
      {error && <p className="text-xs text-rose-500">{error.message}</p>}
    </div>
  );
};

export default Input;
