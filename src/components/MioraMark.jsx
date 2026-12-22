// Subtle circular brand mark inspired by the double-loop "M" monogram visible on MIORA CAFE's signage & brick column.
export default function MioraMark({ className = 'h-7 w-7', strokeColor = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" stroke={strokeColor} strokeWidth="1.2" opacity="0.65" />
      <path
        d="M12.5 27C11 22 12 13 15.5 13C18.5 13 18.8 22 20 22C21.2 22 21.5 13 24.5 13C28 13 29 22 27.5 27"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="10.8" r="1" fill={strokeColor} />
      <circle cx="22.5" cy="10.8" r="1" fill={strokeColor} />
    </svg>
  );
}
