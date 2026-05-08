import type { Tactic } from '../types'

const doubleEnvelopment: Tactic = {
  id: 'double-envelopment',
  title: 'Double Envelopment',
  subtitle: 'Both flanks sweep simultaneously — no escape, no rally',
  category: 'tricky-attack',
  difficulty: 3,
  whenToUse: [
    'you have strong cavalry on both flanks',
    'enemy is engaged with your centre and cannot reposition',
    'open terrain with no natural flank protection for the enemy',
    'you want total annihilation, not just a victory',
  ],
  conditions: {
    requires: [
      'At least 2 cavalry units — one per flank',
      'A centre line capable of holding long enough for both flanks to sweep',
      'Open ground on both sides of the battlefield',
    ],
    ideal: [
      'Enemy centre is fully committed to fighting your infantry',
      'Enemy has no cavalry reserves to intercept',
      'Your cavalry outnumbers or outclasses the enemy flank screens',
    ],
    avoid: [
      'One flank is blocked by terrain — half-envelopment is not envelopment',
      'Your centre is weak and will break before the flanks arrive',
      'Enemy has strong flank cavalry waiting',
    ],
  },
  strengths: [
    'The most decisive tactic in total war — a complete encirclement',
    'Surrounded units have nowhere to route — casualties are maximised',
    'Enemy cannot reinforce or redirect when hit from all sides',
    'The morale shock of full encirclement causes almost instant collapse',
  ],
  weaknesses: [
    'Requires simultaneous coordination of multiple units across the whole battlefield',
    'Centre must hold under serious pressure — this is the hard part',
    'A single intercepted flank ruins the symmetry and turns it into a fair fight',
  ],
  counters: [
    'Refused flanks that shorten the enemy line and deny the sweep',
    'Enemy cavalry meeting your cavalry before it completes the arc',
    'Your centre collapsing — the envelopment becomes irrelevant',
  ],
  goodAgainst: [
    'Large compact armies with all units committed to the front',
    'Enemies with no cavalry',
    'Passive defenders who do not screen their flanks',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy centre
      { id: 'enemy-1', x: 200, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 390, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-general', x: 295, y: 45, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
      // Ally centre holding
      { id: 'ally-spear-1', x: 200, y: 260, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold centre' },
      { id: 'ally-spear-2', x: 295, y: 260, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold centre' },
      { id: 'ally-spear-3', x: 390, y: 260, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'hold centre' },
      // Ally cavalry sweeping both flanks
      { id: 'ally-cav-left', x: 50, y: 260, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'left envelopment' },
      { id: 'ally-cav-right', x: 580, y: 260, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'right envelopment' },
      // General
      { id: 'ally-general', x: 295, y: 340, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'hold the line' },
    ],
    arrows: [
      // Centre holds
      { id: 'centre-advance', type: 'move', path: 'M340 258 L340 142' },
      // Left cavalry sweeps wide to rear
      { id: 'cav-left', type: 'sweep', path: 'M95 258 Q20 160 210 47', dashed: true, label: 'Left sweep' },
      // Right cavalry sweeps wide to rear
      { id: 'cav-right', type: 'sweep', path: 'M625 258 Q700 160 480 47', dashed: true, label: 'Right sweep' },
    ],
    labels: [
      { id: 'centre-label', x: 340, y: 245, text: 'HOLD', fontSize: 11 },
      { id: 'sweep-label', x: 340, y: 60, text: 'ENCIRCLEMENT', fontSize: 11 },
    ],
    zones: [
      { id: 'encircle', type: 'encirclement', shape: 'ellipse', props: { cx: 340, cy: 100, rx: 220, ry: 70 }, label: 'No escape', opacity: 0.13 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Deploy with cavalry hidden at the flanks',
      description: 'Place your main spear line in the centre. Position both cavalry units at the extreme outer edges of your line — far enough that the enemy does not immediately send units to guard against them. The enemy should be looking at your infantry, not your cavalry.',
      tip: 'If possible, start cavalry slightly behind your infantry line so they are less visible at deployment.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 2,
      title: 'Advance the centre and make contact',
      description: 'Push your centre infantry forward into the enemy front line. Make full contact — you want the enemy entirely focused on the infantry fight. Your general should be positioned behind the centre to boost their morale. The centre has to hold for this to work.',
      warning: 'Do not advance cavalry yet. If you send them too early, the enemy has time to turn units to face.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3', 'ally-general'],
    },
    {
      number: 3,
      title: 'Verify the flanks are clear',
      description: 'Before sending cavalry, check both flanks. Are there enemy units guarding the sides? Is there cavalry waiting? If the flanks are clear, the envelopment will succeed. If not, your cavalry will be intercepted and destroyed mid-sweep.',
      tip: 'Zoom out to full map view to check both flanks at once. This is a common mistake — generals see the centre fight and forget to check the sides.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 4,
      title: 'Launch both cavalry simultaneously',
      description: 'This is the most important moment. Select both cavalry units at the same time and send them sweeping around their respective flanks toward the enemy rear. Both must move at the same moment. A one-sided sweep is just a flank attack. A simultaneous sweep is an encirclement.',
      warning: 'If you send one cavalry first and the other follows 10 seconds later, the enemy has time to reposition. Simultaneous means simultaneous.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 5,
      title: 'Drive for the general and accept the surrender',
      description: 'Both cavalry units should converge on the enemy general at the rear. With the front locked, both flanks collapsing, and cavalry hitting the rear, the enemy army has nowhere to go. They will rout in succession. Direct your cavalry to pursue and eliminate fleeing units rather than engage fresh ones.',
      tip: 'After the battle is decided, use cavalry to chase routing units off the map. Every unit that escapes is a potential reinforcement in the next engagement.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right', 'enemy-general'],
    },
  ],
  tags: ['encirclement', 'cavalry', 'expert', 'flanking', 'annihilation', 'classic'],
  relatedTactics: ['crescent-collapse', 'hammer-and-anvil', 'cavalry-blitz'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default doubleEnvelopment
