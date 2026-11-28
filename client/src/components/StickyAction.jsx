export default function StickyAction({ children }) {
  if (!children) return null;
  return (
    <div className="sticky bottom-0 z-20 shrink-0 border-t border-navyLine bg-page px-3 py-2 pb-[max(8px,env(safe-area-inset-bottom))]">
      {children}
    </div>
  );
}

export function PrimaryButton({ children, onClick, disabled = false, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`min-h-12 w-full rounded-2xl bg-navy px-4 py-3 text-base font-bold text-page active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-navyLine disabled:text-textSecondary ${className}`}
    >
      {children}
    </button>
  );
}
