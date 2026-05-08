import { getTacticById } from '../data/tactics'
import type { Tactic } from '../data/types'

export function useTactic(id: string | undefined): Tactic | undefined {
  if (!id) return undefined
  return getTacticById(id)
}
