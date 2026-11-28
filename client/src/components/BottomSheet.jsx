import Icon from './Icon.jsx';

export default function BottomSheet({ title, children, onClose, footer }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-x-hidden" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-navy/30 animate-fade-in" aria-label="Tutup" onClick={onClose} />
      <section className="relative z-10 max-h-[88dvh] w-full max-w-[430px] overflow-y-auto rounded-t-[24px] bg-page px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 animate-slide-up">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-navyLine" />
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-navy">{title}</h2>
          <button className="grid place-items-center rounded-full bg-navyTint text-navy active:scale-95" onClick={onClose} aria-label="Tutup">
            <Icon name="x" size={20} />
          </button>
        </div>
        <div>{children}</div>
        {footer ? <div className="mt-4">{footer}</div> : null}
      </section>
    </div>
  );
}
