import type { Tactic } from '../types'

const refusedFlank: Tactic = {
  id: 'refused-flank',
  title: 'Refused Flank',
  subtitle: 'Angle your end units back to deny the cavalry sweep',
  category: 'defence',
  difficulty: 1,
  whenToUse: [
    'enemy has cavalry threatening one or both of your flanks',
    'your line is shorter than the enemy line',
    'you are defending a position and cannot extend further',
    'you see enemy cavalry positioning wide for a sweep',
  ],
  conditions: {
    requires: [
      'At least one unit that can be angled back on the threatened flank',
      'Spear units — they stop cavalry charges cold',
    ],
    ideal: [
      'Your refused unit is yari samurai or yari ashigaru — spears beat cavalry',
      'You have archers to fire on approaching cavalry while the refused unit holds',
      'Terrain anchors one flank naturally (river, forest)',
    ],
    avoid: [
      'You are already outnumbered on the centre — refusing the flank thins it further',
      'Both flanks are under threat simultaneously — you cannot refuse both without losing the centre',
    ],
  },
  strengths: [
    'Completely neutralises cavalry sweep tactics',
    'Spear units facing cavalry at an angle take minimal damage',
    'Buys time for the rest of your army to win the centre fight',
    'Simple to execute — one unit repositioned correctly solves the problem',
  ],
  weaknesses: [
    'Thins the centre line by pulling a unit back',
    'Requires early recognition — must be set up before cavalry arrives',
    'Does not eliminate the cavalry threat — just holds it off',
  ],
  counters: [
    'Enemy using infantry to overwhelm your thinned centre',
    'Enemy switching cavalry to the other flank if only one side is refused',
    'Enemy dismounting cavalry and attacking as infantry',
  ],
  goodAgainst: [
    'Enemy cavalry sweep tactics',
    'Hammer and Anvil attempts',
    'Double Envelopment attempts',
  ],
  diagram: {
    width: 680,
    height: 460,
    units: [
      // Enemy front
      { id: 'enemy-1', x: 175, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Enemy cavalry threatening right flank
      { id: 'enemy-cav', x: 570, y: 140, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Cavalry' },
      // Ally main line
      { id: 'ally-spear-1', x: 175, y: 220, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold line' },
      { id: 'ally-spear-2', x: 295, y: 220, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold line' },
      { id: 'ally-spear-3', x: 415, y: 220, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold line' },
      // Refused flank unit — angled back right
      { id: 'ally-refused', x: 530, y: 270, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'refused flank', angle: -45 },
      // Archers
      { id: 'ally-bow', x: 295, y: 300, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'suppress cavalry' },
      { id: 'ally-general', x: 175, y: 300, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold morale' },
    ],
    arrows: [
      // Enemy cavalry sweep attempt
      { id: 'cav-sweep-attempt', type: 'sweep', path: 'M615 140 Q660 220 575 270', dashed: true, label: 'Cavalry sweep' },
      // Refused unit facing cavalry
      { id: 'refused-face', type: 'move', path: 'M575 268 L615 175' },
      // Archers firing at cavalry
      { id: 'bow-suppress', type: 'attack', path: 'M340 298 L615 142' },
    ],
    labels: [
      { id: 'refused-label', x: 590, y: 255, text: 'REFUSED', fontSize: 10 },
      { id: 'anchor-label', x: 340, y: 205, text: 'HOLD LINE', fontSize: 10 },
    ],
    zones: [
      { id: 'flank-threat', type: 'danger', shape: 'ellipse', props: { cx: 600, cy: 170, rx: 70, ry: 50 }, label: 'Flank threat', opacity: 0.15 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Identify the threatened flank early',
      description: 'Watch where the enemy cavalry is deploying at the start of the battle. If you see cavalry moving wide to your right, your right flank is the target. You must react before they complete their arc — not after they are already in your rear.',
      tip: 'At the start of every battle, zoom out and locate all enemy cavalry units. Note which side they are on. This tells you which flank to refuse.',
      diagramHighlight: ['enemy-cav'],
    },
    {
      number: 2,
      title: 'Pull the end unit back and angle it',
      description: 'Take the unit at the threatened end of your line and move it back and outward, so it is angled to face the direction the cavalry will come from. The refused unit should be roughly perpendicular to your main line — forming an "L" shape at the flank.',
      tip: 'Spear units are mandatory here. Cavalry charging into a prepared spear formation loses the charge bonus completely and takes heavy losses.',
      diagramHighlight: ['ally-refused', 'ally-spear-3'],
    },
    {
      number: 3,
      title: 'Use archers to suppress approaching cavalry',
      description: 'If you have archers, direct them to fire on the enemy cavalry before it reaches the refused unit. Fire arrows are especially effective — they disrupt the charge timing and lower the cavalry\'s morale. A suppressed cavalry unit charges with less impact.',
      warning: 'Keep archers behind your line. Do not advance them to fire — they will be the cavalry\'s target if left exposed.',
      diagramHighlight: ['ally-bow', 'enemy-cav'],
    },
    {
      number: 4,
      title: 'Hold the main line regardless',
      description: 'While the refused flank handles the cavalry, your centre must win its fight. Do not pull more units back to reinforce the refused flank — it is designed to hold one-on-one. Trust it and focus your attention on pushing the enemy centre back.',
      warning: 'Do not panic when cavalry charges the refused unit. Spears will hold. Keep your eyes on the centre — that is where the battle is won.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'ally-general'],
    },
    {
      number: 5,
      title: 'Counter-attack once the cavalry is spent',
      description: 'After the enemy cavalry has charged and failed against the refused unit, it is tired and has lost its charge bonus. This is the moment to send your general or a fresh unit to hit the cavalry in the flank while it is still in contact with your refused unit. Kill the cavalry and restore full line strength.',
      tip: 'Cavalry that has charged and is locked in melee with spears is at its most vulnerable. Hit it now.',
      diagramHighlight: ['ally-refused', 'ally-general', 'enemy-cav'],
    },
  ],
  tags: ['defence', 'anti-cavalry', 'beginner', 'formation', 'flank protection'],
  relatedTactics: ['hill-hold', 'chokepoint-defence', 'protecting-your-archers'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default refusedFlank
