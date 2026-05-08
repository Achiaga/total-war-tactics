import type { TacticCategory } from '../data/types'

export const CATEGORY_ICONS: Partial<Record<TacticCategory | 'historical', string>> = {
  'attack':        '/icons/05_crossed_swords.png',
  'tricky-attack': '/icons/04_flower_mon.png',
  'defence':       '/icons/06_shield.png',
  'protect':       '/icons/06_shield.png',
  'ambush':        '/icons/07_crossbow.png',
  'elite-combo':   '/icons/09_three_soldiers.png',
  'pivot':         '/icons/03_clover_mon.png',
  'gap-opening':   '/icons/05_crossed_swords.png',
  'historical':    '/icons/08_military_scroll.png',
}
