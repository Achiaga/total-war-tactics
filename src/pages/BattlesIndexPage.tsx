import { Link } from 'react-router-dom'
import { allBattles } from '../data/battles'
import { CATEGORY_ICONS } from '../lib/categoryIcons'

const ACCURACY_LABEL: Record<string, string> = {
  verified: 'Historically verified',
  reconstructed: 'Reconstructed',
  speculative: 'Speculative',
}

const ACCURACY_COLOR: Record<string, string> = {
  verified: '#2d5a3d',
  reconstructed: '#4a4020',
  speculative: '#3d3830',
}

export default function BattlesIndexPage() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
          <img
            src={CATEGORY_ICONS['historical']}
            alt=""
            aria-hidden="true"
            style={{ width: 44, height: 44, objectFit: 'contain', opacity: 0.85 }}
          />
          <h1
            style={{
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}
          >
            Historical Battles
          </h1>
        </div>
        <p
          style={{
            fontSize: 15,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            maxWidth: 600,
          }}
        >
          Study how outnumbered commanders achieved the impossible through superior tactics,
          terrain mastery, and psychological warfare. Each battle is a masterclass in a specific
          strategic principle.
        </p>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {allBattles.map((battle) => (
          <Link
            key={battle.id}
            to={`/battle/${battle.id}`}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 24,
              alignItems: 'start',
              padding: '24px 28px',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderLeft: '4px solid var(--color-accent-muted)',
              textDecoration: 'none',
              transition: 'border-color 150ms ease-out',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-tertiary)',
                  }}
                >
                  {battle.year}
                </span>
                <span style={{ color: 'var(--color-border-strong)', fontSize: 12 }}>·</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#e0c070',
                    background: ACCURACY_COLOR[battle.historicalAccuracy],
                    padding: '2px 8px',
                  }}
                >
                  {ACCURACY_LABEL[battle.historicalAccuracy]}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  marginBottom: 4,
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {battle.title}
              </h2>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-secondary)',
                  marginBottom: 14,
                }}
              >
                {battle.location}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 16,
                  maxWidth: 520,
                }}
              >
                <div
                  style={{
                    background: 'var(--color-surface-raised)',
                    padding: '10px 14px',
                    borderLeft: '3px solid #2d5a3d',
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#4a9a6a',
                      marginBottom: 4,
                    }}
                  >
                    Victor
                  </div>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}
                  >
                    {battle.commanders.victor.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                    {battle.commanders.victor.clan}
                  </div>
                </div>
                <div
                  style={{
                    background: 'var(--color-surface-raised)',
                    padding: '10px 14px',
                    borderLeft: '3px solid #8b3030',
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#c06060',
                      marginBottom: 4,
                    }}
                  >
                    Defeated
                  </div>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}
                  >
                    {battle.commanders.defeated.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                    {battle.commanders.defeated.clan}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {battle.tacticsUsed.map((tid) => (
                  <span
                    key={tid}
                    style={{
                      fontSize: 11,
                      color: 'var(--color-text-tertiary)',
                      background: 'var(--color-surface-raised)',
                      padding: '2px 8px',
                    }}
                  >
                    {tid.replace(/-/g, ' ')}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                fontSize: 13,
                color: 'var(--color-accent)',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                paddingTop: 4,
              }}
            >
              Study battle →
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
