export type TacticCategory =
  | 'attack'
  | 'tricky-attack'
  | 'defence'
  | 'ambush'
  | 'elite-combo'
  | 'pivot'
  | 'protect'
  | 'gap-opening'

export type UnitType =
  | 'yari-ashigaru'
  | 'yari-samurai'
  | 'bow-ashigaru'
  | 'bow-samurai'
  | 'katana-samurai'
  | 'cavalry'
  | 'general'
  | 'fire-cavalry'
  | 'fire-bomb-thrower'
  | 'matchlock-ashigaru'
  | 'matchlock-samurai'
  | 'naginata-samurai'
  | 'enemy-generic'

export interface UnitConfig {
  id: string
  x: number
  y: number
  width: number
  height: number
  type: UnitType
  faction: 'ally' | 'enemy'
  label: string
  role?: string
  angle?: number
  onClick?: string
}

export interface ArrowConfig {
  id: string
  type: 'move' | 'attack' | 'sweep' | 'retreat' | 'encircle'
  path: string
  color?: string
  dashed?: boolean
  label?: string
}

export interface TerrainElement {
  type: 'forest' | 'river' | 'hill' | 'road' | 'wall' | 'gate'
  x: number
  y: number
  width: number
  height: number
  label?: string
}

export interface ZoneConfig {
  id: string
  type: 'danger' | 'encirclement' | 'safe' | 'kill-zone'
  shape: 'ellipse' | 'rect' | 'polygon'
  props: Record<string, number>
  label?: string
  opacity?: number
}

export interface LabelConfig {
  id: string
  x: number
  y: number
  text: string
  fontSize?: number
}

export interface DiagramConfig {
  width: number
  height: number
  terrain?: TerrainElement[]
  units: UnitConfig[]
  arrows: ArrowConfig[]
  labels?: LabelConfig[]
  zones?: ZoneConfig[]
}

export interface TacticStep {
  number: number
  title: string
  description: string
  warning?: string
  tip?: string
  diagramHighlight?: string[]
}

export interface Tactic {
  id: string
  title: string
  subtitle: string
  category: TacticCategory
  difficulty: 1 | 2 | 3
  whenToUse: string[]
  conditions: {
    requires: string[]
    ideal: string[]
    avoid: string[]
  }
  strengths: string[]
  weaknesses: string[]
  counters: string[]
  goodAgainst: string[]
  diagram: DiagramConfig
  steps: TacticStep[]
  tags: string[]
  relatedTactics: string[]
  author: 'built-in' | string
  createdAt: string
  rating?: number
  ratingCount?: number
}

export interface Commander {
  name: string
  clan: string
  forces: string
}

export interface BattlePhase {
  number: number
  title: string
  description: string
  diagramHighlights?: string[]
}

export interface HistoricalBattle {
  id: string
  title: string
  year: number
  location: string
  commanders: {
    victor: Commander
    defeated: Commander
  }
  context: string
  odds: {
    victorForce: string
    defeatedForce: string
    notation: string
  }
  tacticsUsed: string[]
  phases: BattlePhase[]
  outcome: string
  whyItWorked: string
  diagram: DiagramConfig
  historicalAccuracy: 'verified' | 'reconstructed' | 'speculative'
  sources?: string[]
}

export interface FilterOption {
  id: string
  label: string
  value: string
}
