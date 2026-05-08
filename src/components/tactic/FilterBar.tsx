import type { FilterOption } from '../../data/types'

interface FilterBarProps {
  filters: FilterOption[]
  active: string[]
  onChange: (active: string[]) => void
}

export default function FilterBar({ filters, active, onChange }: FilterBarProps) {
  const toggle = (value: string) => {
    if (active.includes(value)) {
      onChange(active.filter((v) => v !== value))
    } else {
      onChange([...active, value])
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginRight: 4 }}>Filter</span>
      {filters.map((f) => {
        const isActive = active.includes(f.value)
        return (
          <button
            key={f.id}
            onClick={() => toggle(f.value)}
            style={{
              padding: '5px 12px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              border: '1px solid ' + (isActive ? 'var(--color-accent)' : 'var(--color-border)'),
              background: isActive ? 'var(--color-accent-muted)' : 'var(--color-surface)',
              color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              transition: 'all 150ms ease-out',
            }}
          >
            {f.label}
          </button>
        )
      })}
      {active.length > 0 && (
        <button
          onClick={() => onChange([])}
          style={{ padding: '5px 12px', borderRadius: 20, fontSize: 13, cursor: 'pointer', border: '1px solid var(--color-border)', background: 'transparent', color: 'var(--color-text-tertiary)' }}
        >
          Clear
        </button>
      )}
    </div>
  )
}
