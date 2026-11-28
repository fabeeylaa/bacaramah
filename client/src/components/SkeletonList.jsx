export default function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Memuat data">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-[24px] border border-navyLine bg-page p-4">
          <div className="h-4 w-1/3 rounded-full bg-navyTint animate-pulse-soft" />
          <div className="mt-3 h-5 w-3/4 rounded-full bg-navyTint animate-pulse-soft" />
          <div className="mt-3 h-3 w-full rounded-full bg-navyTint animate-pulse-soft" />
          <div className="mt-2 h-3 w-2/3 rounded-full bg-navyTint animate-pulse-soft" />
          <div className="mt-4 h-2 w-full rounded-full bg-navyTint animate-pulse-soft" />
        </div>
      ))}
    </div>
  );
}
