import { useParams, Link } from 'react-router-dom'
import { getBattleById } from '../data/battles'

export default function BattlePage() {
  const { id } = useParams<{ id: string }>()
  const battle = getBattleById(id ?? '')

  if (!battle) {
    return (
      <div style={{ maxWidth: 780, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--color-text-primary)', marginBottom: 12 }}>Battle not found</h1>
        <Link to="/battles" style={{ color: 'var(--color-accent)' }}>← All battles</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 780, margin: '0 auto', padding: '40px 24px 80px' }}>
      <h1 style={{ color: 'var(--color-text-primary)', marginBottom: 8 }}>{battle.title}</h1>
      <p style={{ color: 'var(--color-text-secondary)' }}>{battle.year} · {battle.location}</p>
    </div>
  )
}
