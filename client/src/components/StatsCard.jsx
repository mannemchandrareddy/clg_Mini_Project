const StatsCard = ({ icon, label, value, color = 'primary', trend }) => {
  const colorMap = {
    primary: 'from-[var(--color-primary)] to-[var(--color-primary-light)]',
    secondary: 'from-[var(--color-secondary)] to-[var(--color-secondary-dark)]',
    accent: 'from-[var(--color-accent)] to-[var(--color-accent-dark)]',
    danger: 'from-[var(--color-danger)] to-[var(--color-secondary-dark)]',
    success: 'from-[var(--color-success)] to-[#1e7d5a]',
    info: 'from-[var(--color-info)] to-[#2a6e8a]',
    warning: 'from-[var(--color-warning)] to-[#c48a00]'
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)] card-hover">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center text-white text-lg shadow-md`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
            trend > 0 ? 'bg-[rgba(45,157,120,0.1)] text-[var(--color-success)]' : 'bg-[rgba(230,57,70,0.1)] text-[var(--color-danger)]'
          }`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold font-[var(--font-heading)] text-[var(--color-text-primary)]">{value}</p>
      <p className="text-sm text-[var(--color-text-muted)] mt-1">{label}</p>
    </div>
  );
};

export default StatsCard;
