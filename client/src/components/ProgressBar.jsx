export default function ProgressBar({ allocated, need, label = 'Teralokasi' }) {
  const percent = need > 0 ? Math.min(100, Math.round((allocated / need) * 100)) : 0;
  return (
    <div className="mt-2">
      <div className="flex items-center justify-between text-[12px] font-semibold text-textSecondary">
        <span>{label}</span>
        <span>{allocated}/{need}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-navyTint" aria-hidden="true">
        <div className="h-full rounded-full bg-amber transition-all duration-200" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
