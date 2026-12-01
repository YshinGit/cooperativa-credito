const variants = {
  critical: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20 dark:border-red-500/30',
  high: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20 dark:border-orange-500/30',
  medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 dark:border-amber-500/30',
  low: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-500/30',
  neutral: 'surface-muted text-secondary border-default',
  brand: 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-500/20 dark:border-brand-500/30',
};

export default function Badge({ variant = 'neutral', children, icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${variants[variant]}`}
    >
      {Icon && <Icon size={12} />}
      {children}
    </span>
  );
}