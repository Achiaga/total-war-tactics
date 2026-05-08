export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      padding: '32px 24px',
      marginTop: 'auto',
      background: 'var(--color-surface)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-accent)', marginBottom: 4 }}>Shogun 2 Tactics</div>
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            A tactical reference library for Total War: Shogun 2. Study. Command. Win.
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
          Unofficial fan project. Not affiliated with Creative Assembly or Sega.
        </div>
      </div>
    </footer>
  )
}
