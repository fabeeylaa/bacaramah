import Logo from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { ROLES } from '../data/mockData.js';

export default function Login({ onSelectRole }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-page px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(32px,env(safe-area-inset-top))]">
      <div className="relative mb-6 overflow-hidden rounded-[24px] bg-cream p-5">
        <span className="absolute right-4 top-4 h-16 w-16 rounded-full bg-amber/20" aria-hidden="true" />
        <span className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-navy/10" aria-hidden="true" />
        <Logo size={56} />
        <h1 className="mt-4 text-3xl font-bold text-navy">TuBan</h1>
        <p className="mt-1 text-lg font-semibold text-textPrimary">Terpadu Untuk Bantuan</p>
        <p className="mt-2 max-w-[280px] text-sm text-textSecondary">Bantuan barang tersalur ke kebutuhan terverifikasi.</p>
      </div>
      <h2 className="mb-3 text-lg font-bold text-navy">Masuk sebagai</h2>
      <div className="grid gap-3">
        {ROLES.map((role) => (
          <button
            key={role.id}
            className="flex min-h-16 items-center gap-3 rounded-[24px] border border-navyLine bg-page px-4 py-3 text-left active:scale-[0.99]"
            onClick={() => onSelectRole(role.id)}
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-navyTint text-navy">
              <Icon name={role.icon} size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-navy">{role.name}</span>
              <span className="block text-sm text-textSecondary">{role.desc}</span>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-auto pt-6 text-center text-[12px] text-textSecondary">Simulasi prototype, data contoh tersimpan di state lokal.</p>
    </main>
  );
}
