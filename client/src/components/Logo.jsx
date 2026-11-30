export default function Logo({ size = 36, className = '' }) {
  return (
    <svg aria-label="Baca Ramah" className={className} width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#14284B" />
      <rect x="9" y="12" width="13" height="24" rx="2" fill="white" />
      <rect x="26" y="12" width="13" height="24" rx="2" fill="#E8981D" />
      <path d="M24 12H26V25L25 24L24 25V12Z" fill="#14284B" />
      <path d="M25 23L26 22L27 23V25L26 24L25 25V23Z" fill="#14284B" />
    </svg>
  );
}
