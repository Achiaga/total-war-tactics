import nagashino from './nagashino'
import okehazama from './okehazama'
import sekigahara from './sekigahara'
import type { HistoricalBattle } from '../types'

export const allBattles: HistoricalBattle[] = [
  nagashino,
  okehazama,
  sekigahara,
]

export function getBattleById(id: string): HistoricalBattle | undefined {
  return allBattles.find((b) => b.id === id)
}
