const tones = {
  navy: 'bg-navyTint text-navy',
  navyTint: 'bg-navyTint text-navy',
  medium: 'bg-mediumBg text-medium',
  high: 'bg-highBg text-high',
  low: 'bg-lowBg text-low',
  danger: 'bg-dangerBg text-danger',
  done: 'bg-doneBg text-done',
};

export default function StatusBadge({ children, tone = 'navy' }) {
  return <span className={`inline-flex min-h-7 items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[tone] ?? tones.navy}`}>{children}</span>;
}
