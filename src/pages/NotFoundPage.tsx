import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ maxWidth: 600, margin: '120px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 64, fontWeight: 700, color: 'var(--color-text-tertiary)', marginBottom: 16 }}>404</div>
      <h1 style={{ fontSize: 24, color: 'var(--color-text-primary)', marginBottom: 12 }}>Page not found</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 28 }}>This page doesn't exist. Perhaps the army routed.</p>
      <Link to="/" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>← Back to home</Link>
    </div>
  )
}
