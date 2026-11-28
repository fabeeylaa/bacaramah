import ProfileContent from './ProfileContent.jsx';

export default function WidgetColumn() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto rounded-3xl bg-white p-5 shadow-[0_2px_20px_rgba(31,42,40,0.06)]">
      <h2 className="mb-4 font-bold text-sm text-neutral-900">Kustomisasi Tampilan</h2>
      <ProfileContent />
    </div>
  );
}
