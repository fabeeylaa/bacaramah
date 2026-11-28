import StatusBadge from './StatusBadge.jsx';
import ProgressBar from './ProgressBar.jsx';
import { activeAllocated, formatDate, remainingFor, statusTone, urgencyTone } from '../lib/status.js';

export default function RequestCard({ request, allocations, onOpen, showContact = false }) {
  const allocated = activeAllocated(request.id, allocations);
  const remaining = remainingFor(request, allocations);
  return (
    <article className="rounded-[24px] border border-navyLine bg-page p-4 shadow-sm active:scale-[0.99] transition-transform duration-150">
      <button className="block w-full text-left" onClick={() => onOpen(request.id)} aria-label={`Buka ${request.category}`}>
        <div className="mb-2 flex items-start justify-between gap-2">
          <StatusBadge tone={statusTone(request.status)}>{request.status}</StatusBadge>
          <StatusBadge tone={urgencyTone(request.urgency)}>{request.urgency}</StatusBadge>
        </div>
        <h3 className="text-base font-bold text-navy">{request.category}</h3>
        <p className="mt-1 text-sm text-textSecondary">{request.community}</p>
        <p className="mt-1 text-sm text-textSecondary">{request.location}</p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-bold text-navy">{remaining}</p>
            <p className="text-[12px] font-semibold text-textSecondary">sisa {request.unit}</p>
          </div>
          <div className="text-right text-[12px] text-textSecondary">
            <p>Butuh {request.need} {request.unit}</p>
            <p>{formatDate(request.updatedAt)}</p>
          </div>
        </div>
        <ProgressBar allocated={allocated} need={request.need} />
        {request.note ? <p className="mt-2 line-clamp-2 text-sm text-textSecondary">{request.note}</p> : null}
        {showContact ? <p className="mt-2 text-[12px] text-textSecondary">Kontak {request.contact}</p> : null}
      </button>
    </article>
  );
}
