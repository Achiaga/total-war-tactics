type ConditionType = 'requires' | 'ideal' | 'avoid'

const STYLES: Record<ConditionType, { bg: string; text: string }> = {
  requires: { bg: '#3d1515', text: '#e07070' },
  ideal:    { bg: '#3d3010', text: '#c4943a' },
  avoid:    { bg: 'var(--color-surface-raised)', text: 'var(--color-text-secondary)' },
}

interface ConditionBadgeProps {
  label: string
  type: ConditionType
}

export default function ConditionBadge({ label, type }: ConditionBadgeProps) {
  const { bg, text } = STYLES[type]
  return (
    <span
      style={{
        background: bg,
        color: text,
        padding: '3px 10px',
        borderRadius: 4,
        fontSize: 12,
        fontWeight: 500,
        display: 'inline-block',
      }}
    >
      {label}
    </span>
  )
}
