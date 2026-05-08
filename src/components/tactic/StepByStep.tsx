import { useState } from 'react'
import type { TacticStep, DiagramConfig } from '../../data/types'
import DiagramRenderer from '../diagram/DiagramRenderer'

interface StepByStepProps {
  steps: TacticStep[]
  diagramConfig: DiagramConfig
}

export default function StepByStep({ steps, diagramConfig }: StepByStepProps) {
  const [current, setCurrent] = useState(0)
  const step = steps[current]

  return (
    <div style={{ display: 'grid', gap: 24 }}>

      {/* Diagram with step highlights */}
      <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
        <DiagramRenderer
          config={diagramConfig}
          highlightUnits={step.diagramHighlight}
          title={`Step ${step.number}: ${step.title}`}
        />
      </div>

      {/* Step content */}
      <div style={{ background: 'var(--color-surface)', borderRadius: 8, padding: 24, border: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>
            Step {step.number} of {steps.length}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              disabled={current === 0}
              style={btnStyle(current === 0)}
            >
              ← Previous
            </button>
            <button
              onClick={() => setCurrent((c) => Math.min(steps.length - 1, c + 1))}
              disabled={current === steps.length - 1}
              style={btnStyle(current === steps.length - 1)}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Step progress bar */}
        <div style={{ height: 2, background: 'var(--color-border)', borderRadius: 1, marginBottom: 20 }}>
          <div style={{ height: '100%', background: 'var(--color-accent)', borderRadius: 1, width: `${((current + 1) / steps.length) * 100}%`, transition: 'width 200ms ease' }} />
        </div>

        <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10, color: 'var(--color-text-primary)' }}>{step.title}</h3>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-primary)', marginBottom: 16 }}>{step.description}</p>

        {step.warning && (
          <div style={{ background: '#3d1515', border: '1px solid #8b3030', borderRadius: 6, padding: '12px 16px', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#e07070' }}>Warning — </span>
            <span style={{ fontSize: 14, color: '#e07070' }}>{step.warning}</span>
          </div>
        )}

        {step.tip && (
          <div style={{ background: '#3d3010', border: '1px solid #6b5020', borderRadius: 6, padding: '12px 16px' }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#c4943a' }}>Tip — </span>
            <span style={{ fontSize: 14, color: '#c4943a' }}>{step.tip}</span>
          </div>
        )}
      </div>

    </div>
  )
}

function btnStyle(disabled: boolean): React.CSSProperties {
  return {
    padding: '6px 14px',
    borderRadius: 4,
    fontSize: 13,
    fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? 'var(--color-surface-raised)' : 'var(--color-accent-muted)',
    color: disabled ? 'var(--color-text-tertiary)' : 'var(--color-accent)',
    border: '1px solid ' + (disabled ? 'var(--color-border)' : 'var(--color-accent-muted)'),
    transition: 'all 150ms ease-out',
  }
}
