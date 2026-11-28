import { useMemo, useState } from 'react';
import RequestCard from '../components/RequestCard.jsx';
import Timeline from '../components/Timeline.jsx';
import EmptyState from '../components/EmptyState.jsx';
import SkeletonList from '../components/SkeletonList.jsx';
import { PrimaryButton } from '../components/StickyAction.jsx';
import { CATEGORIES, COMMUNITIES, UNITS } from '../data/mockData.js';

const initialForm = {
  communityId: COMMUNITIES[0].id,
  category: CATEGORIES[0],
  need: '',
  unit: UNITS[0],
  location: COMMUNITIES[0].location,
  note: '',
};

export default function CommunityScreen({ screen, requests, allocations, loading, onOpen, onAddRequest, communityId = COMMUNITIES[0].id }) {
  const community = COMMUNITIES.find((item) => item.id === communityId) ?? COMMUNITIES[0];
  const own = useMemo(() => requests.filter((request) => request.communityId === community.id), [requests, community.id]);

  if (screen === 'Buat Request') {
    return <CreateRequest community={community} onAddRequest={onAddRequest} />;
  }

  if (loading) return <SkeletonList />;

  if (screen === 'Riwayat') {
    return own.length ? (
      <div className="space-y-4">
        {own.map((request) => (
          <section key={request.id} className="rounded-[24px] border border-navyLine bg-page p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-navy">{request.category}</h2>
              <button className="min-h-11 rounded-2xl bg-navyTint px-3 text-sm font-bold text-navy active:scale-95" onClick={() => onOpen(request.id)}>Lihat detail</button>
            </div>
            <Timeline items={request.history} />
          </section>
        ))}
      </div>
    ) : <EmptyState icon="clock" title="Belum ada riwayat" description="Riwayat akan muncul setelah request diajukan." />;
  }

  if (screen === 'Request Saya') {
    return own.length ? <div className="space-y-3">{own.map((request) => <RequestCard key={request.id} request={request} allocations={allocations} onOpen={onOpen} showContact />)}</div> : <EmptyState icon="list" title="Belum ada request" description="Buat request untuk komunitas Anda." />;
  }

  const openCount = own.filter((request) => request.status !== 'Diajukan').length;
  return (
    <div className="space-y-4">
      <section className="rounded-[24px] bg-cream p-4">
        <p className="text-sm font-semibold text-textSecondary">Komunitas</p>
        <h2 className="mt-1 text-2xl font-bold text-navy">{community.name}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-page p-3"><p className="text-2xl font-bold text-navy">{own.length}</p><p className="text-sm text-textSecondary">Request</p></div>
          <div className="rounded-2xl bg-page p-3"><p className="text-2xl font-bold text-navy">{openCount}</p><p className="text-sm text-textSecondary">Aktif</p></div>
        </div>
      </section>
      <section>
        <h2 className="mb-2 text-lg font-bold text-navy">Request terbaru</h2>
        {own.length ? <div className="space-y-3">{own.slice(0, 3).map((request) => <RequestCard key={request.id} request={request} allocations={allocations} onOpen={onOpen} />)}</div> : <EmptyState icon="box" title="Belum ada request" description="Buat request pertama untuk komunitas." />}
      </section>
    </div>
  );
}

function CreateRequest({ community, onAddRequest }) {
  const [form, setForm] = useState({ ...initialForm, communityId: community.id, location: community.location });
  const [errors, setErrors] = useState({});

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.communityId) nextErrors.communityId = 'Komunitas asal wajib dipilih.';
    if (!form.category) nextErrors.category = 'Jenis bantuan wajib dipilih.';
    if (!Number(form.need) || Number(form.need) < 1) nextErrors.need = 'Jumlah dibutuhkan minimal 1.';
    if (!form.unit) nextErrors.unit = 'Satuan wajib dipilih.';
    if (!form.location.trim()) nextErrors.location = 'Lokasi wajib diisi.';
    if (!form.note.trim()) nextErrors.note = 'Keterangan wajib diisi.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const selectedCommunity = COMMUNITIES.find((item) => item.id === form.communityId) ?? community;
    onAddRequest({
      communityId: selectedCommunity.id,
      community: selectedCommunity.name,
      contact: selectedCommunity.contact,
      category: form.category,
      need: Number(form.need),
      unit: form.unit,
      location: form.location.trim(),
      note: form.note.trim(),
    });
    setForm({ ...initialForm, communityId: selectedCommunity.id, location: selectedCommunity.location });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <div className="rounded-[24px] bg-cream p-4">
        <h2 className="text-lg font-bold text-navy">Buat request</h2>
        <p className="mt-1 text-sm text-textSecondary">Isi kebutuhan yang akan diverifikasi koordinator.</p>
      </div>
      <Field label="Komunitas asal" error={errors.communityId}>
        <select id="komunitas" value={form.communityId} onChange={(event) => update('communityId', event.target.value)} className="input">
          {COMMUNITIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </Field>
      <Field label="Jenis bantuan" error={errors.category}>
        <select id="jenis" value={form.category} onChange={(event) => update('category', event.target.value)} className="input">
          {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </Field>
      <div className="grid grid-cols-[1fr_120px] gap-3">
        <Field label="Jumlah dibutuhkan" error={errors.need}>
          <input id="jumlah" className="input" type="number" min="1" inputMode="numeric" value={form.need} onChange={(event) => update('need', event.target.value)} placeholder="40" />
        </Field>
        <Field label="Satuan" error={errors.unit}>
          <select id="satuan" value={form.unit} onChange={(event) => update('unit', event.target.value)} className="input">
            {UNITS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Lokasi" error={errors.location}>
        <input id="lokasi" className="input" value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="Bandung" />
      </Field>
      <Field label="Keterangan" error={errors.note}>
        <textarea id="keterangan" className="input min-h-24" value={form.note} onChange={(event) => update('note', event.target.value)} placeholder="Jelaskan kebutuhan singkat." />
      </Field>
      <PrimaryButton type="submit">Kirim request</PrimaryButton>
    </form>
  );
}

function Field({ label, error, children }) {
  const id = children.props.id;
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-1 block text-sm font-bold text-navy">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-sm font-semibold text-danger">{error}</span> : null}
    </label>
  );
}
