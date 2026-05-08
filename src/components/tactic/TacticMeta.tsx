import type { Tactic } from '../../data/types'
import ConditionBadge from './ConditionBadge'

interface TacticMetaProps {
  tactic: Tactic
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 10 }}>
    {children}
  </h3>
)

export default function TacticMeta({ tactic }: TacticMetaProps) {
  return (
    <div style={{ display: 'grid', gap: 28 }}>

      {/* Conditions */}
      <div>
        <SectionTitle>Conditions</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontSize: 12, color: '#e07070', marginBottom: 6, fontWeight: 500 }}>Requires</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {tactic.conditions.requires.map((r) => <ConditionBadge key={r} label={r} type="requires" />)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#c4943a', marginBottom: 6, fontWeight: 500 }}>Ideal when</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {tactic.conditions.ideal.map((r) => <ConditionBadge key={r} label={r} type="ideal" />)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 6, fontWeight: 500 }}>Avoid when</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {tactic.conditions.avoid.map((r) => <ConditionBadge key={r} label={r} type="avoid" />)}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths / Weaknesses */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          <SectionTitle>Strengths</SectionTitle>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {tactic.strengths.map((s) => (
              <li key={s} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--color-text-primary)', alignItems: 'flex-start' }}>
                <span style={{ color: '#70c090', flexShrink: 0, marginTop: 2 }}>✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionTitle>Weaknesses</SectionTitle>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {tactic.weaknesses.map((w) => (
              <li key={w} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--color-text-primary)', alignItems: 'flex-start' }}>
                <span style={{ color: '#e07070', flexShrink: 0, marginTop: 2 }}>✗</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Good against / Counters */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          <SectionTitle>Good against</SectionTitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tactic.goodAgainst.map((g) => (
              <span key={g} style={{ background: '#162a1e', color: '#70c090', padding: '3px 10px', borderRadius: 4, fontSize: 12, fontWeight: 500 }}>{g}</span>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle>Countered by</SectionTitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tactic.counters.map((c) => (
              <span key={c} style={{ background: '#3d1515', color: '#e07070', padding: '3px 10px', borderRadius: 4, fontSize: 12, fontWeight: 500 }}>{c}</span>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
