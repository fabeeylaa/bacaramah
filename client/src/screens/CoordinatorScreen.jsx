import { useState } from 'react';
import BottomSheet from '../components/BottomSheet.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RequestCard from '../components/RequestCard.jsx';
import SkeletonList from '../components/SkeletonList.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { PrimaryButton } from '../components/StickyAction.jsx';
import { VOLUNTEERS } from '../data/mockData.js';
import { activeAllocated, allocatedForOffer, remainingFor, statusTone } from '../lib/status.js';

export default function CoordinatorScreen({ screen, requests, offers, allocations, loading, onOpen, approve, reject, allocate, advance }) {
  if (loading) return <SkeletonList />;
  if (screen === 'Verifikasi') return <Verification requests={requests} allocations={allocations} onOpen={onOpen} approve={approve} reject={reject} />;
  if (screen === 'Penawaran') return <Offers requests={requests} offers={offers} allocations={allocations} allocate={allocate} onOpen={onOpen} />;
  if (screen === 'Distribusi') return <Distribution requests={requests} allocations={allocations} advance={advance} onOpen={onOpen} />;
  return <Dashboard requests={requests} allocations={allocations} onOpen={onOpen} />;
}

function Dashboard({ requests, allocations, onOpen }) {
  const pending = requests.filter((item) => item.status === 'Diajukan');
  const open = requests.filter((item) => item.status === 'Terbuka' || item.status === 'Sebagian teralokasi');
  const distributing = requests.filter((item) => item.status === 'Damal distribusi');
  const received = requests.filter((item) => item.status === 'Diterima');
  const stats = [
    { label: 'Menunggu verifikasi', value: pending.length },
    { label: 'Kebutuhan terbuka', value: open.length },
    { label: 'Damal distribusi', value: distributing.length },
    { label: 'Diterima', value: received.length },
  ];
  return (
    <div className="space-y-4">
      <section className="rounded-[24px] bg-navy p-4 text-page">
        <h2 className="text-lg font-bold">Dashboard koordinator</h2>
        <p className="mt-1 text-sm text-navyTint">Satu organisasi mengelola banyak komunitas.</p>
      </section>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[24px] border border-navyLine bg-page p-4">
            <p className="text-3xl font-bold text-navy">{item.value}</p>
            <p className="mt-1 text-sm text-textSecondary">{item.label}</p>
          </div>
        ))}
      </div>
      <section>
        <h2 className="mb-2 text-lg font-bold text-navy">Menunggu verifikasi</h2>
        {pending.length ? <div className="space-y-3">{pending.map((request) => <RequestCard key={request.id} request={request} allocations={allocations} onOpen={onOpen} />)}</div> : <EmptyState icon="check" title="Antrean kosong" description="Tidak ada request baru." />}
      </section>
    </div>
  );
}

function Verification({ requests, allocations, onOpen, approve, reject }) {
  const [rejectSheet, setRejectSheet] = useState(null);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const pending = requests.filter((item) => item.status === 'Diajukan');
  if (!pending.length) return <EmptyState icon="check" title="Tidak ada antrean" description="Semua request sudah diproses." />;

  const submitReject = () => {
    if (!reason.trim()) { setError('Alasan penolakan wajib diisi.'); return; }
    reject(rejectSheet, reason.trim());
    setRejectSheet(null); setReason(''); setError('');
  };

  return (
    <div className="space-y-3">
      {pending.map((request) => (
        <article key={request.id} className="rounded-[24px] border border-navyLine bg-page p-4">
          <RequestCard request={request} allocations={allocations} onOpen={onOpen} showContact />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="min-h-11 rounded-2xl bg-navy px-3 text-sm font-bold text-page active:scale-95" onClick={() => approve(request.id)}>Setujui</button>
            <button className="min-h-11 rounded-2xl border border-navyLine px-3 text-sm font-bold text-navy active:scale-95" onClick={() => setRejectSheet(request.id)}>Tolak</button>
          </div>
        </article>
      ))}
      {rejectSheet ? (
        <BottomSheet title="Tolak request" onClose={() => setRejectSheet(null)} footer={<PrimaryButton onClick={submitReject}>Tolak dengan alasan</PrimaryButton>}>
          <label className="block" htmlFor="alasan-tolak">
            <span className="mb-1 block text-sm font-bold text-navy">Alasan penolakan</span>
            <textarea id="alasan-tolak" className="input min-h-24" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Tulis alasan jelas." />
            {error ? <span className="mt-1 block text-sm font-semibold text-danger">{error}</span> : null}
          </label>
        </BottomSheet>
      ) : null}
    </div>
  );
}

function Offers({ requests, offers, allocations, allocate, onOpen }) {
  const [sheet, setSheet] = useState(null);
  const pending = offers.filter((offer) => offer.status === 'Menunggu');
  if (!pending.length) return <EmptyState icon="box" title="Belum ada penawaran" description="Penawaran donatur muncul di sini." />;

  return (
    <div className="space-y-3">
      {pending.map((offer) => {
        const request = requests.find((item) => item.id === offer.requestId);
        const remaining = request ? remainingFor(request, allocations) : 0;
        return (
          <article key={offer.id} className="rounded-[24px] border border-navyLine bg-page p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-navy">{request?.category ?? 'Kebutuhan'}</h2>
                <p className="text-sm text-textSecondary">{offer.donorName}</p>
              </div>
              <StatusBadge tone="navyTint">Menunggu</StatusBadge>
            </div>
            <p className="mt-2 text-sm text-textSecondary">Tawaran {offer.quantity} {request?.unit ?? 'unit'}</p>
            {offer.note ? <p className="mt-1 text-sm text-textSecondary">{offer.note}</p> : null}
            <p className="mt-2 text-sm font-semibold text-navy">Sisa {remaining} {request?.unit ?? 'unit'}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="min-h-11 rounded-2xl border border-navyLine px-3 text-sm font-bold text-navy active:scale-95" onClick={() => onOpen(offer.requestId)}>Lihat request</button>
              <button className="min-h-11 rounded-2xl bg-navy px-3 text-sm font-bold text-page active:scale-95" onClick={() => setSheet(offer.id)}>Alokasi</button>
            </div>
          </article>
        );
      })}
      {sheet ? <AllocationSheet offer={offers.find((item) => item.id === sheet)} request={requests.find((item) => item.id === offers.find((offer) => offer.id === sheet)?.requestId)} allocations={allocations} onClose={() => setSheet(null)} allocate={allocate} /> : null}
    </div>
  );
}

function AllocationSheet({ offer, request, allocations, onClose, allocate }) {
  const remaining = request ? remainingFor(request, allocations) : 0;
  const offerRemaining = Math.max(offer.quantity - allocatedForOffer(offer.id, allocations), 0);
  const maxQuantity = Math.min(remaining, offerRemaining);
  const [quantity, setQuantity] = useState(String(Math.max(1, maxQuantity)));
  const [volunteerId, setVolunteerId] = useState(VOLUNTEERS[0].id);
  const [error, setError] = useState('');
  const amount = Number(quantity);

  const submit = (mode) => {
    const finalAmount = mode === 'penuh' ? maxQuantity : amount;
    if (!Number.isFinite(finalAmount) || finalAmount < 1) { setError('Jumlah alokasi minimal 1.'); return; }
    if (finalAmount > remaining) { setError(`Alokasi melebihi sisa. Sisa ${remaining} ${request?.unit ?? 'unit'}.`); return; }
    if (finalAmount > offerRemaining) { setError(`Alokasi melebihi jumlah penawaran. Tersedia ${offerRemaining}.`); return; }
    allocate(offer.id, finalAmount, volunteerId);
    onClose();
  };

  return (
    <BottomSheet title="Alokasi penawaran" onClose={onClose}>
      <p className="text-sm text-textSecondary">Sisa kebutuhan {remaining} {request?.unit ?? 'unit'}. Tersedia {offerRemaining} dari tawaran.</p>
      <label className="mt-3 block" htmlFor="jumlah-alokasi">
        <span className="mb-1 block text-sm font-bold text-navy">Jumlah alokasi</span>
        <input id="jumlah-alokasi" className="input" type="number" min="1" max={maxQuantity} inputMode="numeric" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
      </label>
      <label className="mt-3 block" htmlFor="relawan">
        <span className="mb-1 block text-sm font-bold text-navy">Penugasan relawan</span>
        <select id="relawan" className="input" value={volunteerId} onChange={(event) => setVolunteerId(event.target.value)}>
          {VOLUNTEERS.map((volunteer) => <option key={volunteer.id} value={volunteer.id}>{volunteer.name}</option>)}
        </select>
      </label>
      {error ? <p className="mt-2 text-sm font-semibold text-danger">{error}</p> : null}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button className="min-h-12 rounded-2xl border border-navyLine font-bold text-navy active:scale-95" onClick={() => submit('sebagian')}>Alokasi sebagian</button>
        <button className="min-h-12 rounded-2xl bg-navy font-bold text-page active:scale-95" onClick={() => submit('penuh')}>Alokasi penuh</button>
      </div>
    </BottomSheet>
  );
}

function Distribution({ requests, allocations, advance, onOpen }) {
  const active = requests.filter((item) => item.status === 'Teralokasi penuh' || item.status === 'Damal distribusi');
  if (!active.length) return <EmptyState icon="truck" title="Belum ada distribusi" description="Request teralokasi penuh muncul di sini." />;
  return (
    <div className="space-y-3">
      {active.map((request) => {
        const tasks = allocations.filter((allocation) => allocation.requestId === request.id);
        return (
          <article key={request.id} className="rounded-[24px] border border-navyLine bg-page p-4">
            <div className="flex items-start justify-between gap-2">
              <div><h2 className="font-bold text-navy">{request.category}</h2><p className="text-sm text-textSecondary">{request.community}</p></div>
              <StatusBadge tone={statusTone(request.status)}>{request.status}</StatusBadge>
            </div>
            <p className="mt-2 text-sm text-textSecondary">Teralokasi {activeAllocated(request.id, allocations)}/{request.need} {request.unit}</p>
            <div className="mt-3 space-y-2">{tasks.map((task) => <div key={task.id} className="rounded-2xl bg-lavender p-3 text-sm"><p className="font-bold text-navy">{task.volunteerName}</p><p className="text-textSecondary">{task.status}</p><p className="text-textSecondary">{task.quantity} {request.unit}</p></div>)}</div>
            <div className="mt-3 grid gap-2">
              <button className="min-h-11 rounded-2xl border border-navyLine font-bold text-navy active:scale-95" onClick={() => onOpen(request.id)}>Lihat detail</button>
              {request.status === 'Teralokasi penuh' ? <button className="min-h-11 rounded-2xl bg-navy font-bold text-page active:scale-95" onClick={() => advance(request.id)}>Mulai distribusi</button> : null}
              {request.status === 'Damal distribusi' ? <button className="min-h-11 rounded-2xl bg-navy font-bold text-page active:scale-95" onClick={() => advance(request.id)}>Tandai diterima</button> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
