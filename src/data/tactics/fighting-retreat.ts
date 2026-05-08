import type { Tactic } from '../types'

const fightingRetreat: Tactic = {
  id: 'fighting-retreat',
  title: 'Fighting Retreat',
  subtitle: 'Withdraw in order to better ground without triggering a rout',
  category: 'pivot',
  difficulty: 2,
  whenToUse: [
    'you are losing on your current position but there is better terrain behind you',
    'your units are tired and need distance to recover stamina',
    'you want to draw an aggressive enemy away from their defensive position',
    'reinforcements are coming from behind and you need to buy time',
  ],
  conditions: {
    requires: [
      'A rearguard unit capable of holding briefly while others withdraw',
      'Better terrain or a prepared position within reasonable distance',
    ],
    ideal: [
      'Enemy has committed heavily and is also fatigued',
      'You have cavalry to screen the withdrawal and deter pursuit',
      'The new position is a hill, forest edge, or chokepoint',
    ],
    avoid: [
      'Your units are already at breaking morale — a retreat triggers a real rout',
      'Enemy cavalry is present — a fighting retreat turns into a pursuit massacre',
      'There is no better position behind you — you are just retreating for retreat\'s sake',
    ],
  },
  strengths: [
    'Reaches better terrain without sacrificing the army',
    'Enemy pursuing over broken ground loses formation and stamina',
    'Draws aggressive enemies into an ambush or prepared position',
    'Preserves the force for the next engagement',
  ],
  weaknesses: [
    'Requires iron discipline — units that fear rout will rout for real',
    'Any routing unit during the retreat will cascade and collapse the rest',
    'Enemy cavalry makes this nearly impossible — they catch retreating infantry easily',
  ],
  counters: [
    'Enemy cavalry harassing the withdrawing column',
    'Units routing during the retreat and cascading',
    'Enemy cutting off the retreat route with a faster-moving force',
  ],
  goodAgainst: [
    'Enemy infantry that is also tired and cannot pursue at speed',
    'Enemies who advance recklessly into your new position',
    'Situations where the current position is untenable but the battle is not lost',
  ],
  diagram: {
    width: 680,
    height: 500,
    terrain: [
      { type: 'hill', x: 130, y: 340, width: 420, height: 140, label: 'Prepared position' },
    ],
    units: [
      // Enemy pressing forward
      { id: 'enemy-1', x: 175, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Ally rearguard — holding while others retreat
      { id: 'ally-rearguard', x: 295, y: 180, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'rearguard — hold' },
      // Ally withdrawing units
      { id: 'ally-withdraw-left', x: 155, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'fall back to hill' },
      { id: 'ally-withdraw-right', x: 435, y: 270, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'fall back to hill' },
      // General
      { id: 'ally-general', x: 295, y: 280, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'steady morale' },
      // Cavalry screening flanks
      { id: 'ally-cav-left', x: 50, y: 200, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'screen flank' },
      { id: 'ally-cav-right', x: 560, y: 200, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'screen flank' },
      // New position on hill
      { id: 'ally-new-pos-1', x: 200, y: 380, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'new position' },
      { id: 'ally-new-pos-2', x: 390, y: 380, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'new position' },
    ],
    arrows: [
      // Rearguard holding
      { id: 'rearguard-hold', type: 'attack', path: 'M340 178 L340 122' },
      // Units withdrawing
      { id: 'withdraw-left', type: 'retreat', path: 'M200 268 L230 380', dashed: true },
      { id: 'withdraw-right', type: 'retreat', path: 'M480 268 L420 380', dashed: true },
      { id: 'general-withdraw', type: 'retreat', path: 'M340 278 L340 370', dashed: true },
      // Cavalry screening
      { id: 'cav-screen-left', type: 'move', path: 'M95 200 Q95 130 175 82' },
      { id: 'cav-screen-right', type: 'move', path: 'M605 200 Q605 130 525 82' },
    ],
    labels: [
      { id: 'rearguard-label', x: 340, y: 165, text: 'REARGUARD', fontSize: 10 },
      { id: 'new-pos', x: 340, y: 365, text: 'NEW POSITION', fontSize: 10 },
    ],
    zones: [
      { id: 'safe-zone', type: 'safe', shape: 'rect', props: { x: 130, y: 340, w: 420, h: 140 }, label: 'Prepared position', opacity: 0.12 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Identify the destination before moving anything',
      description: 'A fighting retreat without a destination is just a rout waiting to happen. Before pulling anyone back, decide exactly where you are going — a hill, a forest edge, a bridge, a prepared archer line. Mark it mentally. Every unit needs to know where it is heading.',
      tip: 'The new position should offer something the current one does not: elevation, a chokepoint, rested archers, or reinforcements.',
      diagramHighlight: ['ally-new-pos-1', 'ally-new-pos-2'],
    },
    {
      number: 2,
      title: 'Designate and reinforce the rearguard',
      description: 'Pick your most durable unit — ideally yari samurai or naginata — and position it between the enemy and your withdrawing units. This unit stays in contact with the enemy while everyone else moves back. Move your general close to the rearguard to keep its morale high.',
      warning: 'If the rearguard routes, the entire withdrawal becomes a rout. Use your best unit here, not your worst.',
      diagramHighlight: ['ally-rearguard', 'ally-general'],
    },
    {
      number: 3,
      title: 'Withdraw units in alternating pairs',
      description: 'Move units back in pairs — left and right simultaneously, while the centre holds. Do not pull everyone back at once. The enemy must always see a fighting line in front of them. The moment there is no line, they charge and the retreat becomes a massacre.',
      tip: 'Think of it as a leapfrog: two units move back, two hold. Then the rear pair is ready to hold, and the front pair moves back through them.',
      diagramHighlight: ['ally-withdraw-left', 'ally-withdraw-right'],
    },
    {
      number: 4,
      title: 'Use cavalry to screen the flanks during the move',
      description: 'Position cavalry on both flanks during the withdrawal to prevent the enemy from racing around the sides to cut off the retreat. Cavalry does not need to fight — just being present deters enemy cavalry and gives your infantry time to move.',
      warning: 'If enemy cavalry appears on your flank during the retreat, deal with it immediately. A cavalry charge into retreating infantry causes routing that cascades across the whole force.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 5,
      title: 'Form on the new position and turn to fight',
      description: 'Once the majority of your force has reached the new position, order them to stop and form a line. Then release the rearguard — bring it back quickly. As soon as the new line is formed, you have reset the engagement on your terms. If the enemy has pursued carelessly, they are tired and out of formation — hit them now.',
      tip: 'A general with a rally order placed on the new position dramatically speeds up unit recovery. Get him there early.',
      diagramHighlight: ['ally-new-pos-1', 'ally-new-pos-2', 'ally-rearguard', 'ally-general'],
    },
  ],
  tags: ['pivot', 'retreat', 'intermediate', 'rearguard', 'positioning', 'recovery'],
  relatedTactics: ['emergency-refused-centre', 'hill-hold', 'chokepoint-defence'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default fightingRetreat
