import { Link } from 'react-router-dom'
import { allTactics } from '../data/tactics'
import type { TacticCategory } from '../data/types'
import TacticCard from '../components/tactic/TacticCard'
import { CATEGORY_ICONS } from '../lib/categoryIcons'

const CATEGORIES: { id: TacticCategory; title: string; description: string }[] = [
  {
    id: 'attack',
    title: 'Attack',
    description: 'Aggressive formations designed to break the enemy line and destroy morale.',
  },
  {
    id: 'tricky-attack',
    title: 'Tricky Attacks',
    description: 'Feints, false retreats, and psychological stratagems that exploit enemy reactions.',
  },
  {
    id: 'defence',
    title: 'Defence',
    description: 'Formations that use terrain and patience to absorb attacks and counterattack from strength.',
  },
  {
    id: 'ambush',
    title: 'Ambush',
    description: 'Strike from concealment. Requires setup and timing — delivers crushing blows.',
  },
  {
    id: 'elite-combo',
    title: 'Elite Combos',
    description: 'Advanced combinations for experienced commanders with elite units.',
  },
  {
    id: 'pivot',
    title: 'Pivot',
    description: 'When the plan falls apart, these tactics help you adapt and find a path to victory.',
  },
  {
    id: 'protect',
    title: 'Protect',
    description: 'Keep your vulnerable units — archers, artillery, general — alive and effective.',
  },
  {
    id: 'gap-opening',
    title: 'Gap Opening',
    description: 'Punch a hole in the enemy line for your strike units to exploit.',
  },
]

export default function AllTacticsPage() {
  const tacticsByCategory = Object.fromEntries(
    CATEGORIES.map((cat) => [
      cat.id,
      allTactics.filter((t) => t.category === cat.id),
    ])
  ) as Record<TacticCategory, typeof allTactics>

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1
          style={{
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: 10,
          }}
        >
          All Tactics
        </h1>
        <p
          style={{
            fontSize: 15,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            maxWidth: 580,
          }}
        >
          {allTactics.length} tactics across {CATEGORIES.length} categories. Study the principles,
          then apply them to your battles.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 60 }}>
        {CATEGORIES.map((cat) => {
          const tactics = tacticsByCategory[cat.id]
          if (!tactics || tactics.length === 0) return null
          const icon = CATEGORY_ICONS[cat.id]

          return (
            <section key={cat.id}>
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 6,
                  }}
                >
                  {icon && (
                    <img
                      src={icon}
                      alt=""
                      aria-hidden="true"
                      style={{ width: 32, height: 32, objectFit: 'contain', opacity: 0.85 }}
                    />
                  )}
                  <Link
                    to={`/tactics/${cat.id}`}
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: 'var(--color-text-primary)',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-heading)',
                      letterSpacing: '0.03em',
                    }}
                  >
                    {cat.title}
                  </Link>
                  <span
                    style={{
                      fontSize: 12,
                      color: 'var(--color-text-tertiary)',
                      background: 'var(--color-surface-raised)',
                      padding: '2px 8px',
                      marginLeft: 4,
                    }}
                  >
                    {tactics.length}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', maxWidth: 500 }}>
                  {cat.description}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 12,
                }}
              >
                {tactics.map((t) => (
                  <TacticCard key={t.id} tactic={t} variant="grid" />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
