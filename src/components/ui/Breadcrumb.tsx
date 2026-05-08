import { Link } from 'react-router-dom'

interface Crumb {
  label: string
  to?: string
}

interface BreadcrumbProps {
  crumbs: Crumb[]
}

export default function Breadcrumb({ crumbs }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--color-text-secondary)' }}>
      {crumbs.map((crumb, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {i > 0 && <span style={{ color: 'var(--color-text-tertiary)' }}>›</span>}
          {crumb.to ? (
            <Link to={crumb.to} style={{ color: 'var(--color-text-secondary)' }}>{crumb.label}</Link>
          ) : (
            <span style={{ color: 'var(--color-text-primary)' }}>{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
