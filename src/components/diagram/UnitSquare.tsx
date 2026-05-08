import type { UnitConfig, UnitType } from '../../data/types'
import UnitIcon from './UnitIcon'

const UNIT_COLOURS: Record<UnitType, string> = {
  'yari-ashigaru':      '#4a90d9',
  'yari-samurai':       '#2d6aaa',
  'bow-ashigaru':       '#c4943a',
  'bow-samurai':        '#a67820',
  'katana-samurai':     '#8b3030',
  'cavalry':            '#6b4ea0',
  'general':            '#c4943a',
  'fire-cavalry':       '#d45a20',
  'fire-bomb-thrower':  '#d45a20',
  'matchlock-ashigaru': '#808080',
  'matchlock-samurai':  '#606060',
  'naginata-samurai':   '#7a4040',
  'enemy-generic':      '#cc4444',
}

interface UnitSquareProps {
  unit: UnitConfig
  highlighted?: boolean
  dimmed?: boolean
  interactive?: boolean
  onClick?: () => void
}

export default function UnitSquare({ unit, highlighted, dimmed, interactive, onClick }: UnitSquareProps) {
  const baseColor = unit.faction === 'enemy' ? '#cc4444' : UNIT_COLOURS[unit.type] ?? '#888'
  const opacity = dimmed ? 0.35 : 1
  const cx = unit.x + unit.width / 2
  const cy = unit.y + unit.height / 2

  const transform = unit.angle
    ? `rotate(${unit.angle} ${cx} ${cy})`
    : undefined

  return (
    <g
      transform={transform}
      opacity={opacity}
      onClick={interactive && onClick ? onClick : undefined}
      style={interactive ? { cursor: 'pointer' } : undefined}
    >
      {/* Background rect */}
      <rect
        x={unit.x}
        y={unit.y}
        width={unit.width}
        height={unit.height}
        rx={3}
        fill={baseColor}
        fillOpacity={0.85}
      />

      {/* Highlight border */}
      {highlighted && (
        <rect
          x={unit.x - 2}
          y={unit.y - 2}
          width={unit.width + 4}
          height={unit.height + 4}
          rx={5}
          fill="none"
          stroke="#c4943a"
          strokeWidth={2.5}
        />
      )}

      {/* Icon — upper portion */}
      <foreignObject x={unit.x} y={unit.y} width={unit.width} height={unit.height - 14}>
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <UnitIcon type={unit.type} size={16} />
        </div>
      </foreignObject>

      {/* Label */}
      <text
        x={cx}
        y={unit.y + unit.height - 5}
        textAnchor="middle"
        dominantBaseline="auto"
        fontSize={9}
        fill="white"
        fontWeight="600"
        letterSpacing="0.04em"
        style={{ fontFamily: 'system-ui, sans-serif', userSelect: 'none' }}
      >
        {unit.label.length > 14 ? unit.label.slice(0, 13) + '…' : unit.label}
      </text>
    </g>
  )
}
