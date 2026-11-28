export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-40 w-[calc(100%-24px)] max-w-[390px] -translate-x-1/2 px-3" role="status" aria-live="polite">
      <div className={`rounded-2xl px-4 py-3 text-sm font-semibold shadow-lg animate-slide-up ${toast.type === 'error' ? 'bg-dangerBg text-danger' : 'bg-navy text-page'}`}>
        {toast.message}
      </div>
    </div>
  );
}
