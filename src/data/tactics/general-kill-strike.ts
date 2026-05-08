import type { Tactic } from '../types'

const generalKillStrike: Tactic = {
  id: 'general-kill-strike',
  title: 'General Kill Strike',
  subtitle: 'Identify and assassinate the enemy general to collapse the army',
  category: 'elite-combo',
  difficulty: 3,
  whenToUse: [
    'you can identify and reach the enemy general',
    'you have fast cavalry capable of threading through or around the enemy',
    'the battle is otherwise balanced — a general kill tips it decisively',
    'enemy general is close to the front line or unguarded',
  ],
  conditions: {
    requires: [
      'At least 1 fast cavalry unit for the strike',
      'The enemy general visible and not surrounded by elite guards',
    ],
    ideal: [
      'Your infantry is holding the front and drawing enemy attention',
      'Enemy general is behind a thin guard or has advanced too close to the melee',
      'You have already weakened the general\'s unit with arrow fire',
    ],
    avoid: [
      'Enemy general is surrounded by katana samurai or naginata on all sides',
      'Enemy has counter-cavalry positioned to intercept',
      'Your infantry line is not stable — the cavalry is needed for defence',
    ],
  },
  strengths: [
    'General death applies a severe morale penalty to every unit in the army',
    'Often ends the battle outright — entire army routs within seconds',
    'Works regardless of numbers — a smaller army can win by killing the general',
    'Surprise factor — enemy rarely expects a direct general hunt',
  ],
  weaknesses: [
    'Cavalry used for the strike is unavailable for other roles',
    'Fails completely if the cavalry is intercepted mid-strike',
    'Requires precise identification of the general unit',
  ],
  counters: [
    'Enemy general deliberately kept surrounded by elite samurai',
    'Enemy counter-cavalry waiting for exactly this kind of strike',
    'Enemy general dying triggers a new general — some scenarios have heirs',
  ],
  goodAgainst: [
    'Any army — a general kill is universally devastating',
    'Large armies whose morale depends entirely on the general\'s leadership',
    'Enemies who advance their general too close to the fighting line',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy formation
      { id: 'enemy-1', x: 175, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Enemy general — the target
      { id: 'enemy-general', x: 295, y: 25, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'ENEMY GENERAL' },
      { id: 'enemy-guard', x: 400, y: 25, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'General Guard' },
      // Ally main infantry holding
      { id: 'ally-spear-1', x: 175, y: 250, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold the front' },
      { id: 'ally-spear-2', x: 295, y: 250, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold the front' },
      { id: 'ally-spear-3', x: 415, y: 250, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold the front' },
      // Ally bow suppressing the general
      { id: 'ally-bow', x: 295, y: 330, width: 90, height: 40, type: 'bow-samurai', faction: 'ally', label: 'Bow Samurai', role: 'soften general' },
      // Strike cavalry
      { id: 'ally-cav-strike', x: 60, y: 250, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'general strike' },
      { id: 'ally-general', x: 415, y: 330, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold morale' },
    ],
    arrows: [
      // Infantry holding front
      { id: 'infantry-advance', type: 'move', path: 'M340 248 L340 122' },
      // Bow suppressing general
      { id: 'bow-target-general', type: 'attack', path: 'M340 328 L340 67' },
      // Strike cavalry threading around left flank
      { id: 'strike-path', type: 'sweep', path: 'M105 248 Q30 140 295 27', dashed: true, label: 'Strike path' },
    ],
    labels: [
      { id: 'target', x: 340, y: 12, text: 'TARGET', fontSize: 11 },
      { id: 'hold', x: 340, y: 236, text: 'HOLD FRONT', fontSize: 10 },
    ],
    zones: [
      { id: 'target-zone', type: 'kill-zone', shape: 'ellipse', props: { cx: 340, cy: 35, rx: 120, ry: 35 }, label: 'Kill zone', opacity: 0.25 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Locate the enemy general precisely',
      description: 'The enemy general\'s unit has a banner icon in the unit card list and on the battlefield. Note exactly where he is positioned — front, rear, left, or right of the enemy line. Note what is between your cavalry and him. Plan the strike path before moving anything.',
      tip: 'Generals who are overconfident sometimes move close to the fighting. Watch for the general advancing — if he moves within reach, strike immediately.',
      diagramHighlight: ['enemy-general', 'enemy-guard'],
    },
    {
      number: 2,
      title: 'Engage the enemy front to fix their attention',
      description: 'Before sending the cavalry, lock the enemy front line in melee with your infantry. The enemy must be focused on the infantry fight — not watching for cavalry threading around the flank. A distracted general is a dead general.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 3,
      title: 'Soften the general with arrow fire',
      description: 'If you have bow samurai or any unit with direct line of sight to the general, direct their fire at him. Weakening the general\'s unit before the cavalry arrives reduces the melee required and lowers his bodyguard\'s morale. A general unit at 50% strength is far more vulnerable to a cavalry charge.',
      tip: 'Fire arrows on the general\'s unit are especially effective — the morale suppression makes the charge even more one-sided.',
      diagramHighlight: ['ally-bow', 'enemy-general'],
    },
    {
      number: 4,
      title: 'Send cavalry on the longest, clearest route',
      description: 'Thread your strike cavalry around the enemy flank on the clearest possible path — avoiding enemy spear units. Wide is better than direct. A cavalry unit that has to fight through infantry loses its charge bonus by the time it reaches the general. Arrive at full speed.',
      warning: 'Do not charge cavalry through an enemy spear line. One wrong move and your strike unit is dead and the general escapes. Go around.',
      diagramHighlight: ['ally-cav-strike'],
    },
    {
      number: 5,
      title: 'Charge the general and commit fully',
      description: 'When your cavalry reaches the general\'s unit, charge at full speed. Do not stop — do not slow down. A full cavalry charge into a weakened general unit will rout or kill him within seconds. The moment the general dies, every enemy unit on the battlefield suffers a massive morale drop. Most will rout within 10 seconds.',
      tip: 'After the general is dead, redirect cavalry to pursue routing units — do not let the army escape to regroup.',
      diagramHighlight: ['ally-cav-strike', 'enemy-general'],
    },
  ],
  tags: ['general kill', 'cavalry', 'expert', 'decapitation', 'morale', 'elite'],
  relatedTactics: ['cavalry-blitz', 'hammer-and-anvil', 'focus-fire-rout'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default generalKillStrike
