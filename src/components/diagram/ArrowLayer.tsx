import type { ArrowConfig } from '../../data/types'

const ARROW_COLOURS: Record<ArrowConfig['type'], string> = {
  move:      '#c4943a',
  attack:    '#cc4444',
  sweep:     '#6b4ea0',
  retreat:   '#9a9080',
  encircle:  '#6b4ea0',
}

const ARROW_DASHARRAY: Partial<Record<ArrowConfig['type'], string>> = {
  sweep:    '8 4',
  encircle: '4 4',
  retreat:  '6 3',
}

interface ArrowLayerProps {
  arrows: ArrowConfig[]
}

export default function ArrowLayer({ arrows }: ArrowLayerProps) {
  return (
    <g>
      <defs>
        <marker id="arrow-gold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#c4943a" />
        </marker>
        <marker id="arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#cc4444" />
        </marker>
        <marker id="arrow-purple" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#6b4ea0" />
        </marker>
        <marker id="arrow-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#9a9080" />
        </marker>
      </defs>
      {arrows.map((arrow) => {
        const color = arrow.color ?? ARROW_COLOURS[arrow.type]
        const dasharray = arrow.dashed ? (ARROW_DASHARRAY[arrow.type] ?? '6 3') : undefined

        let markerId = 'arrow-gold'
        if (arrow.type === 'attack') markerId = 'arrow-red'
        else if (arrow.type === 'sweep' || arrow.type === 'encircle') markerId = 'arrow-purple'
        else if (arrow.type === 'retreat') markerId = 'arrow-grey'

        return (
          <g key={arrow.id}>
            <path
              d={arrow.path}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeDasharray={dasharray}
              strokeLinecap="round"
              markerEnd={`url(#${markerId})`}
            />
          </g>
        )
      })}
    </g>
  )
}
