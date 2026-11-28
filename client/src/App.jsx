import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import BottomTabs from './components/BottomTabs.jsx';
import RoleSwitchSheet from './components/RoleSwitchSheet.jsx';
import Toast from './components/Toast.jsx';
import Login from './screens/Login.jsx';
import CommunityScreen from './screens/CommunityScreen.jsx';
import CoordinatorScreen from './screens/CoordinatorScreen.jsx';
import DonorScreen from './screens/DonorScreen.jsx';
import VolunteerScreen from './screens/VolunteerScreen.jsx';
import RequestDetail from './screens/RequestDetail.jsx';
import { initialAllocations, initialOffers, initialRequests } from './data/mockData.js';
import { canOffer, nextVolunteerStage, recomputeRequest, remainingFor } from './lib/status.js';
import { DEFAULT_SCREEN, TABS } from './lib/navigation.js';

const now = () => new Date().toISOString();
const event = (id, actor, name, detail = '') => ({ id, at: now(), actor, event: name, detail });

function addHistory(request, actor, name, detail = '') {
  return { ...request, updatedAt: now(), history: [...request.history, event(`h-${Date.now()}-${Math.random().toString(16).slice(2)}`, actor, name, detail)] };
}

function recomputeAll(requests, allocations) {
  return requests.map((request) => recomputeRequest(request, allocations));
}

export default function App() {
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState('Beranda');
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const [requests, setRequests] = useState(() => recomputeAll(initialRequests, initialAllocations));
  const [offers, setOffers] = useState(initialOffers);
  const [allocations, setAllocations] = useState(initialAllocations);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const notify = (message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const selectRole = (nextRole) => {
    setRole(nextRole);
    setScreen(DEFAULT_SCREEN[nextRole]);
    setSelectedRequestId(null);
    setShowRoleSwitch(false);
    notify(`Masuk sebagai ${nextRole}.`);
  };

  const goTo = (nextScreen) => { setScreen(nextScreen); setSelectedRequestId(null); };
  const openRequest = (id) => setSelectedRequestId(id);

  const addRequest = (data) => {
    const id = `req-${Date.now()}`;
    const created = {
      id, ...data, status: 'Diajukan', urgency: 'Medium', createdAt: now(), updatedAt: now(), history: [event(`h-${Date.now()}`, data.community, 'Diajukan', 'Request dibuat')],
    };
    setRequests((current) => [created, ...current]);
    notify('Request dikirim untuk verifikasi.');
    goTo(role === 'Komunitas' ? 'Request Saya' : screen);
  };

  const approveRequest = (id) => {
    setRequests((current) => current.map((request) => request.id === id ? { ...addHistory(request, 'Koordinator', 'Terverifikasi', 'Request disetujui'), status: 'Terverifikasi' } : request));
    notify('Request terverifikasi.');
  };

  const rejectRequest = (id, reason) => {
    setRequests((current) => current.map((request) => request.id === id ? { ...addHistory(request, 'Koordinator', 'Ditolak', reason), status: 'Ditolak' } : request));
    notify('Request ditolak.');
  };

  const submitOffer = ({ requestId, quantity, note }) => {
    const request = requests.find((item) => item.id === requestId);
    if (!request || !canOffer(request, allocations)) { notify('Request tidak menerima penawaran baru.', 'error'); return; }
    if (quantity > remainingFor(request, allocations)) { notify(`Jumlah melebihi sisa. Sisa ${remainingFor(request, allocations)} ${request.unit}.`, 'error'); return; }
    const offer = { id: `offer-${Date.now()}`, requestId, donorId: 'd1', donorName: 'Andi Wijaya', quantity, note, status: 'Menunggu', createdAt: now() };
    setOffers((current) => [offer, ...current]);
    setRequests((current) => current.map((item) => item.id === requestId ? addHistory(item, 'Andi Wijaya', 'Penawaran', `${quantity} ${request.unit}`) : item));
    notify('Penawaran dikirim ke koordinator.');
  };

  const allocateOffer = (offerId, quantity, volunteerId) => {
    const offer = offers.find((item) => item.id === offerId);
    const request = requests.find((item) => item.id === offer?.requestId);
    if (!offer || !request) return;
    const remaining = remainingFor(request, allocations);
    const offerRemaining = Math.max(offer.quantity - allocations.filter((item) => item.offerId === offerId).reduce((sum, item) => sum + item.quantity, 0), 0);
    if (quantity < 1) { notify('Jumlah alokasi minimal 1.', 'error'); return; }
    if (quantity > remaining) { notify(`Alokasi melebihi sisa. Sisa ${remaining} ${request.unit}.`, 'error'); return; }
    if (quantity > offerRemaining) { notify(`Alokasi melebihi penawaran. Tersedia ${offerRemaining}.`, 'error'); return; }

    const volunteerName = { v1: 'Rizky Maulana', v2: 'Dewi Anggraini', v3: 'Fajar Nugroho' }[volunteerId] ?? 'Relawan';
    const allocation = { id: `alloc-${Date.now()}`, requestId: request.id, offerId, quantity, volunteerId, volunteerName, status: 'Dialokasikan', createdAt: now(), updatedAt: now() };
    const nextAllocations = [...allocations, allocation];
    setAllocations(nextAllocations);
    setOffers((current) => current.map((item) => item.id === offerId ? { ...item, status: allocations.filter((entry) => entry.offerId === offerId).reduce((sum, entry) => sum + entry.quantity, 0) + quantity >= item.quantity ? 'Dialokasikan' : 'Sebagian' } : item));
    setRequests((current) => current.map((item) => item.id === request.id ? recomputeRequest(addHistory(item, 'Koordinator', 'Alokasi', `${quantity} ${request.unit} untuk ${volunteerName}`), nextAllocations) : item));
    notify('Alokasi disimpan. Sisa diperbarui.');
  };

  const advanceRequest = (id) => {
    const request = requests.find((item) => item.id === id);
    if (!request) return;
    let nextStatus = null;
    if (request.status === 'Terverifikasi') nextStatus = 'Terbuka';
    if (request.status === 'Teralokasi penuh') nextStatus = 'Damal distribusi';
    if (request.status === 'Damal distribusi') nextStatus = 'Diterima';
    if (!nextStatus) { notify('Tahap tidak boleh dilewati.', 'error'); return; }
    setRequests((current) => current.map((item) => item.id === id ? { ...addHistory(item, 'Koordinator', nextStatus, 'Status diperbarui'), status: nextStatus } : item));
    notify(`Status menjadi ${nextStatus}.`);
  };

  const updateAllocation = (id) => {
    const allocation = allocations.find((item) => item.id === id);
    if (!allocation) return;
    const nextStatus = nextVolunteerStage(allocation.status);
    if (!nextStatus) return;
    const request = requests.find((item) => item.id === allocation.requestId);
    setAllocations((current) => current.map((item) => item.id === id ? { ...item, status: nextStatus, updatedAt: now() } : item));
    setRequests((current) => current.map((item) => item.id === allocation.requestId ? addHistory(item, allocation.volunteerName, 'Distribusi', `${nextStatus}`) : item));
    notify(`Progres menjadi ${nextStatus}.${request ? ` ${request.category}` : ''}`);
  };

  const actions = { approve: approveRequest, reject: rejectRequest, submitOffer, allocate: allocateOffer, advance: advanceRequest, updateAllocation };

  if (!role) {
    return <div className="min-h-dvh overflow-x-hidden bg-lavender"><Login onSelectRole={selectRole} /></div>;
  }

  const tabs = TABS[role];
  const selectedRequest = requests.find((request) => request.id === selectedRequestId);
  const title = selectedRequest ? 'Detail Kebutuhan' : screen;

  return (
    <div className="mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-x-hidden bg-page shadow-xl">
      <Header title={title} showBack={Boolean(selectedRequest)} onBack={() => setSelectedRequestId(null)} onSwitchRole={() => setShowRoleSwitch(true)} onBell={() => notify('Tidak ada notifikasi baru.')} />
      <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 pb-4">
        <div key={`${role}-${screen}-${selectedRequestId ?? 'list'}`} className="animate-fade-in">
          {selectedRequest ? (
            <RequestDetail request={selectedRequest} offers={offers} allocations={allocations} role={role} actions={actions} />
          ) : role === 'Komunitas' ? (
            <CommunityScreen screen={screen} requests={requests} allocations={allocations} loading={loading} onOpen={openRequest} onAddRequest={addRequest} communityId="c1" />
          ) : role === 'Koordinator' ? (
            <CoordinatorScreen screen={screen} requests={requests} offers={offers} allocations={allocations} loading={loading} onOpen={openRequest} approve={approveRequest} reject={rejectRequest} allocate={allocateOffer} advance={advanceRequest} />
          ) : role === 'Donatur' ? (
            <DonorScreen screen={screen} requests={requests} offers={offers} allocations={allocations} loading={loading} onOpen={openRequest} donorId="d1" />
          ) : (
            <VolunteerScreen screen={screen} requests={requests} allocations={allocations} loading={loading} volunteerId="v1" onUpdateAllocation={updateAllocation} onOpen={openRequest} />
          )}
        </div>
      </main>
      <BottomTabs tabs={tabs} active={screen} onSelect={goTo} />
      <Toast toast={toast} />
      {showRoleSwitch ? <RoleSwitchSheet role={role} onSelect={selectRole} onClose={() => setShowRoleSwitch(false)} /> : null}
    </div>
  );
}
