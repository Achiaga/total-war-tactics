import type { Tactic } from '../types'

const cavalryWedge: Tactic = {
  id: 'cavalry-wedge',
  title: 'Cavalry Wedge',
  subtitle: 'Punch a hole in the infantry line, then exploit it with everything',
  category: 'gap-opening',
  difficulty: 3,
  whenToUse: [
    'enemy has a long, thin infantry line with no depth',
    'you need to split the enemy formation before they can react',
    'you have heavy cavalry or dDate cavalry available for a concentrated punch',
    'your infantry is ready to pour through the gap immediately',
  ],
  conditions: {
    requires: [
      'At least 2 cavalry units for the wedge — 1 is not enough to punch through',
      'Infantry ready to exploit the gap within 10 seconds of the breach',
    ],
    ideal: [
      'The target section of the enemy line is not spear infantry — katana or bow units break easier',
      'Enemy line has no depth — no second rank behind the target point',
      'Your cavalry can make contact at full charge speed from a running start',
    ],
    avoid: [
      'Target is a yari samurai unit — spears counter cavalry charges',
      'Enemy has a second line that will fill the gap instantly',
      'Terrain prevents your cavalry from building a charge from distance',
    ],
  },
  strengths: [
    'Splits the enemy line into two halves that cannot support each other',
    'Each half can then be surrounded and defeated separately',
    'The psychological shock of a cavalry breach causes adjacent units to waver',
    'Creates the initiative — the enemy reacts to you, not vice versa',
  ],
  weaknesses: [
    'Cavalry that fails to punch through takes catastrophic losses',
    'The gap must be exploited immediately — it closes within seconds if left',
    'Does not work against spear infantry in good formation',
  ],
  counters: [
    'Enemy spear infantry at the target point — charge cancelled',
    'Enemy second line filling the gap before your infantry arrives',
    'Enemy cavalry countercharging your wedge cavalry mid-charge',
  ],
  goodAgainst: [
    'Long thin lines with archer or katana units mixed in without spear support',
    'Enemies who over-extend their line to match your width',
    'Any formation with no depth that cannot absorb a breakthrough',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy extended line
      { id: 'enemy-1', x: 80, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 175, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-target-left', x: 270, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Katana' },
      { id: 'enemy-target-right', x: 340, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Katana' },
      { id: 'enemy-4', x: 435, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-5', x: 525, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Ally wedge cavalry
      { id: 'ally-cav-wedge-1', x: 270, y: 250, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'wedge left' },
      { id: 'ally-cav-wedge-2', x: 360, y: 270, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'wedge right' },
      // Ally infantry ready to exploit
      { id: 'ally-exploit-1', x: 175, y: 340, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'pour through gap' },
      { id: 'ally-exploit-2', x: 295, y: 360, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'pour through gap' },
      { id: 'ally-exploit-3', x: 415, y: 340, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'pour through gap' },
      // Ally flanking infantry
      { id: 'ally-flank-left', x: 55, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'pin left half' },
      { id: 'ally-flank-right', x: 535, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'pin right half' },
      { id: 'ally-general', x: 295, y: 430, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'drive the charge' },
    ],
    arrows: [
      // Wedge charge
      { id: 'wedge-charge-1', type: 'attack', path: 'M315 248 L305 82', label: 'Wedge' },
      { id: 'wedge-charge-2', type: 'attack', path: 'M405 268 L380 82', label: 'Wedge' },
      // Exploitation
      { id: 'exploit-centre', type: 'move', path: 'M340 358 Q340 200 340 82' },
      // Pin flanks
      { id: 'pin-left', type: 'move', path: 'M100 298 L175 82' },
      { id: 'pin-right', type: 'move', path: 'M580 298 L525 82' },
    ],
    labels: [
      { id: 'target', x: 340, y: 67, text: 'TARGET POINT', fontSize: 10 },
      { id: 'gap', x: 340, y: 170, text: 'GAP OPENS', fontSize: 11 },
      { id: 'wedge', x: 340, y: 238, text: 'WEDGE', fontSize: 10 },
    ],
    zones: [
      { id: 'breach', type: 'kill-zone', shape: 'rect', props: { x: 255, y: 68, w: 190, h: 55 }, label: 'Breach point', opacity: 0.22 },
      { id: 'gap-zone', type: 'danger', shape: 'rect', props: { x: 255, y: 120, w: 190, h: 100 }, label: 'Gap zone', opacity: 0.1 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Identify the weakest section of the enemy line',
      description: 'Scan the enemy formation for the right target: katana samurai, archers, or any non-spear unit in the centre or just off-centre. Avoid targeting yari units — spears cancel the cavalry charge bonus and your horses will die. The ideal breach point is a katana or bow unit with no spear neighbours immediately adjacent.',
      tip: 'Look for a gap or a unit that is slightly out of position in the enemy line. A small irregularity in their formation is a vulnerability you can make catastrophic.',
      diagramHighlight: ['enemy-target-left', 'enemy-target-right'],
    },
    {
      number: 2,
      title: 'Build the charge from maximum distance',
      description: 'Move your cavalry units far back from the enemy — at least half the map away. The charge bonus is proportional to the distance and speed of the approach. A cavalry unit that starts its charge from 50 metres away hits like infantry. One that starts from 300 metres away hits like a battering ram.',
      tip: 'Use the "charge" command, not the regular move command. The charge command locks in the attack vector and maximises the impact.',
      diagramHighlight: ['ally-cav-wedge-1', 'ally-cav-wedge-2'],
    },
    {
      number: 3,
      title: 'Send both cavalry units at the same point simultaneously',
      description: 'Both cavalry units must hit the same section of the enemy line at the same moment. Order them to charge the same target point. The combined mass of two cavalry units hitting simultaneously punches through where one alone would be absorbed. Stagger the timing and both charges are wasted.',
      warning: 'If one unit arrives before the other, the enemy has time to turn units to face the second. Simultaneous impact is mandatory.',
      diagramHighlight: ['ally-cav-wedge-1', 'ally-cav-wedge-2', 'enemy-target-left', 'enemy-target-right'],
    },
    {
      number: 4,
      title: 'Drive exploitation infantry through the gap immediately',
      description: 'The gap exists for 5-10 seconds before the enemy reacts and units turn to face. Your exploitation infantry must already be advancing before the cavalry even contacts. Order them forward the moment the cavalry charge begins — they need to arrive seconds after the breach opens.',
      warning: 'Infantry that reaches the gap 15 seconds after it opens finds a closed gap. Move them simultaneously with the cavalry charge.',
      diagramHighlight: ['ally-exploit-1', 'ally-exploit-2', 'ally-exploit-3'],
    },
    {
      number: 5,
      title: 'Pin both halves and destroy them separately',
      description: 'Once your infantry is through the gap, the enemy line is split in two. Order your flanking infantry to engage each half from the outside, preventing them from turning inward to support each other. Your cavalry, having punched through, should loop around to hit each half from the rear. Two isolated halves of an army are each individually outnumbered and flanked.',
      tip: 'The left half cannot help the right half and vice versa. Destroy the weaker half first — probably whichever lost its general or is already wavering.',
      diagramHighlight: ['ally-flank-left', 'ally-flank-right', 'ally-cav-wedge-1', 'ally-cav-wedge-2', 'ally-exploit-1', 'ally-general'],
    },
  ],
  tags: ['gap opening', 'cavalry', 'expert', 'breakthrough', 'exploitation', 'flanking'],
  relatedTactics: ['double-envelopment', 'hammer-and-anvil', 'feigned-retreat'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default cavalryWedge
