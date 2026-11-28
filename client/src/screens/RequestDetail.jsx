import { useState } from 'react';
import BottomSheet from '../components/BottomSheet.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import StickyAction, { PrimaryButton } from '../components/StickyAction.jsx';
import Timeline from '../components/Timeline.jsx';
import { activeAllocated, canOffer, formatDate, remainingFor, statusTone, urgencyTone } from '../lib/status.js';

export default function RequestDetail({ request, offers, allocations, role, actions }) {
  const [offerOpen, setOfferOpen] = useState(false);
  const allocated = activeAllocated(request.id, allocations);
  const remaining = remainingFor(request, allocations);
  const requestOffers = offers.filter((offer) => offer.requestId === request.id);
  const requestAllocations = allocations.filter((allocation) => allocation.requestId === request.id);
  const donorCanOffer = role === 'Donatur' && canOffer(request, allocations);

  return (
    <div className="space-y-4 pb-4">
      <section className="relative overflow-hidden rounded-[24px] border border-navyLine bg-cream p-4">
        <span className="absolute right-3 top-3 h-20 w-20 rounded-full bg-amber/20" aria-hidden="true" />
        <div className="mb-2 flex flex-wrap items-center gap-2"><StatusBadge tone={statusTone(request.status)}>{request.status}</StatusBadge><StatusBadge tone={urgencyTone(request.urgency)}>{request.urgency}</StatusBadge></div>
        <h2 className="text-2xl font-bold text-navy">{request.category}</h2>
        <p className="mt-1 text-sm text-textSecondary">{request.community}</p>
        <p className="mt-1 text-sm text-textSecondary">{request.location}</p>
        <p className="mt-3 text-sm text-textSecondary">{request.note}</p>
        {role !== 'Donatur' ? <p className="mt-2 text-[12px] text-textSecondary">Kontak {request.contact}</p> : null}
      </section>

      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h3 className="text-lg font-bold text-navy">Kebutuhan</h3>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-lavender p-2"><p className="text-xl font-bold text-navy">{request.need}</p><p className="text-[11px] text-textSecondary">Butuh</p></div>
          <div className="rounded-2xl bg-lavender p-2"><p className="text-xl font-bold text-navy">{allocated}</p><p className="text-[11px] text-textSecondary">Teralokasi</p></div>
          <div className="rounded-2xl bg-lavender p-2"><p className="text-xl font-bold text-navy">{remaining}</p><p className="text-[11px] text-textSecondary">Sisa</p></div>
        </div>
        <p className="mt-2 text-sm text-textSecondary">Satuan {request.unit}. Dibuat {formatDate(request.createdAt)}.</p>
        <ProgressBar allocated={allocated} need={request.need} />
      </section>

      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h3 className="text-lg font-bold text-navy">Penawaran</h3>
        {requestOffers.length ? <div className="mt-3 space-y-2">{requestOffers.map((offer) => <div key={offer.id} className="rounded-2xl bg-lavender p-3"><p className="font-bold text-navy">{offer.donorName}</p><p className="text-sm text-textSecondary">{offer.quantity} {request.unit}</p><p className="text-[12px] text-textSecondary">{offer.status}</p></div>)}</div> : <p className="mt-2 text-sm text-textSecondary">Belum ada penawaran.</p>}
      </section>

      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h3 className="text-lg font-bold text-navy">Alokasi</h3>
        {requestAllocations.length ? <div className="mt-3 space-y-2">{requestAllocations.map((allocation) => <div key={allocation.id} className="rounded-2xl bg-lavender p-3"><p className="font-bold text-navy">{allocation.volunteerName}</p><p className="text-sm text-textSecondary">{allocation.quantity} {request.unit}</p><p className="text-[12px] text-textSecondary">{allocation.status}</p></div>)}</div> : <p className="mt-2 text-sm text-textSecondary">Belum ada alokasi.</p>}
      </section>

      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h3 className="text-lg font-bold text-navy">Riwayat per request</h3>
        <div className="mt-3"><Timeline items={request.history} /></div>
      </section>

      {offerOpen ? <OfferSheet request={request} remaining={remaining} onClose={() => setOfferOpen(false)} onSubmit={actions.submitOffer} /> : null}

      <StickyAction>
        {donorCanOffer ? <PrimaryButton onClick={() => setOfferOpen(true)}>Beri Tawaran</PrimaryButton> : null}
        {role === 'Koordinator' && request.status === 'Diajukan' ? <PrimaryButton onClick={() => actions.approve(request.id)}>Setujui request</PrimaryButton> : null}
        {role === 'Koordinator' && request.status === 'Terverifikasi' ? <PrimaryButton onClick={() => actions.advance(request.id)}>Buka untuk donatur</PrimaryButton> : null}
        {role === 'Koordinator' && request.status === 'Teralokasi penuh' ? <PrimaryButton onClick={() => actions.advance(request.id)}>Mulai distribusi</PrimaryButton> : null}
        {role === 'Koordinator' && request.status === 'Damal distribusi' ? <PrimaryButton onClick={() => actions.advance(request.id)}>Tandai diterima</PrimaryButton> : null}
      </StickyAction>
    </div>
  );
}

function OfferSheet({ request, remaining, onClose, onSubmit }) {
  const [quantity, setQuantity] = useState('1');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const amount = Number(quantity);

  const submit = () => {
    if (!Number.isFinite(amount) || amount < 1) { setError('Jumlah tawaran minimal 1.'); return; }
    if (amount > remaining) { setError(`Jumlah tawaran melebihi sisa. Sisa ${remaining} ${request.unit}.`); return; }
    onSubmit({ requestId: request.id, quantity: amount, note: note.trim() });
    onClose();
  };

  return (
    <BottomSheet title="Beri Tawaran" onClose={onClose} footer={<PrimaryButton onClick={submit}>Kirim penawaran</PrimaryButton>}>
      <p className="text-sm text-textSecondary">Sisa {remaining} {request.unit}. Penawaran diproses koordinator.</p>
      <label className="mt-3 block" htmlFor="jumlah-tawaran"><span className="mb-1 block text-sm font-bold text-navy">Jumlah</span><input id="jumlah-tawaran" className="input" type="number" min="1" max={remaining} inputMode="numeric" value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
      <label className="mt-3 block" htmlFor="catatan-tawaran"><span className="mb-1 block text-sm font-bold text-navy">Catatan</span><textarea id="catatan-tawaran" className="input min-h-20" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Kondisi barang atau waktu serah." /></label>
      {error ? <p className="mt-2 text-sm font-semibold text-danger">{error}</p> : null}
    </BottomSheet>
  );
}
