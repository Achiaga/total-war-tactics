import type { TacticCategory } from '../../data/types'

const CATEGORY_COLOURS: Record<TacticCategory, { bg: string; text: string }> = {
  'attack':       { bg: 'var(--color-attack-muted)',   text: '#e07070' },
  'tricky-attack':{ bg: 'var(--color-attack-muted)',   text: '#e07070' },
  'defence':      { bg: 'var(--color-defence-muted)',  text: '#70c090' },
  'ambush':       { bg: 'var(--color-ambush-muted)',   text: '#c0a840' },
  'elite-combo':  { bg: 'var(--color-elite-muted)',    text: '#a080e0' },
  'pivot':        { bg: 'var(--color-surface-raised)', text: 'var(--color-text-secondary)' },
  'protect':      { bg: 'var(--color-defence-muted)',  text: '#70c090' },
  'gap-opening':  { bg: 'var(--color-attack-muted)',   text: '#e07070' },
}

const CATEGORY_LABELS: Record<TacticCategory, string> = {
  'attack':       'Attack',
  'tricky-attack':'Tricky Attack',
  'defence':      'Defence',
  'ambush':       'Ambush',
  'elite-combo':  'Elite Combo',
  'pivot':        'Pivot',
  'protect':      'Protect',
  'gap-opening':  'Gap Opening',
}

interface BadgeProps {
  category: TacticCategory
}

export default function Badge({ category }: BadgeProps) {
  const { bg, text } = CATEGORY_COLOURS[category]
  return (
    <span
      style={{
        background: bg,
        color: text,
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
      }}
    >
      {CATEGORY_LABELS[category]}
    </span>
  )
}
