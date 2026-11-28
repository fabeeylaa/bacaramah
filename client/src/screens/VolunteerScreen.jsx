import EmptyState from '../components/EmptyState.jsx';
import SkeletonList from '../components/SkeletonList.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Timeline from '../components/Timeline.jsx';
import { VOLUNTEERS } from '../data/mockData.js';
import { formatDate, nextVolunteerStage } from '../lib/status.js';

export default function VolunteerScreen({ screen, requests, allocations, loading, volunteerId, onUpdateAllocation, onOpen }) {
  const volunteer = VOLUNTEERS.find((item) => item.id === volunteerId) ?? VOLUNTEERS[0];
  const tasks = allocations.filter((allocation) => allocation.volunteerId === volunteer.id);

  if (loading) return <SkeletonList />;

  if (screen === 'Riwayat') {
    const ids = [...new Set(tasks.map((task) => task.requestId))];
    const items = ids.map((id) => requests.find((request) => request.id === id)).filter(Boolean);
    return items.length ? (
      <div className="space-y-4">
        {items.map((request) => (
          <section key={request.id} className="rounded-[24px] border border-navyLine bg-page p-4">
            <div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-bold text-navy">{request.category}</h2><button className="min-h-11 rounded-2xl bg-navyTint px-3 text-sm font-bold text-navy active:scale-95" onClick={() => onOpen(request.id)}>Detail</button></div>
            <Timeline items={request.history} />
          </section>
        ))}
      </div>
    ) : <EmptyState icon="clock" title="Belum ada riwayat" description="Riwayat tugas muncul setelah penugasan." />;
  }

  if (screen === 'Profil') {
    return (
      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h2 className="text-lg font-bold text-navy">{volunteer.name}</h2>
        <p className="mt-1 text-sm text-textSecondary">Relawan distribusi barang</p>
        <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-lavender p-3"><p className="text-2xl font-bold text-navy">{tasks.length}</p><p className="text-sm text-textSecondary">Tugas</p></div><div className="rounded-2xl bg-lavender p-3"><p className="text-2xl font-bold text-navy">{tasks.filter((task) => task.status === 'Diserahkan').length}</p><p className="text-sm text-textSecondary">Diserahkan</p></div></div>
      </section>
    );
  }

  if (screen === 'Panduan') {
    return (
      <section className="rounded-[24px] border border-navyLine bg-page p-4">
        <h2 className="text-lg font-bold text-navy">Panduan relawan</h2>
        <p className="mt-2 text-sm text-textSecondary">Ambil tugas, pergi ke lokasi komunitas, serahkan barang sesuai alokasi.</p>
        <p className="mt-2 text-sm text-textSecondary">Perbarui progres secara berurutan. Waktu tercatat otomatis.</p>
      </section>
    );
  }

  return tasks.length ? (
    <div className="space-y-3">
      {tasks.map((task) => {
        const request = requests.find((item) => item.id === task.requestId);
        const next = nextVolunteerStage(task.status);
        return (
          <article key={task.id} className="rounded-[24px] border border-navyLine bg-page p-4">
            <div className="flex items-start justify-between gap-2"><h2 className="font-bold text-navy">{request?.category ?? 'Tugas'}</h2><StatusBadge tone={task.status === 'Diserahkan' ? 'done' : 'navyTint'}>{task.status}</StatusBadge></div>
            <p className="mt-1 text-sm text-textSecondary">{request?.community ?? ''}</p>
            <p className="mt-1 text-sm text-textSecondary">{request?.location ?? ''}</p>
            <p className="mt-2 text-sm font-semibold text-navy">{task.quantity} {request?.unit ?? 'unit'}</p>
            <p className="mt-1 text-[12px] text-textSecondary">{formatDate(task.updatedAt)}</p>
            {next ? <button className="mt-3 min-h-12 w-full rounded-2xl bg-navy font-bold text-page active:scale-95" onClick={() => onUpdateAllocation(task.id)}>{next}</button> : null}
            <button className="mt-2 min-h-11 w-full rounded-2xl bg-navyTint font-bold text-navy active:scale-95" onClick={() => onOpen(task.requestId)}>Lihat request</button>
          </article>
        );
      })}
    </div>
  ) : <EmptyState icon="truck" title="Belum ada tugas" description="Tugas yang ditugaskan kepada Anda muncul di sini." />;
}
