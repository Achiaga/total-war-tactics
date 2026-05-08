import { useState, useMemo } from 'react'
import type { Tactic } from '../data/types'

export function useFilter(tactics: Tactic[]) {
  const [activeDifficulties, setActiveDifficulties] = useState<string[]>([])
  const [activeTags, setActiveTags] = useState<string[]>([])

  const filtered = useMemo(() => {
    return tactics.filter((t) => {
      if (activeDifficulties.length > 0 && !activeDifficulties.includes(String(t.difficulty))) return false
      if (activeTags.length > 0 && !activeTags.some((tag) => t.tags.includes(tag) || t.whenToUse.includes(tag))) return false
      return true
    })
  }, [tactics, activeDifficulties, activeTags])

  return { filtered, activeDifficulties, setActiveDifficulties, activeTags, setActiveTags }
}
