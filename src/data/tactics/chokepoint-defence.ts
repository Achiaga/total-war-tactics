import type { Tactic } from '../types'

const chopkepointDefence: Tactic = {
  id: 'chokepoint-defence',
  title: 'Chokepoint Defence',
  subtitle: 'Hold the bridge or gate with minimum units — numbers become irrelevant',
  category: 'defence',
  difficulty: 2,
  whenToUse: [
    'a river crossing, bridge, or castle gate is on the battlefield',
    'you are heavily outnumbered and cannot win in open field',
    'enemy must cross through a narrow point to reach your position',
    'you have time to deploy before the enemy arrives at the crossing',
  ],
  conditions: {
    requires: [
      'A physical chokepoint — bridge, ford, gate, or narrow pass',
      'Spear infantry to block the crossing itself',
    ],
    ideal: [
      'Archers on the near bank firing at enemies crossing or waiting',
      'The crossing is too narrow for more than 2-3 units to attack at once',
      'Enemy cannot ford the river elsewhere on the map',
    ],
    avoid: [
      'Enemy has multiple crossing points — they will go around',
      'Enemy artillery can bombard your position from the far bank',
      'Your blocking units have poor morale — they will break under sustained pressure',
    ],
  },
  strengths: [
    'Numbers are irrelevant — a 10,000-man army fits through a bridge as slowly as a 1,000-man army',
    'Enemy cannot use flanking cavalry effectively in a chokepoint fight',
    'Archers on the near bank fire freely into the packed enemy waiting to cross',
    'Sustainable position — you can hold for the entire battle with few losses',
  ],
  weaknesses: [
    'Does not win the battle — only delays or denies the crossing',
    'Artillery negates the advantage entirely',
    'If enemy finds an alternative crossing, your entire position collapses',
    'Extended holds drain ammunition',
  ],
  counters: [
    'Alternative river fords or flanking routes',
    'Artillery positioned to bombard defenders directly',
    'Fire units to burn the bridge or spread chaos across the crossing',
  ],
  goodAgainst: [
    'Overwhelming numerical advantage — negates the numbers',
    'Cavalry-heavy armies — cavalry cannot mass charge on a bridge',
    'Siege relief scenarios where you must hold until reinforcements arrive',
  ],
  diagram: {
    width: 680,
    height: 480,
    terrain: [
      { type: 'river', x: 0, y: 200, width: 680, height: 60, label: 'River' },
      { type: 'road', x: 305, y: 200, width: 70, height: 60, label: 'Bridge' },
    ],
    units: [
      // Ally blocking the bridge — near bank
      { id: 'ally-spear-1', x: 295, y: 265, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'block the bridge' },
      // Ally archers near bank, both sides
      { id: 'ally-bow-1', x: 150, y: 300, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire at crossing' },
      { id: 'ally-bow-2', x: 440, y: 300, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire at crossing' },
      { id: 'ally-spear-2', x: 175, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'near bank guard' },
      { id: 'ally-spear-3', x: 415, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'near bank guard' },
      { id: 'ally-general', x: 295, y: 360, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold morale' },
      // Enemy massed on far bank
      { id: 'enemy-1', x: 175, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-4', x: 235, y: 145, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Reserve' },
      { id: 'enemy-5', x: 355, y: 145, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Reserve' },
      { id: 'enemy-cav', x: 555, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Cavalry' },
    ],
    arrows: [
      // Enemy funneling into bridge
      { id: 'enemy-cross', type: 'attack', path: 'M340 145 L340 200', dashed: true, label: 'Funnels here' },
      // Archers firing into the crossing
      { id: 'bow-left', type: 'attack', path: 'M195 298 L330 215' },
      { id: 'bow-right', type: 'attack', path: 'M485 298 L350 215' },
    ],
    labels: [
      { id: 'bridge', x: 340, y: 230, text: 'BRIDGE', fontSize: 11 },
      { id: 'funnel', x: 340, y: 92, text: 'MASSED ENEMY', fontSize: 10 },
    ],
    zones: [
      { id: 'fire-zone', type: 'kill-zone', shape: 'rect', props: { x: 280, y: 130, w: 120, h: 80 }, label: 'Kill zone', opacity: 0.2 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Get to the chokepoint first',
      description: 'Move your blocking unit to the bridge or gate immediately at battle start. Position them on your side of the crossing — not in the middle of the bridge, where they can be attacked from both sides. The bridgehead, not the bridge itself, is your fortress.',
      tip: 'Move your most elite spear unit to the crossing. Yari samurai or naginata are ideal — they will hold far longer than ashigaru under sustained pressure.',
      diagramHighlight: ['ally-spear-1'],
    },
    {
      number: 2,
      title: 'Position archers to cover the crossing',
      description: 'Place bow units on both sides of the bridge, angled to fire at enemies on the bridge and on the far bank. Units packed waiting to cross are the best archer target in the game — concentrated and unable to dodge. Open fire before the first enemy unit even steps on the bridge.',
      warning: 'Keep archers back from the bank edge. If a crossing is forced and the bridge falls, archers get caught in melee immediately.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2'],
    },
    {
      number: 3,
      title: 'Rotate the bridge holder when it tires',
      description: 'Your blocking unit will eventually fatigue. Keep a fresh spear unit standing by just behind the bridge position. When the holding unit\'s stamina or morale drops, swap it out instantly — move the fresh unit forward and pull the tired unit back to recover.',
      tip: 'The swap must be instant. If you leave the bridgehead unguarded for even 5 seconds, the enemy floods through.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3'],
    },
    {
      number: 4,
      title: 'Keep your general behind the line',
      description: 'Your general\'s proximity raises the morale of your bridge holders significantly. Position him one unit back from the crossing, close enough to provide morale support but not in the melee. A general\'s death at the bridge collapses morale across your whole force.',
      warning: 'Never send your general onto the bridge. The moment he is in melee, he is at risk. Keep him back.',
      diagramHighlight: ['ally-general', 'ally-spear-1'],
    },
    {
      number: 5,
      title: 'Hold until the enemy breaks or retreats',
      description: 'Your job is not to destroy the enemy — it is to make the crossing too costly to continue. Enemy units will take arrow fire continuously while waiting to cross, and will be killed in the chokepoint melee one by one. Keep rotating your defenders and the enemy will eventually retreat or rout from accumulated losses.',
      tip: 'Watch for the enemy general pulling back — this is a sign they are giving up the crossing. That is your victory condition.',
      diagramHighlight: ['ally-spear-1', 'ally-bow-1', 'ally-bow-2', 'ally-general'],
    },
  ],
  tags: ['defence', 'bridge', 'chokepoint', 'intermediate', 'outnumbered', 'terrain'],
  relatedTactics: ['hill-hold', 'refused-flank', 'protecting-your-archers'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default chopkepointDefence
