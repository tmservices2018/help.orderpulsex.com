export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" aria-hidden="true" className="logo-mark">
      <rect width="256" height="256" rx="60" fill="#0f2236" />
      <path
        d="M34 140 H86 L104 92 L128 186 L150 112 L162 140 H222"
        fill="none"
        stroke="#2BD4B4"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
