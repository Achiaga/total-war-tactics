import type { TerrainElement } from '../../data/types'

const TERRAIN_COLOURS: Record<TerrainElement['type'], string> = {
  forest:  '#1a3020',
  river:   '#1a2a3a',
  hill:    '#2a2510',
  road:    '#3a3020',
  wall:    '#3a3028',
  gate:    '#2a2018',
}

const TERRAIN_STROKE: Record<TerrainElement['type'], string> = {
  forest:  '#2d5a3d',
  river:   '#2d4a6a',
  hill:    '#5c5020',
  road:    '#5c4a30',
  wall:    '#5c5040',
  gate:    '#7a6040',
}

interface TerrainLayerProps {
  terrain: TerrainElement[]
}

export default function TerrainLayer({ terrain }: TerrainLayerProps) {
  return (
    <g>
      {terrain.map((t, i) => (
        <g key={i}>
          <rect
            x={t.x}
            y={t.y}
            width={t.width}
            height={t.height}
            fill={TERRAIN_COLOURS[t.type]}
            stroke={TERRAIN_STROKE[t.type]}
            strokeWidth={1}
            rx={t.type === 'forest' ? 4 : 2}
          />
          {t.label && (
            <text
              x={t.x + t.width / 2}
              y={t.y + t.height / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={10}
              fill="#9a9080"
              fontStyle="italic"
              style={{ userSelect: 'none' }}
            >
              {t.label}
            </text>
          )}
        </g>
      ))}
    </g>
  )
}
