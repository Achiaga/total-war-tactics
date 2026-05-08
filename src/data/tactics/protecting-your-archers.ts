import type { Tactic } from '../types'

const protectingYourArchers: Tactic = {
  id: 'protecting-your-archers',
  title: 'Protecting Your Archers',
  subtitle: 'Keep your ranged units alive — they decide the battle before it starts',
  category: 'protect',
  difficulty: 1,
  whenToUse: [
    'you have 2+ archer units and want them firing for the whole battle',
    'enemy has cavalry capable of flanking your bow units',
    'enemy has infantry fast enough to rush your archers before they can fall back',
    'always — archer protection is not optional',
  ],
  conditions: {
    requires: [
      'Spear infantry to screen the front of your archers',
      'Archers positioned behind the spear line, not in front of it',
    ],
    ideal: [
      'Refused flank units on the ends of the spear line to stop cavalry',
      'General positioned behind archers to boost their morale and prevent routing',
      'Terrain — a hill or forest edge — protecting the archer rear',
    ],
    avoid: [
      'Archers placed at the front of your formation — they will be the first to die',
      'Archers clumped tightly together — one fire arrow volley routs them all',
      'Archers with no melee screen — any cavalry charge ends them immediately',
    ],
  },
  strengths: [
    'Protected archers fire for the entire battle — maximum arrow output',
    'Spear screens stop cavalry cold before they reach the bow units',
    'Archers behind the line have clear shot over the spear heads',
    'Spreading archers reduces the impact of enemy fire arrows',
  ],
  weaknesses: [
    'Requires units dedicated to screening rather than attacking',
    'Archers behind the line have slightly reduced range depending on terrain',
    'Does not protect against matchlock fire at long range',
  ],
  counters: [
    'Enemy matchlocks firing at long range over your spear line',
    'Enemy cavalry going around the entire formation to hit the rear',
    'Enemy fire arrows landing behind the spear line among the archers',
  ],
  goodAgainst: [
    'Any enemy with cavalry that would normally target exposed archers',
    'Fast infantry rushes aimed at destroying ranged support early',
    'Battles of attrition where arrow fire decides the outcome over time',
  ],
  diagram: {
    width: 680,
    height: 480,
    units: [
      // Enemy front
      { id: 'enemy-1', x: 175, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 415, y: 60, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-cav-left', x: 50, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Cavalry' },
      { id: 'enemy-cav-right', x: 555, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Cavalry' },
      // Ally spear screen
      { id: 'ally-screen-1', x: 175, y: 200, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'front screen' },
      { id: 'ally-screen-2', x: 295, y: 200, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'front screen' },
      { id: 'ally-screen-3', x: 415, y: 200, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'front screen' },
      // Refused flanks
      { id: 'ally-refused-left', x: 80, y: 230, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'refused — anti-cav', angle: -45 },
      { id: 'ally-refused-right', x: 510, y: 230, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'refused — anti-cav', angle: 45 },
      // Protected archers behind screen
      { id: 'ally-bow-1', x: 220, y: 290, width: 90, height: 40, type: 'bow-samurai', faction: 'ally', label: 'Bow Samurai', role: 'protected — fire' },
      { id: 'ally-bow-2', x: 370, y: 290, width: 90, height: 40, type: 'bow-samurai', faction: 'ally', label: 'Bow Samurai', role: 'protected — fire' },
      { id: 'ally-general', x: 295, y: 370, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold morale' },
    ],
    arrows: [
      // Archers firing over spear line
      { id: 'bow-fire-1', type: 'attack', path: 'M265 288 L220 62' },
      { id: 'bow-fire-2', type: 'attack', path: 'M415 288 L380 62' },
      // Enemy cavalry stopped by refused flanks
      { id: 'cav-blocked-left', type: 'move', path: 'M95 80 Q50 160 125 232', dashed: true },
      { id: 'cav-blocked-right', type: 'move', path: 'M600 80 Q650 160 555 232', dashed: true },
    ],
    labels: [
      { id: 'screen-label', x: 340, y: 185, text: 'SPEAR SCREEN', fontSize: 10 },
      { id: 'protected', x: 340, y: 275, text: 'PROTECTED ARCHERS', fontSize: 10 },
      { id: 'refused-l', x: 125, y: 218, text: 'REFUSED', fontSize: 9 },
      { id: 'refused-r', x: 555, y: 218, text: 'REFUSED', fontSize: 9 },
    ],
    zones: [
      { id: 'safe-zone', type: 'safe', shape: 'rect', props: { x: 160, y: 270, w: 360, h: 80 }, label: 'Protected zone', opacity: 0.12 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Deploy archers behind the spear line — always',
      description: 'This is the foundational rule. Archers go behind spear infantry, not in front of them. Spear ashigaru are cheap — they are the wall your expensive bow units hide behind. Position archers 1-2 unit-lengths behind the spear line so they have a clear firing angle over the top.',
      tip: 'Archers can fire over friendly units\' heads if they are on a slight elevation behind them. Even flat ground works at medium range — the arc clears the screen.',
      diagramHighlight: ['ally-screen-1', 'ally-screen-2', 'ally-screen-3', 'ally-bow-1', 'ally-bow-2'],
    },
    {
      number: 2,
      title: 'Refuse both flanks with spear units',
      description: 'Angle the end units of your spear line back at 45 degrees. These refused flank units face outward and catch enemy cavalry before it reaches your archers. One yari samurai unit angled correctly stops an entire cavalry charge. Two refused flanks mean your archers are safe from all directions.',
      tip: 'Yari samurai are ideal for refused flanks — their higher morale means they will not break when cavalry charges.',
      diagramHighlight: ['ally-refused-left', 'ally-refused-right', 'enemy-cav-left', 'enemy-cav-right'],
    },
    {
      number: 3,
      title: 'Keep archers spread — do not bunch them',
      description: 'Space your archers so they are not overlapping. Packed archers are one fire arrow volley from total rout. Spread across the width of the spear screen, they are resilient. Each unit has a slightly different arc, and the combined fire covers the entire enemy line.',
      warning: 'Archers bunched into a tight group will panic simultaneously when one is hit. Spread is survival.',
      diagramHighlight: ['ally-bow-1', 'ally-bow-2'],
    },
    {
      number: 4,
      title: 'Position the general behind the archers',
      description: 'Your general\'s morale aura extends to nearby units. Standing directly behind the archer line, he boosts both the archers and the spear screen simultaneously. Archers with high morale continue firing under conditions that would otherwise cause them to flee.',
      warning: 'Do not place the general in front of the archers — he will be hit by stray enemy arrows and may be killed before the battle is decided.',
      diagramHighlight: ['ally-general', 'ally-bow-1', 'ally-bow-2'],
    },
    {
      number: 5,
      title: 'Order fire at will and let the spear line hold',
      description: 'Enable fire at will on all archers and let the battle develop. Your spear screen takes the hits. Your refused flanks block the cavalry. Your general keeps everyone steady. Your archers fire for the entire battle. This formation is not exciting — it is reliable. Most enemies who lack an answer to protected archers will lose on morale before the melee is even decided.',
      tip: 'Switch to fire arrows midway through to accelerate the morale damage on the enemy. The physical damage from arrows early, morale suppression from fire arrows late.',
      diagramHighlight: ['ally-screen-1', 'ally-screen-2', 'ally-screen-3', 'ally-bow-1', 'ally-bow-2', 'ally-general'],
    },
  ],
  tags: ['protection', 'archers', 'beginner', 'formation', 'anti-cavalry', 'screen'],
  relatedTactics: ['refused-flank', 'frontal-fire-charge', 'focus-fire-rout'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default protectingYourArchers
