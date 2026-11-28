import { useMemo, useState } from 'react';
import BottomSheet from '../components/BottomSheet.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import RequestCard from '../components/RequestCard.jsx';
import SkeletonList from '../components/SkeletonList.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Timeline from '../components/Timeline.jsx';
import { CATEGORIES, LOCATIONS } from '../data/mockData.js';
import { canOffer, formatDate } from '../lib/status.js';

export default function DonorScreen({ screen, requests, offers, allocations, loading, onOpen, donorId }) {
  const [category, setCategory] = useState('Semua');
  const [location, setLocation] = useState('Semua lokasi');
  const [filterOpen, setFilterOpen] = useState(false);
  const myOffers = offers.filter((offer) => offer.donorId === donorId);

  const openRequests = useMemo(() => requests.filter((request) => canOffer(request, allocations)), [requests, allocations]);
  const filtered = openRequests.filter((request) => (category === 'Semua' || request.category === category) && (location === 'Semua lokasi' || request.location === location));

  if (loading) return <SkeletonList />;

  if (screen === 'Penawaran Saya') {
    return myOffers.length ? (
      <div className="space-y-3">
        {myOffers.map((offer) => {
          const request = requests.find((item) => item.id === offer.requestId);
          return (
            <article key={offer.id} className="rounded-[24px] border border-navyLine bg-page p-4">
              <div className="flex items-start justify-between gap-2"><h2 className="font-bold text-navy">{request?.category ?? 'Kebutuhan'}</h2><StatusBadge tone={offer.status === 'Menunggu' ? 'medium' : 'done'}>{offer.status}</StatusBadge></div>
              <p className="mt-1 text-sm text-textSecondary">{offer.quantity} {request?.unit ?? 'unit'}</p>
              {offer.note ? <p className="mt-1 text-sm text-textSecondary">{offer.note}</p> : null}
              <p className="mt-1 text-[12px] text-textSecondary">{formatDate(offer.createdAt)}</p>
              {request ? <button className="mt-3 min-h-11 w-full rounded-2xl bg-navyTint font-bold text-navy active:scale-95" onClick={() => onOpen(request.id)}>Lihat request</button> : null}
            </article>
          );
        })}
      </div>
    ) : <EmptyState icon="box" title="Belum ada penawaran" description="Penawaran barang yang dikirim muncul di sini." />;
  }

  if (screen === 'Riwayat') return <DonorHistory requests={requests} myOffers={myOffers} onOpen={onOpen} />;

  if (screen === 'Cari') {
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex min-h-12 flex-1 items-center rounded-2xl border border-navyLine bg-page px-3 text-sm text-textSecondary">{location}</div>
          <button className="grid min-h-12 min-w-12 place-items-center rounded-2xl border border-navyLine bg-page text-navy active:scale-95" onClick={() => setFilterOpen(true)} aria-label="Filter lokasi"><Icon name="filter" size={20} /></button>
        </div>
        <CategoryChips category={category} onSelect={setCategory} />
        {filtered.length ? <div className="space-y-3">{filtered.map((request) => <RequestCard key={request.id} request={request} allocations={allocations} onOpen={onOpen} />)}</div> : <EmptyState icon="filter" title="Tidak ada kebutuhan" description="Ubah kategori atau lokasi." />}
        {filterOpen ? (
          <BottomSheet title="Filter lokasi" onClose={() => setFilterOpen(false)}>
            <div className="space-y-2">{LOCATIONS.map((item) => <button key={item} className={`min-h-12 w-full rounded-2xl px-3 text-left font-semibold active:scale-95 ${location === item ? 'bg-navyTint text-navy' : 'bg-page text-textPrimary'}`} onClick={() => { setLocation(item); setFilterOpen(false); }}>{item}</button>)}</div>
          </BottomSheet>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="relative overflow-hidden rounded-[24px] bg-cream p-4">
        <span className="absolute right-3 top-3 h-20 w-20 rounded-full bg-amber/20" aria-hidden="true" />
        <p className="text-sm font-semibold text-textSecondary">Selamat datang</p>
        <h2 className="mt-1 text-2xl font-bold text-navy">Bantu kebutuhan yang sudah pasti.</h2>
        <p className="mt-2 max-w-[250px] text-sm text-textSecondary">Tawaran barang mengarah ke permintaan terverifikasi.</p>
      </section>
      <CategoryChips category={category} onSelect={setCategory} />
      <section>
        <h2 className="mb-2 text-lg font-bold text-navy">Kebutuhan terbuka</h2>
        {filtered.length ? <div className="space-y-3">{filtered.slice(0, 4).map((request) => <RequestCard key={request.id} request={request} allocations={allocations} onOpen={onOpen} />)}</div> : <EmptyState icon="box" title="Belum ada kebutuhan" description="Kebutuhan terverifikasi muncul di sini." />}
      </section>
    </div>
  );
}

function CategoryChips({ category, onSelect }) {
  const chips = ['Semua', ...CATEGORIES];
  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {chips.map((item) => <button key={item} className={`min-h-10 shrink-0 rounded-full px-3 text-sm font-semibold active:scale-95 ${category === item ? 'bg-navy text-page' : 'bg-navyTint text-navy'}`} onClick={() => onSelect(item)}>{item}</button>)}
    </div>
  );
}

function DonorHistory({ requests, myOffers, onOpen }) {
  const ids = [...new Set(myOffers.map((offer) => offer.requestId))];
  const items = ids.map((id) => requests.find((request) => request.id === id)).filter(Boolean);
  if (!items.length) return <EmptyState icon="clock" title="Belum ada riwayat" description="Riwayat per request muncul setelah penawaran." />;
  return (
    <div className="space-y-4">
      {items.map((request) => (
        <section key={request.id} className="rounded-[24px] border border-navyLine bg-page p-4">
          <div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-bold text-navy">{request.category}</h2><button className="min-h-11 rounded-2xl bg-navyTint px-3 text-sm font-bold text-navy active:scale-95" onClick={() => onOpen(request.id)}>Detail</button></div>
          <Timeline items={request.history} />
        </section>
      ))}
    </div>
  );
}
