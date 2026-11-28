export const STATUS_FLOW = [
  'Diajukan',
  'Terverifikasi',
  'Terbuka',
  'Sebagian teralokasi',
  'Teralokasi penuh',
  'Damal distribusi',
  'Diterima',
];

export const APPROVED_STATUSES = ['Terverifikasi', 'Terbuka', 'Sebagian teralokasi', 'Teralokasi penuh', 'Damal distribusi', 'Diterima'];
export const OPEN_FOR_OFFER_STATUSES = ['Terbuka', 'Sebagian teralokasi'];
export const VOLUNTEER_STAGES = ['Dialokasikan', 'Diambil', 'Dalam perjalanan', 'Diserahkan'];

export function activeAllocated(requestId, allocations) {
  return allocations
    .filter((allocation) => allocation.requestId === requestId)
    .reduce((total, allocation) => total + Number(allocation.quantity || 0), 0);
}

export function allocatedForOffer(offerId, allocations) {
  return allocations
    .filter((allocation) => allocation.offerId === offerId)
    .reduce((total, allocation) => total + Number(allocation.quantity || 0), 0);
}

export function remainingFor(request, allocations) {
  return Math.max(Number(request.need || 0) - activeAllocated(request.id, allocations), 0);
}

export function canOffer(request, allocations) {
  return APPROVED_STATUSES.includes(request.status) && OPEN_FOR_OFFER_STATUSES.includes(request.status) && remainingFor(request, allocations) > 0;
}

export function recomputeRequest(request, allocations) {
  if (!['Terbuka', 'Sebagian teralokasi', 'Teralokasi penuh'].includes(request.status)) return request;
  const allocated = activeAllocated(request.id, allocations);
  const remaining = Math.max(Number(request.need || 0) - allocated, 0);
  let status = 'Terbuka';
  if (allocated > 0 && remaining > 0) status = 'Sebagian teralokasi';
  if (remaining === 0) status = 'Teralokasi penuh';
  return { ...request, status, updatedAt: new Date().toISOString() };
}

export function statusTone(status) {
  if (status === 'Diterima') return 'done';
  if (status === 'Ditolak') return 'danger';
  if (status === 'Teralokasi penuh') return 'done';
  if (status === 'Damal distribusi') return 'navy';
  if (status === 'Sebagian teralokasi') return 'medium';
  if (status === 'Diajukan') return 'low';
  return 'navyTint';
}

export function nextVolunteerStage(status) {
  const index = VOLUNTEER_STAGES.indexOf(status);
  if (index < 0 || index >= VOLUNTEER_STAGES.length - 1) return null;
  return VOLUNTEER_STAGES[index + 1];
}

export function urgencyTone(urgency) {
  if (urgency === 'High') return 'high';
  if (urgency === 'Medium') return 'medium';
  return 'low';
}

export function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value));
}
