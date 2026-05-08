import type { Tactic } from '../types'

const fireThenEnvelop: Tactic = {
  id: 'fire-then-envelop',
  title: 'Fire Then Envelop',
  subtitle: 'Disrupt with fire bombs, then collapse the crescent while they burn',
  category: 'elite-combo',
  difficulty: 3,
  whenToUse: [
    'you have fire bomb throwers or fire cavalry',
    'enemy is in a compact formation vulnerable to area disruption',
    'you have cavalry and wing infantry to execute the envelopment',
    'you can afford the setup time before the enemy reaches your line',
  ],
  conditions: {
    requires: [
      'Fire bomb throwers or fire cavalry',
      'Cavalry units for the envelopment phase',
      'Wing infantry to close the crescent',
    ],
    ideal: [
      'Enemy is densely packed — fire bombs hit multiple units',
      'Enemy has low morale from prior combat or a long march',
      'Your fire units can strike before the enemy makes melee contact',
    ],
    avoid: [
      'Wind is blowing fire toward your own lines',
      'Enemy formation is spread out — fire bombs hit only one unit',
      'You do not have the cavalry to complete the envelopment after the disruption',
    ],
  },
  strengths: [
    'Fire bombs cause panic before melee begins — enemy is already wavering',
    'A panicked enemy formation has no coherent response to the encirclement',
    'The combination is faster than either tactic alone',
    'Fire suppresses enemy ranged units while the wings close',
  ],
  weaknesses: [
    'Fire bomb range is limited — requires positioning near the enemy',
    'Requires multiple elite or rare units that may not be available',
    'Timing is critical — envelopment must begin during the fire disruption, not after it ends',
  ],
  counters: [
    'Enemy spreading out before fire bombs hit — losing the massed target',
    'Enemy rushing your fire units before they can throw',
    'Wind direction changing and blowing fire back at your line',
  ],
  goodAgainst: [
    'Tightly packed defensive formations that resist frontal assault',
    'High-morale units that would not normally break — fire panic bypasses morale',
    'Enemies with elite infantry that are difficult to beat in a fair fight',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy compact formation
      { id: 'enemy-1', x: 200, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Elite' },
      { id: 'enemy-2', x: 295, y: 90, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Elite' },
      { id: 'enemy-3', x: 390, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Elite' },
      { id: 'enemy-general', x: 295, y: 45, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
      // Ally fire units
      { id: 'ally-fire-1', x: 175, y: 230, width: 90, height: 40, type: 'fire-bomb-thrower', faction: 'ally', label: 'Fire Thrower', role: 'disrupt' },
      { id: 'ally-fire-2', x: 415, y: 230, width: 90, height: 40, type: 'fire-bomb-thrower', faction: 'ally', label: 'Fire Thrower', role: 'disrupt' },
      // Ally centre infantry
      { id: 'ally-centre', x: 295, y: 270, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'advance on order' },
      // Ally wing infantry
      { id: 'ally-wing-left', x: 100, y: 240, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'left wing' },
      { id: 'ally-wing-right', x: 490, y: 240, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'right wing' },
      // Ally cavalry for rear sweep
      { id: 'ally-cav-left', x: 30, y: 310, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'rear sweep' },
      { id: 'ally-cav-right', x: 560, y: 310, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'rear sweep' },
      { id: 'ally-general', x: 295, y: 370, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'steady the line' },
    ],
    arrows: [
      // Fire bombs landing
      { id: 'fire-throw-1', type: 'attack', path: 'M220 230 Q220 155 245 102', label: 'Fire bombs' },
      { id: 'fire-throw-2', type: 'attack', path: 'M460 230 Q460 155 435 102', label: 'Fire bombs' },
      // Wings closing
      { id: 'wing-left', type: 'attack', path: 'M145 240 Q150 170 245 102' },
      { id: 'wing-right', type: 'attack', path: 'M535 240 Q530 170 435 102' },
      // Cavalry sweeping rear
      { id: 'cav-left-sweep', type: 'sweep', path: 'M75 308 Q20 160 215 47', dashed: true },
      { id: 'cav-right-sweep', type: 'sweep', path: 'M605 308 Q660 160 465 47', dashed: true },
    ],
    labels: [
      { id: 'phase1', x: 340, y: 218, text: 'PHASE 1 — FIRE', fontSize: 10 },
      { id: 'phase2', x: 340, y: 145, text: 'PHASE 2 — ENVELOP', fontSize: 10 },
    ],
    zones: [
      { id: 'fire-zone', type: 'danger', shape: 'ellipse', props: { cx: 340, cy: 100, rx: 160, ry: 65 }, label: 'Fire zone', opacity: 0.18 },
      { id: 'envelop-zone', type: 'encirclement', shape: 'ellipse', props: { cx: 340, cy: 100, rx: 210, ry: 80 }, label: 'Encirclement', opacity: 0.1 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Position fire units within throwing range',
      description: 'Move your fire bomb throwers into range of the enemy formation — close enough that the bombs land in the middle of their line, not at the edge. Fire units are fragile and cannot melee effectively, so keep them covered by your centre infantry and well back from enemy archers.',
      warning: 'Fire bomb throwers are irreplaceable in most scenarios. Do not waste them by exposing them to return fire before they can throw.',
      diagramHighlight: ['ally-fire-1', 'ally-fire-2'],
    },
    {
      number: 2,
      title: 'Set up the crescent before throwing',
      description: 'Before the first bomb lands, have your full crescent formation in place: wing infantry forward and extended, centre back, cavalry behind the wings. Everything must be ready to move the moment the fire hits. You cannot form the crescent after the bombs are thrown — the enemy will have recovered by then.',
      tip: 'The fire disruption lasts about 10-15 seconds of genuine panic. Your wings and cavalry must start moving within 3 seconds of the bombs landing.',
      diagramHighlight: ['ally-wing-left', 'ally-wing-right', 'ally-centre', 'ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 3,
      title: 'Throw the bombs into the densest cluster',
      description: 'Order your fire throwers to target the most compact part of the enemy formation. The general\'s cluster is ideal — panicking the general creates immediate army-wide morale damage on top of the fire panic. Both throwers should target the same area for maximum overlap.',
      diagramHighlight: ['ally-fire-1', 'ally-fire-2', 'enemy-2', 'enemy-general'],
    },
    {
      number: 4,
      title: 'Launch the envelopment the instant fire lands',
      description: 'The moment the fire bombs hit, simultaneously: close both wings inward, send both cavalry units sweeping wide around the flanks. The enemy is panicking from fire — they cannot respond to the crescent closing at the same time. Three seconds of fire panic is all you need.',
      warning: 'If you wait for the fire to go out before moving the wings, the enemy has time to steady. Move during the fire, not after it.',
      diagramHighlight: ['ally-wing-left', 'ally-wing-right', 'ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 5,
      title: 'Advance the centre to complete the encirclement',
      description: 'Once the wings are closing and cavalry is sweeping, push your centre infantry forward to engage the enemy front. The enemy is now under pressure from the front, both flanks, and the rear — all while on fire. No unit in the game can maintain morale under these conditions. Accept their surrender.',
      diagramHighlight: ['ally-centre', 'ally-general', 'enemy-1', 'enemy-2', 'enemy-3', 'enemy-general'],
    },
  ],
  tags: ['fire', 'envelopment', 'expert', 'elite', 'combo', 'disruption', 'cavalry'],
  relatedTactics: ['crescent-collapse', 'double-envelopment', 'cavalry-blitz'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default fireThenEnvelop
