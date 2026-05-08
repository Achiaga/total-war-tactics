import type { ZoneConfig } from '../../data/types'

const ZONE_COLOURS: Record<ZoneConfig['type'], string> = {
  danger:         '#8b3030',
  encirclement:   '#6b4ea0',
  safe:           '#2d5a3d',
  'kill-zone':    '#8b3030',
}

interface ZoneLayerProps {
  zones: ZoneConfig[]
}

export default function ZoneLayer({ zones }: ZoneLayerProps) {
  return (
    <g>
      {zones.map((zone) => {
        const color = ZONE_COLOURS[zone.type]
        const opacity = zone.opacity ?? 0.15
        const strokeOpacity = opacity * 3

        if (zone.shape === 'ellipse') {
          const { cx, cy, rx, ry } = zone.props
          return (
            <g key={zone.id}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} fillOpacity={opacity} stroke={color} strokeOpacity={strokeOpacity} strokeWidth={1.5} strokeDasharray="6 3" />
              {zone.label && (
                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize={10} fill={color} fillOpacity={0.8} style={{ userSelect: 'none' }}>
                  {zone.label}
                </text>
              )}
            </g>
          )
        }

        if (zone.shape === 'rect') {
          const { x, y, w, h } = zone.props
          return (
            <g key={zone.id}>
              <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity={opacity} stroke={color} strokeOpacity={strokeOpacity} strokeWidth={1.5} strokeDasharray="6 3" rx={3} />
              {zone.label && (
                <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central" fontSize={10} fill={color} fillOpacity={0.8} style={{ userSelect: 'none' }}>
                  {zone.label}
                </text>
              )}
            </g>
          )
        }

        return null
      })}
    </g>
  )
}
