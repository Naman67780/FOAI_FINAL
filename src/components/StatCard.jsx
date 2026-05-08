export default function StatCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div className="stat-pill flex-1 min-w-0">
      <div className="flex items-center gap-1.5 mb-1">
        {Icon && <Icon className={`w-3 h-3 flex-shrink-0 ${accent || 'text-blue-500'}`} />}
        <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 truncate">
          {label}
        </span>
      </div>
      <span className="text-sm font-bold text-navy-900 dark:text-gray-100 truncate block text-center">
        {value}
      </span>
      {sub && (
        <span className="text-[10px] text-gray-400 dark:text-gray-500 text-center block mt-0.5">
          {sub}
        </span>
      )}
    </div>
  );
}
