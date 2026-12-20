/**
 * Original geometric brand logo for Government Schemes.
 * Uses Saffron (#F28C28), Navy Blue (#12315A), White, and Green (#16845B).
 * Strictly an independent portal mark — does NOT imitate any official government emblem.
 */
export default function BrandLogo({ className = 'h-11 w-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gs-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12315A" />
          <stop offset="100%" stopColor="#091A33" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="16" fill="url(#gs-bg)" />
      {/* Saffron -> White -> Green subtle top accent bar */}
      <rect x="10" y="10" width="14" height="3.5" rx="1.75" fill="#F28C28" />
      <rect x="25" y="10" width="14" height="3.5" rx="1.75" fill="#FFFFFF" />
      <rect x="40" y="10" width="14" height="3.5" rx="1.75" fill="#16845B" />

      {/* Open guide / document icon representing citizen scheme discovery */}
      <path
        d="M15 22.5C15 21.12 16.12 20 17.5 20H27.5C29.99 20 32 22.01 32 24.5V48C30.4 46.7 28.4 46 26.2 46H17.5C16.12 46 15 44.88 15 43.5V22.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M49 22.5C49 21.12 47.88 20 46.5 20H36.5C34.01 20 32 22.01 32 24.5V48C33.6 46.7 35.6 46 37.8 46H46.5C47.88 46 49 44.88 49 43.5V22.5Z"
        fill="#E2E8F0"
      />
      {/* Stylized compass / check spark in center green & saffron */}
      <path
        d="M32 49.5C36.5 49.5 42.5 51 48 53"
        stroke="#34D399"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 49.5C27.5 49.5 21.5 51 16 53"
        stroke="#FDBA74"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Crisp check/guide lines inside book */}
      <path d="M20 27H27.5M20 33H27.5M20 39H25" stroke="#12315A" strokeWidth="2" strokeLinecap="round" />
      <path d="M36.5 27H44M36.5 33H44" stroke="#16845B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40.5" cy="39.5" r="3" fill="#F28C28" />
    </svg>
  );
}
