export default function UnitMatchupPage() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 12 }}>
        Unit Matchups
      </h1>
      <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.7, maxWidth: 600, marginBottom: 40 }}>
        The rock-paper-scissors of Shogun 2. Know which units win against which before you deploy.
      </p>
      <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--color-text-tertiary)', border: '1px dashed var(--color-border)', borderRadius: 8 }}>
        Unit matchup matrix coming in Phase 2.
      </div>
    </div>
  )
}
