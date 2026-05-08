import hammerAndAnvil from './hammer-and-anvil'
import frontalFireCharge from './frontal-fire-charge'
import cavalryBlitz from './cavalry-blitz'
import focusFireRout from './focus-fire-rout'
import crescentCollapse from './crescent-collapse'
import feignedRetreat from './feigned-retreat'
import doubleEnvelopment from './double-envelopment'
import refusedFlank from './refused-flank'
import hillHold from './hill-hold'
import chokepoint from './chokepoint-defence'
import forestConcealment from './forest-concealment'
import roadAmbush from './road-ambush'
import fireThenEnvelop from './fire-then-envelop'
import generalKillStrike from './general-kill-strike'
import emergencyRefusedCentre from './emergency-refused-centre'
import fightingRetreat from './fighting-retreat'
import protectingYourArchers from './protecting-your-archers'
import cavalryWedge from './cavalry-wedge'
import type { Tactic } from '../types'

export const allTactics: Tactic[] = [
  hammerAndAnvil,
  frontalFireCharge,
  cavalryBlitz,
  focusFireRout,
  crescentCollapse,
  feignedRetreat,
  doubleEnvelopment,
  refusedFlank,
  hillHold,
  chokepoint,
  forestConcealment,
  roadAmbush,
  fireThenEnvelop,
  generalKillStrike,
  emergencyRefusedCentre,
  fightingRetreat,
  protectingYourArchers,
  cavalryWedge,
]

export function getTacticById(id: string): Tactic | undefined {
  return allTactics.find((t) => t.id === id)
}

export function getTacticsByCategory(category: string): Tactic[] {
  return allTactics.filter((t) => t.category === category)
}
