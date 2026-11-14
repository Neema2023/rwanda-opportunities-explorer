
function Badge({ children, variant = "default" }) {
  const styles = {
    default: "bg-slate-100 text-slate-700",
    featured: "bg-amber-100 text-amber-800",
    free: "bg-green-100 text-green-700",
    paid: "bg-blue-100 text-blue-700",
    full: "bg-red-100 text-red-700",
    available: "bg-emerald-100 text-emerald-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
}

export default Badge;
