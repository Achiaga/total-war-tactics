import type { Tactic } from '../types'

const forestConcealment: Tactic = {
  id: 'forest-concealment',
  title: 'Forest Concealment',
  subtitle: 'Hide in the tree line, let them march past, then strike',
  category: 'ambush',
  difficulty: 2,
  whenToUse: [
    'forest terrain is adjacent to the enemy march route',
    'enemy is marching in column and not scouting flanks',
    'you are outnumbered and need surprise to equalise',
    'you want to trigger a panic before committing your main force',
  ],
  conditions: {
    requires: [
      'Forest on or adjacent to the enemy movement path',
      'Units with skirmish mode off — they must hold still and not fire early',
    ],
    ideal: [
      'Enemy is marching in loose column, flank exposed to the forest',
      'Your hidden units are fast — cavalry or katana for maximum shock on exit',
      'You have a second force ready to attack the front simultaneously',
    ],
    avoid: [
      'Enemy has scouts or line-of-sight to the forest edge',
      'Forest does not conceal unit icons on this map',
      'Your hidden units have poor discipline and fire before ordered',
    ],
  },
  strengths: [
    'Complete surprise — ambushed units suffer heavy morale penalties',
    'Catches enemy in vulnerable marching formation, not deployed',
    'Forest limits the enemy\'s ability to bring numbers to bear quickly',
    'A coordinated reveal from multiple forests creates total chaos',
  ],
  weaknesses: [
    'Requires patience — units must hold still even as the enemy approaches',
    'If revealed early, the ambush is wasted and you are in the forest fighting at a disadvantage',
    'Enemy generals who slow-march and scout will spot the ambush',
  ],
  counters: [
    'Enemy sending cavalry to sweep forests before marching past',
    'Enemy deploying in battle formation rather than marching column',
    'Your units breaking skirmish mode and revealing themselves early',
  ],
  goodAgainst: [
    'Overconfident enemies who march without scouting',
    'Armies moving quickly to another objective who ignore the flanks',
    'Column marches in siege relief or forced advance scenarios',
  ],
  diagram: {
    width: 680,
    height: 480,
    terrain: [
      { type: 'forest', x: 30, y: 120, width: 160, height: 240, label: 'Forest' },
      { type: 'forest', x: 490, y: 120, width: 160, height: 200, label: 'Forest' },
      { type: 'road', x: 200, y: 0, width: 280, height: 480, label: 'Road' },
    ],
    units: [
      // Hidden ally units in forests
      { id: 'ally-ambush-left-1', x: 50, y: 180, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'hidden — hold' },
      { id: 'ally-ambush-left-2', x: 50, y: 240, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'hidden — hold' },
      { id: 'ally-ambush-right', x: 510, y: 190, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'hidden — hold' },
      // Ally blocking force at top
      { id: 'ally-front-1', x: 235, y: 60, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'block escape' },
      { id: 'ally-front-2', x: 355, y: 60, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'block escape' },
      // Enemy in column on road
      { id: 'enemy-1', x: 295, y: 160, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 220, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 295, y: 280, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-general', x: 295, y: 340, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
    ],
    arrows: [
      // Enemy marching north (up)
      { id: 'enemy-march', type: 'move', path: 'M340 450 L340 140', dashed: true, label: 'March route' },
      // Ambush from left
      { id: 'ambush-left-1', type: 'attack', path: 'M142 200 L295 200' },
      { id: 'ambush-left-2', type: 'attack', path: 'M142 260 L295 280' },
      // Ambush from right
      { id: 'ambush-right', type: 'attack', path: 'M510 210 L387 220' },
    ],
    labels: [
      { id: 'hidden', x: 95, y: 162, text: 'HIDDEN', fontSize: 10 },
      { id: 'hidden-r', x: 555, y: 172, text: 'HIDDEN', fontSize: 10 },
      { id: 'trigger', x: 340, y: 148, text: 'TRIGGER POINT', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-zone', type: 'kill-zone', shape: 'rect', props: { x: 200, y: 140, w: 280, h: 220 }, label: 'Kill zone', opacity: 0.12 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Move hidden units into the forest before the enemy arrives',
      description: 'Place your ambush units inside the forest at the start of the battle — before any movement begins. The forest must be between your start position and the enemy\'s march route. Move there immediately and stop. Do not advance past the forest edge.',
      tip: 'In Shogun 2, units inside forests are not visible to the enemy unless they are within a short detection radius. Units that stand still inside forest are nearly impossible to spot.',
      diagramHighlight: ['ally-ambush-left-1', 'ally-ambush-left-2', 'ally-ambush-right'],
    },
    {
      number: 2,
      title: 'Disable fire at will — hold absolutely still',
      description: 'Select all ambush units and turn off fire at will and skirmish mode. A unit with fire at will enabled will shoot at the first enemy it sees — revealing the ambush immediately. The ambush only works if your units do absolutely nothing until ordered.',
      warning: 'This is the most common failure mode. An archer with fire at will on will shoot the moment the enemy walks past, ruining the surprise for the entire hidden force.',
      diagramHighlight: ['ally-ambush-left-1', 'ally-ambush-left-2', 'ally-ambush-right'],
    },
    {
      number: 3,
      title: 'Let the enemy column march into the kill zone',
      description: 'Watch the enemy march route. You want the enemy column fully within the kill zone — not just the front of the column. Wait until the majority of the enemy force has marched past your forest position before triggering. Patience now means more targets in the ambush.',
      tip: 'Use your blocking force at the front to stop the column from advancing further. Once the column is stopped and compressed, the ambush units have a stationary target.',
      diagramHighlight: ['ally-front-1', 'ally-front-2', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 4,
      title: 'Trigger simultaneously from both sides',
      description: 'Order all ambush units to attack at the same moment from both forests. Units hit from multiple directions simultaneously cannot turn to face the threat — every direction is a threat. The resulting morale shock causes most units to rout within seconds.',
      warning: 'Do not trigger one side first. A single-sided ambush is just a flank attack. The panic comes from being hit from multiple directions at once.',
      diagramHighlight: ['ally-ambush-left-1', 'ally-ambush-left-2', 'ally-ambush-right', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 5,
      title: 'Drive for the general during the chaos',
      description: 'In the confusion of the ambush, the enemy general is your primary target. He is at the rear of the column. Send your fastest unit — cavalry if available — directly through the routing enemy to reach the general. His death turns a routing retreat into total annihilation.',
      diagramHighlight: ['ally-ambush-left-2', 'enemy-general'],
    },
  ],
  tags: ['ambush', 'forest', 'surprise', 'intermediate', 'concealment', 'flank'],
  relatedTactics: ['road-ambush', 'feigned-retreat', 'general-kill-strike'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default forestConcealment
