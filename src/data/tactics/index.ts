import hammerAndAnvil from './hammer-and-anvil'
import type { Tactic } from '../types'

export const allTactics: Tactic[] = [
  hammerAndAnvil,
]

export function getTacticById(id: string): Tactic | undefined {
  return allTactics.find((t) => t.id === id)
}

export function getTacticsByCategory(category: string): Tactic[] {
  return allTactics.filter((t) => t.category === category)
}
