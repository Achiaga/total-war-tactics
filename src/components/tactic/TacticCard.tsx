import { Link } from 'react-router-dom'
import type { Tactic } from '../../data/types'
import DifficultyDots from '../ui/DifficultyDots'
import Badge from '../ui/Badge'
import DiagramRenderer from '../diagram/DiagramRenderer'
import { CATEGORY_ICONS } from '../../lib/categoryIcons'

const CATEGORY_LEFT_BORDER: Record<string, string> = {
  'attack':        '#8b3030',
  'tricky-attack': '#8b3030',
  'defence':       '#2d5a3d',
  'ambush':        '#4a4020',
  'elite-combo':   '#3a2d5a',
  'pivot':         '#3d3830',
  'protect':       '#2d5a3d',
  'gap-opening':   '#8b3030',
}

interface TacticCardProps {
  tactic: Tactic
  variant?: 'grid' | 'featured' | 'compact'
}

export default function TacticCard({ tactic, variant = 'grid' }: TacticCardProps) {
  const borderColor = CATEGORY_LEFT_BORDER[tactic.category] ?? '#3d3830'
  const icon = CATEGORY_ICONS[tactic.category]

  if (variant === 'compact') {
    return (
      <Link
        to={`/tactic/${tactic.id}`}
        style={{
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          padding: '10px 14px',
          background: 'var(--color-surface)',
          borderRadius: 6,
          border: '1px solid var(--color-border)',
          textDecoration: 'none',
          transition: 'border-color 150ms ease-out',
          borderLeft: `3px solid ${borderColor}`,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {tactic.title}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {tactic.subtitle}
          </div>
        </div>
        <DifficultyDots level={tactic.difficulty} />
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link
        to={`/tactic/${tactic.id}`}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: 0,
          background: 'var(--color-surface)',
          borderRadius: 8,
          border: '1px solid var(--color-border)',
          textDecoration: 'none',
          overflow: 'hidden',
          transition: 'border-color 150ms ease-out',
        }}
      >
        <div style={{ padding: 28, borderLeft: `4px solid ${borderColor}` }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            {icon && <img src={icon} alt="" aria-hidden="true" style={{ width: 26, height: 26, objectFit: 'contain', opacity: 0.85 }} />}
            <Badge category={tactic.category} />
            <DifficultyDots level={tactic.difficulty} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6, color: 'var(--color-text-primary)' }}>{tactic.title}</h2>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>{tactic.subtitle}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tactic.whenToUse.slice(0, 3).map((tag) => (
              <span key={tag} style={{ background: 'var(--color-surface-raised)', color: 'var(--color-text-secondary)', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>
                {tag}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 20, fontSize: 13, color: 'var(--color-accent)', fontWeight: 500 }}>
            View tactic →
          </div>
        </div>
        <div style={{ background: '#1a1610', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
          <DiagramRenderer config={tactic.diagram} title={tactic.title} />
        </div>
      </Link>
    )
  }

  // grid (default)
  return (
    <Link
      to={`/tactic/${tactic.id}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-surface)',
        borderRadius: 8,
        border: '1px solid var(--color-border)',
        textDecoration: 'none',
        overflow: 'hidden',
        transition: 'border-color 150ms ease-out',
        borderLeft: `4px solid ${borderColor}`,
      }}
    >
      <div style={{ padding: 18, flex: 1 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
          {icon && <img src={icon} alt="" aria-hidden="true" style={{ width: 22, height: 22, objectFit: 'contain', opacity: 0.85 }} />}
          <Badge category={tactic.category} />
          <DifficultyDots level={tactic.difficulty} />
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: 'var(--color-text-primary)' }}>{tactic.title}</h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12, lineHeight: 1.5 }}>{tactic.subtitle}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {tactic.whenToUse.slice(0, 3).map((tag) => (
            <span key={tag} style={{ background: 'var(--color-surface-raised)', color: 'var(--color-text-secondary)', padding: '2px 7px', borderRadius: 3, fontSize: 11 }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div style={{ padding: '10px 18px', borderTop: '1px solid var(--color-border)', fontSize: 13, color: 'var(--color-accent)', fontWeight: 500 }}>
        View tactic →
      </div>
    </Link>
  )
}
