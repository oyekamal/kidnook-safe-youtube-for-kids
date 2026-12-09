/** Kidnook mark: an indigo rounded square, a white play glyph and an amber dot. Own drawing, not a YouTube mark. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="var(--blue)" />
      <path d="M12 9.8v12.4a1 1 0 0 0 1.5.86l10.2-6.2a1 1 0 0 0 0-1.72L13.5 8.94a1 1 0 0 0-1.5.86z" fill="#fff" />
      <circle cx="25" cy="7" r="3.2" fill="var(--amber)" />
    </svg>
  )
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">Kidnook</span>
    </span>
  )
}
