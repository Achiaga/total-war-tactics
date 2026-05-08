import { Link, useParams } from 'react-router-dom'
import { getBattleById } from '../data/battles'
import { getTacticById } from '../data/tactics'
import DiagramRenderer from '../components/diagram/DiagramRenderer'
import Breadcrumb from '../components/ui/Breadcrumb'

const W: React.CSSProperties = {
  maxWidth: 820,
  margin: '0 auto',
  padding: '0 24px',
}

const ACCURACY_CONFIG = {
  verified: { label: 'Historically Verified', color: '#4a9a6a', bg: '#1a3a28' },
  reconstructed: { label: 'Reconstructed', color: '#c4943a', bg: '#3d3010' },
  speculative: { label: 'Speculative', color: '#888', bg: '#282420' },
}

export default function BattlePage() {
  const { id } = useParams<{ id: string }>()
  const battle = getBattleById(id ?? '')

  if (!battle) {
    return (
      <div style={{ ...W, padding: '80px 24px', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--color-text-primary)', marginBottom: 12 }}>Battle not found</h1>
        <Link to="/battles" style={{ color: 'var(--color-accent)' }}>
          ← All battles
        </Link>
      </div>
    )
  }

  const accuracy = ACCURACY_CONFIG[battle.historicalAccuracy]
  const relatedTactics = battle.tacticsUsed
    .map((tid) => getTacticById(tid))
    .filter(Boolean) as NonNullable<ReturnType<typeof getTacticById>>[]

  return (
    <div style={{ padding: '32px 0 80px' }}>
      <div style={{ ...W }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: 24 }}>
          <Breadcrumb
            crumbs={[
              { label: 'Home', to: '/' },
              { label: 'Historical Battles', to: '/battles' },
              { label: battle.title },
            ]}
          />
        </div>

        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: accuracy.color,
                background: accuracy.bg,
                padding: '3px 10px',
              }}
            >
              {accuracy.label}
            </span>
            <span style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
              {battle.year}
            </span>
          </div>
          <h1
            style={{
              fontSize: 'clamp(26px, 4vw, 42px)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginBottom: 6,
            }}
          >
            {battle.title}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>{battle.location}</p>
        </div>

        {/* Commanders + Odds */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 0,
            marginBottom: 40,
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '20px 24px',
              background: 'var(--color-surface)',
              borderRight: '1px solid var(--color-border)',
              borderLeft: '4px solid #2d5a3d',
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4a9a6a',
                marginBottom: 10,
              }}
            >
              Victor
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: 2,
                fontFamily: 'var(--font-heading)',
              }}
            >
              {battle.commanders.victor.name}
            </div>
            <div
              style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 8 }}
            >
              {battle.commanders.victor.clan}
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
              {battle.commanders.victor.forces}
            </div>
          </div>

          <div
            style={{
              padding: '20px 24px',
              background: 'var(--color-surface)',
              borderLeft: '4px solid #8b3030',
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#c06060',
                marginBottom: 10,
              }}
            >
              Defeated
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: 2,
                fontFamily: 'var(--font-heading)',
              }}
            >
              {battle.commanders.defeated.name}
            </div>
            <div
              style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 8 }}
            >
              {battle.commanders.defeated.clan}
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
              {battle.commanders.defeated.forces}
            </div>
          </div>
        </div>

        {/* Odds */}
        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            padding: '16px 24px',
            marginBottom: 48,
            display: 'flex',
            gap: 24,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
                marginBottom: 4,
              }}
            >
              Forces
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>
              {battle.odds.victorForce}
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
              vs {battle.odds.defeatedForce}
            </div>
          </div>
          <div
            style={{
              width: 1,
              alignSelf: 'stretch',
              background: 'var(--color-border)',
              flexShrink: 0,
            }}
          />
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', flex: 1 }}>
            {battle.odds.notation}
          </div>
        </div>

        {/* Context */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>Context</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {battle.context.split('\n\n').map((para, i) => (
              <p
                key={i}
                style={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: 'var(--color-text-primary)',
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Diagram */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>Battle Diagram</SectionHeading>
          <div
            className="tactic-diagram"
            style={{
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              background: 'white',
            }}
          >
            <DiagramRenderer
              config={battle.diagram}
              interactive
              title={battle.title}
              description={`${battle.year} · ${battle.location}`}
            />
          </div>
        </section>

        {/* Phases */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>How it unfolded</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {battle.phases.map((phase, i) => (
              <div
                key={phase.number}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '48px 1fr',
                  gap: 20,
                  paddingBottom: 28,
                  position: 'relative',
                }}
              >
                {/* Timeline line */}
                {i < battle.phases.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 23,
                      top: 48,
                      bottom: 0,
                      width: 2,
                      background: 'var(--color-border)',
                    }}
                  />
                )}
                {/* Phase number */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--color-surface-raised)',
                    border: '2px solid var(--color-border-strong)',
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                    fontFamily: 'var(--font-heading)',
                    flexShrink: 0,
                    zIndex: 1,
                  }}
                >
                  {phase.number}
                </div>
                <div style={{ paddingTop: 10 }}>
                  <h3
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      marginBottom: 8,
                    }}
                  >
                    {phase.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      lineHeight: 1.75,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Outcome */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>Outcome</SectionHeading>
          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderLeft: '4px solid #2d5a3d',
              padding: '16px 20px',
            }}
          >
            <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--color-text-primary)' }}>
              {battle.outcome}
            </p>
          </div>
        </section>

        {/* Why it worked */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>Why it worked</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {battle.whyItWorked.split('\n\n').map((para, i) => (
              <p
                key={i}
                style={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: 'var(--color-text-primary)',
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Tactics used */}
        {relatedTactics.length > 0 && (
          <section>
            <SectionHeading>Tactics used in this battle</SectionHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {relatedTactics.map((t) => (
                <Link
                  key={t.id}
                  to={`/tactics/${t.category}/${t.id}`}
                  style={{
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                    padding: '12px 16px',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    textDecoration: 'none',
                    transition: 'border-color 150ms ease-out',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                        marginBottom: 2,
                      }}
                    >
                      {t.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      {t.subtitle}
                    </div>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 500 }}>
                    View tactic →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Sources */}
        {battle.sources && battle.sources.length > 0 && (
          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--color-border)' }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
                marginBottom: 8,
              }}
            >
              Sources
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {battle.sources.map((s) => (
                <li key={s} style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--color-text-secondary)',
        marginBottom: 20,
        paddingBottom: 10,
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {children}
    </h2>
  )
}
