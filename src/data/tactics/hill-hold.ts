import type { Tactic } from '../types'

const hillHold: Tactic = {
  id: 'hill-hold',
  title: 'Hill Hold',
  subtitle: 'Take the high ground and make them bleed coming up',
  category: 'defence',
  difficulty: 1,
  whenToUse: [
    'a hill is available before the enemy reaches it',
    'you are outnumbered and need a force multiplier',
    'enemy must advance — they cannot wait you out',
    'you have bow units to fire down the slope',
  ],
  conditions: {
    requires: [
      'A hill on the battlefield that you can reach first',
      'Infantry to hold the crest',
    ],
    ideal: [
      'You arrive at the hill before the enemy',
      'You have archers to fire downhill while infantry holds the crest',
      'The hill flanks are steep or forested — limiting cavalry approach',
    ],
    avoid: [
      'Enemy has artillery — they will bombard you off the hill',
      'The hill is too small for your full force',
      'Enemy matchlock units are present — they ignore elevation advantage',
    ],
  },
  strengths: [
    'Uphill charge bonus for your units, severe penalty for attackers',
    'Archers get extended range and hit more units firing downhill',
    'Enemy must come to you — you conserve stamina while they tire climbing',
    'Cavalry loses nearly all charge bonus attacking uphill',
  ],
  weaknesses: [
    'Artillery neutralises the position',
    'Flanking paths around the hill bypass the advantage',
    'You cannot pursue effectively after the battle',
  ],
  counters: [
    'Enemy artillery or matchlocks on equal or higher ground',
    'Enemy going around the hill to your rear',
    'Enemy patience — waiting for your archers to run dry',
  ],
  goodAgainst: [
    'Outnumbering infantry armies with no artillery',
    'Cavalry-heavy enemies — slope destroys charge bonus',
    'Aggressive enemies who must take the hill at any cost',
  ],
  diagram: {
    width: 680,
    height: 480,
    terrain: [
      { type: 'hill', x: 150, y: 100, width: 380, height: 220, label: 'High Ground' },
    ],
    units: [
      // Ally holding the crest
      { id: 'ally-spear-1', x: 200, y: 150, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold crest' },
      { id: 'ally-spear-2', x: 295, y: 140, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold crest' },
      { id: 'ally-spear-3', x: 390, y: 150, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold crest' },
      // Ally archers firing downhill
      { id: 'ally-bow-1', x: 220, y: 210, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire downhill' },
      { id: 'ally-bow-2', x: 370, y: 210, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire downhill' },
      { id: 'ally-general', x: 295, y: 270, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold position' },
      // Enemy attacking uphill
      { id: 'enemy-1', x: 175, y: 370, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 370, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 370, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-cav', x: 550, y: 360, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Cavalry' },
    ],
    arrows: [
      // Enemy charging uphill
      { id: 'enemy-charge-1', type: 'attack', path: 'M220 368 L220 192', dashed: true },
      { id: 'enemy-charge-2', type: 'attack', path: 'M340 368 L340 182', dashed: true },
      { id: 'enemy-charge-3', type: 'attack', path: 'M460 368 L430 192', dashed: true },
      // Archers firing down
      { id: 'bow-fire-1', type: 'attack', path: 'M265 210 L220 370' },
      { id: 'bow-fire-2', type: 'attack', path: 'M415 210 L360 370' },
    ],
    labels: [
      { id: 'high-ground', x: 340, y: 128, text: 'HIGH GROUND', fontSize: 11 },
      { id: 'uphill', x: 340, y: 355, text: 'ATTACKING UPHILL', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-slope', type: 'kill-zone', shape: 'rect', props: { x: 150, y: 310, w: 380, h: 60 }, label: 'Kill slope', opacity: 0.15 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Race to the hill at battle start',
      description: 'The moment the battle begins, move all your units toward the hill at double pace. Do not wait to deploy in formation first — get there. If the enemy reaches the crest before you, the entire advantage reverses and you will be the one attacking uphill.',
      tip: 'Click the hill crest and right-click to move all units there immediately. Formation can be cleaned up after you arrive — height is the priority.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3'],
    },
    {
      number: 2,
      title: 'Deploy infantry at the crest, archers behind',
      description: 'Once on the hill, form your spear infantry along the very top of the crest — the highest point available. Position archers directly behind and slightly below the crest. They get a clear shot downhill over the heads of your spearmen without blocking each other.',
      tip: 'Your general should stand at the centre-rear of your position. His presence boosts the morale of all nearby units and keeps them steady during the uphill assault.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'ally-bow-1', 'ally-bow-2', 'ally-general'],
    },
    {
      number: 3,
      title: 'Open fire as the enemy begins to climb',
      description: 'Begin archer fire when the enemy starts ascending the slope — not before. At maximum range, accuracy drops significantly. Wait until they are halfway up before opening fire. The slope slows their advance, giving your archers more time to fire into them.',
      warning: 'Watch your archer ammunition. If this is going to be a long battle, do not burn all arrows on the approach. Save some for when they reach your line.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 4,
      title: 'Hold the line — do not advance down the slope',
      description: 'When the enemy reaches your infantry, hold your position. Do not chase units partway down the slope — you lose your uphill advantage the moment you descend. Keep your spear line exactly at the crest. The enemy must fight you at your strongest.',
      warning: 'Units that pursue routing enemies down the hill expose themselves and may be cut off if the enemy has reserves.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3'],
    },
    {
      number: 5,
      title: 'Counter-attack after the first repulse',
      description: 'After the enemy\'s first assault fails and they begin to pull back, this is the best moment to push downhill. Your units are fresh, theirs are tired from climbing. A controlled downhill charge with your general at the front can convert a defensive hold into a decisive rout.',
      tip: 'If cavalry is available, release them from the flanks at this moment. Tired, retreating infantry hit by cavalry from behind will not rally.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'ally-general'],
    },
  ],
  tags: ['defence', 'high ground', 'beginner', 'terrain', 'archers', 'position'],
  relatedTactics: ['refused-flank', 'chokepoint-defence', 'frontal-fire-charge'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default hillHold
