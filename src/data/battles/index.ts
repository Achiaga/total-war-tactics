import type { HistoricalBattle } from '../types'

export const allBattles: HistoricalBattle[] = []

export function getBattleById(id: string): HistoricalBattle | undefined {
  return allBattles.find((b) => b.id === id)
}
