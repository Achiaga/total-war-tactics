import type { UnitType } from '../../data/types'

interface UnitIconProps {
  type: UnitType
  size?: number
}

export default function UnitIcon({ type, size = 20 }: UnitIconProps) {
  const s = size
  switch (type) {
    case 'yari-ashigaru':
    case 'yari-samurai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="2" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <polygon points="12,2 8,10 16,10" fill="white" />
        </svg>
      )
    case 'bow-ashigaru':
    case 'bow-samurai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M5 4 Q14 12 5 20" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
          <line x1="5" y1="4" x2="5" y2="20" stroke="white" strokeWidth="1.5" />
          <line x1="5" y1="12" x2="19" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="19,12 15,10 15,14" fill="white" />
        </svg>
      )
    case 'katana-samurai':
    case 'naginata-samurai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <line x1="5" y1="5" x2="19" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="19" y1="5" x2="5" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'cavalry':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="13" rx="7" ry="4" stroke="white" strokeWidth="1.5" />
          <circle cx="12" cy="8" r="3" stroke="white" strokeWidth="1.5" />
          <line x1="9" y1="17" x2="7" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="17" x2="17" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'general':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 14.5,9 22,9 16,14 18.5,21 12,17 5.5,21 8,14 2,9 9.5,9" fill="white" />
        </svg>
      )
    case 'fire-cavalry':
    case 'fire-bomb-thrower':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 2 C8 8 14 10 10 16 C12 14 16 14 14 20 C18 16 18 10 14 8 C16 12 12 12 12 2Z" fill="white" />
        </svg>
      )
    case 'matchlock-ashigaru':
    case 'matchlock-samurai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="10" width="16" height="4" rx="1" fill="white" />
          <line x1="19" y1="12" x2="23" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <rect x="5" y="14" width="6" height="5" rx="1" fill="white" />
        </svg>
      )
    case 'enemy-generic':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <line x1="5" y1="5" x2="19" y2="19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="19" y1="5" x2="5" y2="19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}
