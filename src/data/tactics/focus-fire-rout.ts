import type { Tactic } from '../types'

const focusFireRout: Tactic = {
  id: 'focus-fire-rout',
  title: 'Focus Fire Rout',
  subtitle: 'Concentrate every arrow on one unit until it breaks, then cascade',
  category: 'attack',
  difficulty: 2,
  whenToUse: [
    'you have 3+ archer units',
    'enemy units are within bow range',
    'you want to trigger a morale cascade without committing infantry',
    'enemy formation has a weaker or isolated unit',
  ],
  conditions: {
    requires: [
      'At least 3 bow units with ammunition',
      'A clear target — one enemy unit more isolated or weaker than the rest',
    ],
    ideal: [
      'Enemy units are closely packed — rout panic spreads to neighbours',
      'The target unit is already slightly weakened from prior contact',
      'You have fire arrows for maximum morale damage',
    ],
    avoid: [
      'Your archers are low on ammunition',
      'Enemy has a counter-battery or matchlocks — they will target your archer mass',
      'Target unit is behind thick cover or at long range',
    ],
  },
  strengths: [
    'Destroys one unit completely before enemy can react',
    'A routed unit near others triggers panic cascades',
    'No melee required — archers do all the work',
    'Efficient use of ammunition by concentrating rather than spreading',
  ],
  weaknesses: [
    'Ammunition depletes fast when focusing — you lose general fire suppression',
    'Only works while the target is in range',
    'Enemy can move the unit out of arc if they notice',
  ],
  counters: [
    'Enemy spreading units so rout does not cascade',
    'Enemy rushing your archers before you can complete the rout',
    'Target unit routing toward your lines — can disrupt formation',
  ],
  goodAgainst: [
    'Compact enemy formations with low spacing',
    'Enemy with a general unit close to the front — kill him first',
    'Armies relying on a single elite unit as their backbone',
  ],
  diagram: {
    width: 680,
    height: 460,
    units: [
      // Enemy line
      { id: 'enemy-1', x: 155, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 250, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-target', x: 345, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'TARGET' },
      { id: 'enemy-4', x: 440, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-general', x: 345, y: 30, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
      // Ally archers in arc
      { id: 'ally-bow-1', x: 155, y: 240, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'focus fire' },
      { id: 'ally-bow-2', x: 250, y: 220, width: 90, height: 40, type: 'bow-samurai', faction: 'ally', label: 'Bow Samurai', role: 'focus fire' },
      { id: 'ally-bow-3', x: 345, y: 210, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'focus fire' },
      { id: 'ally-bow-4', x: 440, y: 220, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'focus fire' },
      // Ally spears holding back
      { id: 'ally-spear-1', x: 250, y: 320, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'standby' },
      { id: 'ally-spear-2', x: 345, y: 320, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'standby' },
      { id: 'ally-general', x: 300, y: 390, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'boost morale' },
    ],
    arrows: [
      { id: 'fire-1', type: 'attack', path: 'M200 240 L380 82' },
      { id: 'fire-2', type: 'attack', path: 'M295 220 L385 82' },
      { id: 'fire-3', type: 'attack', path: 'M390 210 L390 122' },
      { id: 'fire-4', type: 'attack', path: 'M485 220 L415 82' },
    ],
    labels: [
      { id: 'focus', x: 390, y: 65, text: 'FOCUS TARGET', fontSize: 10 },
      { id: 'cascade', x: 200, y: 65, text: 'PANIC CASCADE', fontSize: 10 },
    ],
    zones: [
      { id: 'target-zone', type: 'kill-zone', shape: 'ellipse', props: { cx: 390, cy: 100, rx: 70, ry: 35 }, label: 'Target', opacity: 0.25 },
      { id: 'cascade-zone', type: 'danger', shape: 'rect', props: { x: 140, y: 68, w: 210, h: 55 }, label: 'Cascade risk', opacity: 0.1 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Pick your target before opening fire',
      description: 'Scan the enemy line for the ideal focus target. Look for: the general\'s unit, an isolated unit on the flank, or a unit that has already taken some damage. The best target is the one whose rout will panic the most neighbours.',
      tip: 'The enemy general\'s unit has a banner icon. Routing the general ends the battle faster than routing five infantry units.',
      diagramHighlight: ['enemy-target', 'enemy-general'],
    },
    {
      number: 2,
      title: 'Set all archers to target the same unit',
      description: 'Select each archer unit individually and right-click the same target. Do not use "attack all" — that spreads your fire. Every bow unit must fire at the same enemy unit. Four archers pouring into one unit kills it in seconds. Four archers firing at four units kills nothing.',
      warning: 'Check that all your archers are actually attacking the target — in the heat of battle some units will default to the nearest enemy.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3', 'ally-bow-4', 'enemy-target'],
    },
    {
      number: 3,
      title: 'Enable fire arrows for maximum morale damage',
      description: 'If you have fire arrows, activate them now. Fire arrows deal less physical damage but cause serious morale penalties — units under fire arrows have their morale constantly suppressed even after the volley ends. The target will break faster.',
      tip: 'Fire arrows are devastating in enclosed formations. If the enemy is bunched, fire arrows can suppress multiple units even when aimed at one.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3', 'ally-bow-4'],
    },
    {
      number: 4,
      title: 'Watch for the rout and shift fire immediately',
      description: 'The moment the target unit routes, immediately redirect all archers to the next target — the unit most likely to panic from proximity to the routing unit. Morale cascades are time-sensitive. You have a 5-10 second window before enemy units steady.',
      warning: 'Do not chase the routed unit with fire. Let it run. Your arrows are more valuable on the unit about to rout next.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3', 'enemy-1', 'enemy-2'],
    },
    {
      number: 5,
      title: 'Commit infantry into the cascade',
      description: 'Once two or more enemy units are routing, charge your spear infantry into the remaining enemy line. They will be facing a morale-shattered force. Push through fast — routing units can rally if given time. Use your general to boost your infantry\'s charge.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-general'],
    },
  ],
  tags: ['archers', 'focus fire', 'morale', 'cascade', 'intermediate', 'ranged'],
  relatedTactics: ['frontal-fire-charge', 'general-kill-strike', 'hill-hold'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default focusFireRout
