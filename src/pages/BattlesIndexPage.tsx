export default function BattlesIndexPage() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 12 }}>
        Famous Battles of the Sengoku Period
      </h1>
      <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.7, maxWidth: 600, marginBottom: 40 }}>
        Study how outnumbered commanders achieved the impossible through superior tactics, terrain mastery, and psychological warfare.
      </p>
      <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--color-text-tertiary)', border: '1px dashed var(--color-border)', borderRadius: 8 }}>
        Historical battles coming soon. Check back after Phase 1 content is complete.
      </div>
    </div>
  )
}
