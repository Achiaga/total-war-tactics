import type { Tactic } from '../types'

const feignedRetreat: Tactic = {
  id: 'feigned-retreat',
  title: 'Feigned Retreat',
  subtitle: 'Lure one unit out of formation, then destroy it in isolation',
  category: 'tricky-attack',
  difficulty: 2,
  whenToUse: [
    'enemy is aggressive and likely to pursue',
    'you have units ready to flank the pursuer',
    'enemy formation has gaps that open when one unit advances',
    'you need to break up a solid defensive line',
  ],
  conditions: {
    requires: [
      'A fast unit capable of retreating without routing',
      'Flanking units ready to close once the enemy pursues',
      'Enemy aggressive enough to take the bait',
    ],
    ideal: [
      'Enemy cavalry or katana samurai — they are the most likely to pursue impulsively',
      'The retreating unit has high morale — it must not actually rout',
      'Your flanking infantry or cavalry can react within seconds',
    ],
    avoid: [
      'Enemy is passive and refuses to advance',
      'Your retreat unit has low morale — it may rout for real',
      'Tight terrain where flanking is impossible',
    ],
  },
  strengths: [
    'Destroys one unit in complete isolation with overwhelming force',
    'Creates a gap in the enemy line for exploitation',
    'Forces the enemy to react to your movement, not the other way',
    'Psychologically disruptive — the enemy loses a unit they thought was winning',
  ],
  weaknesses: [
    'High risk if the retreating unit actually routes instead of retreating',
    'Requires precise timing — flanking units must be pre-positioned',
    'Experienced players recognise the feint and hold their line',
  ],
  counters: [
    'Enemy refusing to pursue — the bait goes nowhere',
    'Enemy general holds his pursuing unit back with a rally order',
    'Your flanking units are too far away to close the trap in time',
  ],
  goodAgainst: [
    'Aggressive enemies who charge at any opportunity',
    'Enemy cavalry sitting idle near your lines',
    'Solid defensive lines that need to be broken apart before you can attack',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy main line
      { id: 'enemy-1', x: 175, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // The pursuer — lured out
      { id: 'enemy-pursuer', x: 295, y: 180, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Pursuer' },
      // Ally bait unit — retreating
      { id: 'ally-bait', x: 295, y: 290, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Samurai', role: 'bait — retreat controlled' },
      // Ally flanking units waiting
      { id: 'ally-flank-left', x: 120, y: 240, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'flank left' },
      { id: 'ally-flank-right', x: 490, y: 240, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'flank right' },
      // Ally cavalry for the kill
      { id: 'ally-cav', x: 295, y: 390, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'kill the pursuer' },
      { id: 'ally-general', x: 180, y: 390, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold morale' },
    ],
    arrows: [
      // Bait retreating
      { id: 'bait-retreat', type: 'retreat', path: 'M340 288 L340 360', dashed: true, label: 'Feigned retreat' },
      // Pursuer following
      { id: 'pursuer-advance', type: 'move', path: 'M340 118 L340 178', label: 'Takes bait' },
      // Flanks closing
      { id: 'flank-left-close', type: 'attack', path: 'M165 240 Q165 200 295 182' },
      { id: 'flank-right-close', type: 'attack', path: 'M535 240 Q535 200 385 182' },
      // Cavalry charge
      { id: 'cav-charge', type: 'attack', path: 'M340 388 L340 222' },
    ],
    labels: [
      { id: 'trap', x: 340, y: 200, text: 'THE TRAP', fontSize: 11 },
      { id: 'gap', x: 340, y: 68, text: 'GAP OPENS', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-zone', type: 'kill-zone', shape: 'ellipse', props: { cx: 340, cy: 195, rx: 130, ry: 50 }, label: 'Isolation kill', opacity: 0.2 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Pre-position your flanking units',
      description: 'Before executing the feint, place your flanking infantry or cavalry wide on both sides, slightly ahead. They need to be close enough to close the trap within 5-8 seconds. If they are too far away, the pursuer will reach your retreating unit before the flanks arrive.',
      tip: 'Think of the trap as a three-sided box — your retreating unit is the open end the enemy walks into, and your flanks are the two sides that close.',
      diagramHighlight: ['ally-flank-left', 'ally-flank-right', 'ally-cav'],
    },
    {
      number: 2,
      title: 'Select the right bait unit',
      description: 'The bait unit must be fast enough to retreat without being caught immediately, and have high enough morale that it will not actually rout. Katana samurai or cavalry work well. Do not use ashigaru as bait — they route too easily under pressure.',
      warning: 'If your bait unit routes for real, the trap collapses and you lose a unit. Keep your general nearby to prevent an actual rout.',
      diagramHighlight: ['ally-bait', 'ally-general'],
    },
    {
      number: 3,
      title: 'Trigger the retreat',
      description: 'Advance your bait unit toward the enemy until it makes brief contact — or gets close enough to provoke a response — then immediately order it to retreat. Move it back quickly, not sideways. You want the pursuer to follow straight into your trap, not angle off to the side.',
      tip: 'Right-click a point directly behind your starting position to make the retreat path obvious and controlled.',
      diagramHighlight: ['ally-bait', 'enemy-pursuer'],
    },
    {
      number: 4,
      title: 'Wait for the pursuer to commit',
      description: 'Watch the enemy unit. The moment it breaks from the main line and advances to pursue, that is your signal. Do not close the trap early — let the pursuer get fully separated from the main enemy formation so there is a clear gap between it and its neighbours.',
      warning: 'If the enemy holds their line and does not pursue, abandon the feint. Move to a different tactic rather than exposing your bait unit unnecessarily.',
      diagramHighlight: ['enemy-pursuer', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 5,
      title: 'Spring the trap — hit from three sides',
      description: 'The moment the pursuer is isolated, close both flanking units from the sides and charge your cavalry directly at the pursuer\'s exposed rear. Three units hitting simultaneously from three directions causes instant morale collapse. Then drive your infantry through the gap the pursuer left in the enemy line.',
      diagramHighlight: ['ally-flank-left', 'ally-flank-right', 'ally-cav', 'enemy-pursuer'],
    },
  ],
  tags: ['feint', 'bait', 'isolation', 'intermediate', 'tricky', 'psychological'],
  relatedTactics: ['crescent-collapse', 'hammer-and-anvil', 'cavalry-blitz'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default feignedRetreat
