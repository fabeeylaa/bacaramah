import { formatDate } from '../lib/status.js';

export default function Timeline({ items }) {
  if (!items?.length) return <p className="text-sm text-textSecondary">Belum ada riwayat.</p>;
  return (
    <ol className="relative ml-2 space-y-3 border-l border-navyLine pl-4">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-page bg-amber" aria-hidden="true" />
          <div className="rounded-2xl bg-page p-3">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-bold text-navy">{item.event}</h4>
              <span className="shrink-0 text-[11px] text-textSecondary">{formatDate(item.at)}</span>
            </div>
            <p className="mt-1 text-sm text-textSecondary">{item.actor}</p>
            {item.detail ? <p className="mt-1 text-sm text-textSecondary">{item.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
