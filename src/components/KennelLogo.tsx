interface KennelLogoProps {
  className?: string;
}

export function KennelLogo({ className = 'h-9 w-auto' }: KennelLogoProps) {
  return (
    <svg
      viewBox="0 0 268 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Continuous setter head, sweeping back, and tail */}
      <path
        d="M 48 104
           L 51 96
           L 43 93
           L 50 86
           L 41 83
           L 49 76
           C 49 65, 45 52, 39 46
           C 34 42, 27 49, 19 48
           C 11 47, 8 38, 10 31
           C 12 26, 20 26, 26 22
           C 31 18, 35 12, 45 12
           C 56 12, 64 25, 75 40
           C 90 59, 120 66, 168 65
           C 194 64, 224 55, 256 43
           L 243 56
           L 251 59
           L 236 66
           L 241 72
           L 226 74
           L 228 82
           L 215 79
           L 215 88
           L 204 82
           L 202 92
           L 188 80"
        stroke="#C8431B"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
