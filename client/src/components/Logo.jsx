export default function Logo({ size = 36, className = '' }) {
  return (
    <svg aria-label="Baca Ramah" className={className} width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="31" cy="9" r="5" fill="#E8981D" />
      <path
        d="M12 39V16c0-2.8 2.2-5 5-5h8c8 0 13 4.4 13 11.4S33 34 25 34H18"
        stroke="#14284B"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 34v5" stroke="#14284B" strokeWidth="5" strokeLinecap="round" />
      <path d="M27 34v5" stroke="#14284B" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
