import { AVATAR_COLORS, type Animal } from '../lib/types'

const INK = '#1B2233'
const FACE = '#FFFFFF'

/** Simple animal faces, drawn on a 64px grid. Flat shapes, one ink colour, no gradients. */
function Face({ animal }: { animal: Animal }) {
  const eyes = (y = 35, dx = 7) => (
    <>
      <circle cx={32 - dx} cy={y} r="2.6" fill={INK} />
      <circle cx={32 + dx} cy={y} r="2.6" fill={INK} />
    </>
  )
  switch (animal) {
    case 'cat':
      return (
        <>
          <path d="M14 30 17 10l14 9zM50 30 47 10 33 19z" fill={FACE} />
          <ellipse cx="32" cy="37" rx="19" ry="16" fill={FACE} />
          {eyes()}
          <path d="M29.5 40h5l-2.5 3z" fill="#F0709A" />
          <path d="M13 38l8 1.5M13 43l8-1M51 38l-8 1.5M51 43l-8-1" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )
    case 'bear':
      return (
        <>
          <circle cx="17" cy="19" r="7" fill={FACE} />
          <circle cx="47" cy="19" r="7" fill={FACE} />
          <circle cx="32" cy="36" r="19" fill={FACE} />
          {eyes(32, 8)}
          <ellipse cx="32" cy="42" rx="8" ry="6" fill="#E3E8F2" />
          <ellipse cx="32" cy="39.5" rx="3.2" ry="2.2" fill={INK} />
        </>
      )
    case 'fox':
      return (
        <>
          <path d="M10 22 21 8l11 12 11-12 11 14-6 22c-4 7-10 11-16 11s-12-4-16-11z" fill={FACE} />
          <path d="M10 22l6 14 8-5zM54 22l-6 14-8-5z" fill="#F7B8C2" opacity="0" />
          {eyes(34, 8)}
          <circle cx="32" cy="47" r="3" fill={INK} />
        </>
      )
    case 'owl':
      return (
        <>
          <path d="M12 26 15 9l13 9zM52 26 49 9 36 18z" fill={FACE} />
          <ellipse cx="32" cy="37" rx="20" ry="18" fill={FACE} />
          <circle cx="23" cy="33" r="8" fill="#E3E8F2" />
          <circle cx="41" cy="33" r="8" fill="#E3E8F2" />
          <circle cx="23" cy="33" r="3.4" fill={INK} />
          <circle cx="41" cy="33" r="3.4" fill={INK} />
          <path d="M28.5 40h7L32 47z" fill="#F59E0B" />
        </>
      )
    case 'frog':
      return (
        <>
          <ellipse cx="32" cy="40" rx="22" ry="15" fill={FACE} />
          <circle cx="20" cy="26" r="9" fill={FACE} />
          <circle cx="44" cy="26" r="9" fill={FACE} />
          <circle cx="20" cy="26" r="3.4" fill={INK} />
          <circle cx="44" cy="26" r="3.4" fill={INK} />
          <path d="M20 45q12 8 24 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )
    case 'bunny':
      return (
        <>
          <ellipse cx="23" cy="17" rx="5.5" ry="14" fill={FACE} />
          <ellipse cx="41" cy="17" rx="5.5" ry="14" fill={FACE} />
          <circle cx="32" cy="41" r="16" fill={FACE} />
          {eyes(39, 6.5)}
          <ellipse cx="32" cy="44.5" rx="2.6" ry="2" fill="#F0709A" />
          <rect x="29.6" y="47" width="4.8" height="5" rx="1.6" fill="#E3E8F2" />
        </>
      )
  }
}

export function ProfileAvatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  const c = AVATAR_COLORS[color] ?? AVATAR_COLORS.blue
  return (
    <span className="avatar" style={{ width: size, height: size, background: c.bg, color: c.fg }} role="img" aria-label={`${name}, ${c.label}`}>
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
        <Face animal={c.animal} />
      </svg>
    </span>
  )
}

const CHANNEL_HUES = ['#3860C1', '#0F7B3F', '#6B54C4', '#B02A5B', '#2F7D8C', '#475569']

/** Channel avatar: the real picture when the Data API gave one, otherwise the first letter on a steady colour. */
export function ChannelAvatar({ name, url, size = 36 }: { name: string; url?: string; size?: number }) {
  if (url) return <img className="avatar" src={url} width={size} height={size} alt="" loading="lazy" referrerPolicy="no-referrer" />
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return (
    <span className="avatar" style={{ width: size, height: size, background: CHANNEL_HUES[h % CHANNEL_HUES.length], color: '#fff', fontSize: Math.max(12, size * 0.42) }} aria-hidden="true">
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  )
}
