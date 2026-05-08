import type { Tactic } from '../types'

const frontalFireCharge: Tactic = {
  id: 'frontal-fire-charge',
  title: 'Frontal Fire Charge',
  subtitle: 'Soften with arrows, then commit the spears',
  category: 'attack',
  difficulty: 1,
  whenToUse: [
    'you have 2+ archer units',
    'enemy is stationary or advancing slowly',
    'open ground with clear line of sight',
    'you outnumber or match the enemy in infantry',
  ],
  conditions: {
    requires: [
      'At least 2 bow units with ammunition',
      'Spear or katana infantry to follow up',
    ],
    ideal: [
      'Enemy is bunched tightly — arrows hit multiple units',
      'Enemy has no counter-artillery or matchlocks',
      'You have enough infantry to finish a weakened line',
    ],
    avoid: [
      'Enemy has matchlock ashigaru — they will punish your advance',
      'Heavy forest blocking arrow line of sight',
      'Your infantry is already depleted',
    ],
  },
  strengths: [
    'Beginner-friendly — sequential and easy to execute',
    'Weakens enemy morale before any melee contact',
    'Archers deal free damage while enemy advances into spears',
    'Chained well, a routed unit from arrow fire can cascade nearby units',
  ],
  weaknesses: [
    'Ammunition is finite — once archers run dry, you lose the advantage',
    'Slow to execute — enemy can close the gap before significant damage',
    'Enemy fire cavalry or matchlocks counter it hard',
  ],
  counters: [
    'Enemy rushing forward to deny arrow time',
    'Matchlock volley fire cuts through your advancing spears',
    'Enemy cavalry flanking your exposed archers',
  ],
  goodAgainst: [
    'Slow infantry armies with no ranged answer',
    'Compact enemy formations that bunch into arrow fire',
    'Passive defenders who let you dictate the tempo',
  ],
  diagram: {
    width: 680,
    height: 460,
    units: [
      // Enemy front line
      { id: 'enemy-spear-1', x: 200, y: 50, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-spear-2', x: 295, y: 50, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-spear-3', x: 390, y: 50, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-archer', x: 295, y: 10, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Archers' },
      // Ally archers (front, firing)
      { id: 'ally-bow-1', x: 220, y: 190, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'volley fire' },
      { id: 'ally-bow-2', x: 315, y: 190, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'volley fire' },
      { id: 'ally-bow-3', x: 410, y: 190, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'volley fire' },
      // Ally spears waiting behind
      { id: 'ally-spear-1', x: 265, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'await order' },
      { id: 'ally-spear-2', x: 360, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'await order' },
      // General
      { id: 'ally-general', x: 315, y: 340, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold position' },
    ],
    arrows: [
      { id: 'bow-fire-1', type: 'attack', path: 'M265 190 L265 92', label: 'Volley' },
      { id: 'bow-fire-2', type: 'attack', path: 'M360 190 L340 92', label: 'Volley' },
      { id: 'bow-fire-3', type: 'attack', path: 'M455 190 L435 92', label: 'Volley' },
      { id: 'spear-charge', type: 'move', path: 'M310 268 L310 200', dashed: true, label: 'Charge on order' },
    ],
    labels: [
      { id: 'phase1', x: 340, y: 170, text: 'PHASE 1 — SOFTEN', fontSize: 10 },
      { id: 'phase2', x: 340, y: 255, text: 'PHASE 2 — CHARGE', fontSize: 10 },
    ],
    zones: [
      { id: 'fire-zone', type: 'kill-zone', shape: 'rect', props: { x: 190, y: 40, w: 310, h: 60 }, label: 'Fire zone', opacity: 0.12 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Deploy archers at the front',
      description: 'Position your bow units in a line at the front of your formation. Keep them spread slightly so they are not bunched — a single fire arrow volley can rout packed archers. Your spear infantry stays behind them, out of range.',
      tip: 'Enable fire arrows if available. The morale damage from burning enemies is more valuable than the physical damage early in a battle.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3'],
    },
    {
      number: 2,
      title: 'Open fire and hold position',
      description: 'Order all archers to fire at will on the enemy front line. Select the most compact enemy unit — the one that will absorb the most arrows. Keep your spear infantry stationary. Do not advance anyone yet. Let the arrows work.',
      warning: 'Watch your ammunition count. You want 40-50% remaining when you commit the spears — enough for the archers to fire into the melee.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3', 'enemy-spear-1', 'enemy-spear-2', 'enemy-spear-3'],
    },
    {
      number: 3,
      title: 'Wait for the morale crack',
      description: 'Watch the enemy unit morale bars. When one unit drops into the yellow, it is wavering. That is your trigger. Do not charge early — a fresh enemy unit will hold against your spears even after minor arrow damage.',
      tip: 'Target the enemy general\'s unit with concentrated fire if you can. Killing or routing the general cascades morale across the whole army.',
      diagramHighlight: ['enemy-spear-1', 'enemy-spear-2', 'enemy-archer'],
    },
    {
      number: 4,
      title: 'Commit the spears',
      description: 'Charge your yari ashigaru into the weakened enemy line. Keep archers firing — they can still shoot into the melee at a low friendly-fire risk if you target enemy units that are not in direct contact. The spears finish what the arrows started.',
      warning: 'Do not commit your general until the enemy line is nearly broken. He is too valuable to risk in a straight melee.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-bow-1', 'ally-bow-2', 'ally-bow-3'],
    },
    {
      number: 5,
      title: 'Exploit the rout',
      description: 'When the first enemy unit routes, use your remaining archers to fire on adjacent enemy units — the panic is contagious. If you have cavalry, send them now to chase down routing units and prevent them rallying. The battle should cascade from here.',
      tip: 'Routing units that escape and rally behind the lines become a flank threat. Use cavalry to pursue and finish them.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2', 'ally-bow-3', 'ally-general'],
    },
  ],
  tags: ['archers', 'volley fire', 'beginner', 'softening', 'infantry'],
  relatedTactics: ['focus-fire-rout', 'hammer-and-anvil', 'hill-hold'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default frontalFireCharge
