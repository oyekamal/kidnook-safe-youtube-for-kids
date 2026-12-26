import type { ReactNode, SVGProps } from 'react'

/** Small line-icon set drawn for this app (24px grid, 1.75 stroke). */
function Icon({ children, size = 24, ...rest }: SVGProps<SVGSVGElement> & { size?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  )
}
type P = { size?: number }

export const HomeIcon = (p: P) => <Icon {...p}><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" /></Icon>
export const ClipIcon = (p: P) => <Icon {...p}><rect x="7" y="3.5" width="10" height="17" rx="3" /><path d="m10.8 9.4 3.4 2.6-3.4 2.6z" /></Icon>
export const GameIcon = (p: P) => <Icon {...p}><rect x="4" y="4" width="7" height="7" rx="2" /><circle cx="16.5" cy="7.5" r="3.5" /><path d="m7.5 13.5 3.8 6.5H3.7z" /><path d="M16.5 13.5v6.5M13.3 16.8h6.5" /></Icon>
export const LockIcon = (p: P) => <Icon {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></Icon>
export const SearchIcon = (p: P) => <Icon {...p}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></Icon>
export const PlusIcon = (p: P) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>
export const CheckIcon = (p: P) => <Icon {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>
export const TrashIcon = (p: P) => <Icon {...p}><path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7" /></Icon>
export const ChevronLeftIcon = (p: P) => <Icon {...p}><path d="m14.5 6-6 6 6 6" /></Icon>
export const ChevronRightIcon = (p: P) => <Icon {...p}><path d="m9.5 6 6 6-6 6" /></Icon>
export const ChevronUpIcon = (p: P) => <Icon {...p}><path d="m6 14.5 6-6 6 6" /></Icon>
export const ChevronDownIcon = (p: P) => <Icon {...p}><path d="m6 9.5 6 6 6-6" /></Icon>
export const ArrowLeftIcon = (p: P) => <Icon {...p}><path d="M19 12H5.5M11 6.5 5.5 12l5.5 5.5" /></Icon>
export const ReplayIcon = (p: P) => <Icon {...p}><path d="M5 12a7 7 0 1 0 2.3-5.2M5 4.5V8h3.5" /></Icon>
export const PlayIcon = (p: P) => <Icon {...p} fill="currentColor"><path d="M8.5 5.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2a.8.8 0 0 0-1.2.7z" stroke="none" /></Icon>
export const LinkIcon = (p: P) => <Icon {...p}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" /></Icon>
export const FamilyIcon = (p: P) => <Icon {...p}><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M16 6.2a3 3 0 0 1 0 5.6M17.5 14.4a5.5 5.5 0 0 1 3 5.1" /></Icon>
export const ShelfIcon = (p: P) => <Icon {...p}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M4 12h16M9 4v8M15 12v8" /></Icon>
export const GearIcon = (p: P) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" /></Icon>
export const MoonIcon = (p: P) => <Icon {...p}><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" /></Icon>
export const InfoIcon = (p: P) => <Icon {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8v.1" /></Icon>
export const VolumeOffIcon = (p: P) => <Icon {...p}><path d="M5 9.5h3.5L13 5.8v12.4L8.5 14.5H5zM16.5 9.5l4 5M20.5 9.5l-4 5" /></Icon>
export const VolumeOnIcon = (p: P) => <Icon {...p}><path d="M5 9.5h3.5L13 5.8v12.4L8.5 14.5H5zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></Icon>
export const HeartIcon = ({ size = 24, filled = false }: P & { filled?: boolean }) => (
  <Icon size={size} fill={filled ? 'currentColor' : 'none'}><path d="M12 19.5s-7-4.3-7-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z" /></Icon>
)
export const FlagIcon = (p: P) => <Icon {...p}><path d="M6 20.5V4.5M6 5h11l-2 4 2 4H6" /></Icon>
export const UsersIcon = FamilyIcon

const CAT_PATHS: Record<string, string> = {
  all: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  'science-nature': 'M5 19c0-8 5-13 14-14 0 9-5 14-14 14zM5 19l7-7',
  maths: 'M5 8h7M8.5 4.5v7M14 15h5M14 19h5',
  'reading-phonics': 'M4 5.5c3-1 5.5-1 8 .5v13c-2.5-1.5-5-1.5-8-.5zM20 5.5c-3-1-5.5-1-8 .5v13c2.5-1.5 5-1.5 8-.5z',
  'english-language': 'M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  urdu: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  'stories-read-aloud': 'M7 4h10v16l-5-4-5 4z',
  'art-making': 'M12 4a8 8 0 1 0 0 16c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3A8 8 0 0 0 12 4zM8 11h.1M12 8h.1M16 10h.1',
  'music-movement': 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  'history-world': 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0zM4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16',
  'coding-tech': 'm8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12',
  'life-skills-feelings': 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0zM8.5 14a4 4 0 0 0 7 0M9 10h.1M15 10h.1',
  'yoga-calm': 'M12 4v3M5.5 7.5l2 2M18.5 7.5l-2 2M5 17a7 7 0 0 1 14 0z',
}
export const CategoryIcon = ({ id, size = 24 }: { id: string; size?: number }) => <Icon size={size}><path d={CAT_PATHS[id] ?? CAT_PATHS.all} /></Icon>
