import type { Tactic } from '../types'

const crescentCollapse: Tactic = {
  id: 'crescent-collapse',
  title: 'Crescent Collapse',
  subtitle: 'Bait the advance, then fold your wings around them',
  category: 'tricky-attack',
  difficulty: 3,
  whenToUse: [
    'enemy is advancing aggressively toward your position',
    'you have cavalry and extended wing infantry',
    'you want to encircle rather than just beat the enemy',
    'open terrain with room for wing units to sweep',
  ],
  conditions: {
    requires: [
      'At least 2 cavalry units',
      'Wing infantry to extend beyond the enemy line',
      'A centre unit willing to absorb pressure and hold',
    ],
    ideal: [
      'Enemy is advancing in a compact line',
      'Your wing infantry outreaches the enemy line on both sides',
      'Enemy has no counter-cavalry to intercept your sweep',
    ],
    avoid: [
      'Your centre cannot hold — if it breaks, the whole trap collapses',
      'Enemy has refused flanks already',
      'Tight terrain prevents wing extension',
    ],
  },
  strengths: [
    'Encircles the enemy completely — routing has nowhere to go',
    'Surrounded units suffer severe morale penalties',
    'Cavalry hits the rear while infantry closes the sides',
    'The psychological shock of encirclement causes cascade routs',
  ],
  weaknesses: [
    'Requires excellent multi-unit control',
    'The concave centre absorbs heavy punishment — it can break',
    'Timing is critical — wings must close simultaneously',
  ],
  counters: [
    'Enemy refused-flank counters the wing sweep',
    'Enemy breaking your concave centre before wings close',
    'Enemy cavalry intercepting your sweeping wings',
  ],
  goodAgainst: [
    'Aggressive enemies who advance without screening their flanks',
    'Compact infantry armies with no cavalry',
    'Enemies who concentrate everything on the centre attack',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy advancing
      { id: 'enemy-1', x: 220, y: 120, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 315, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 410, y: 120, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-general', x: 315, y: 50, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
      // Ally concave centre (pulled back — the bait)
      { id: 'ally-centre', x: 315, y: 280, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'bait — hold firm' },
      // Ally wings extended forward
      { id: 'ally-wing-left', x: 130, y: 230, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'left wing' },
      { id: 'ally-wing-right', x: 500, y: 230, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'right wing' },
      // Cavalry sweeping behind
      { id: 'ally-cav-left', x: 40, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'left sweep' },
      { id: 'ally-cav-right', x: 590, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'right sweep' },
      // Ally general behind centre
      { id: 'ally-general', x: 315, y: 360, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'steady the centre' },
    ],
    arrows: [
      // Wings closing inward
      { id: 'wing-left-close', type: 'attack', path: 'M175 230 Q175 160 270 122' },
      { id: 'wing-right-close', type: 'attack', path: 'M545 230 Q545 160 460 122' },
      // Cavalry sweeping to rear
      { id: 'cav-left-sweep', type: 'sweep', path: 'M85 298 Q30 160 220 52', dashed: true },
      { id: 'cav-right-sweep', type: 'sweep', path: 'M635 298 Q690 160 480 52', dashed: true },
    ],
    labels: [
      { id: 'bait', x: 360, y: 265, text: 'BAIT — HOLDS HERE', fontSize: 10 },
      { id: 'encircle', x: 360, y: 95, text: 'ENCIRCLEMENT', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-zone', type: 'encirclement', shape: 'ellipse', props: { cx: 360, cy: 120, rx: 200, ry: 80 }, label: 'Kill zone', opacity: 0.15 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Form the crescent — centre back, wings forward',
      description: 'Deploy your formation in a convex crescent shape: your strongest wing infantry extends forward on both sides, while your centre unit sits further back. The enemy will see the centre as a weak point and advance into it — which is exactly what you want.',
      tip: 'Use your most durable infantry in the centre. They will absorb the hardest hits while the wings and cavalry do the killing.',
      diagramHighlight: ['ally-centre', 'ally-wing-left', 'ally-wing-right'],
    },
    {
      number: 2,
      title: 'Position cavalry behind the wings',
      description: 'Place both cavalry units behind and outside your wing infantry. They should not be visible to the enemy yet — keep them back. Their job is to sweep around the outside once the enemy is committed to fighting the wings.',
      warning: 'Do not send cavalry early. They must strike when the enemy is locked in melee and cannot turn.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right'],
    },
    {
      number: 3,
      title: 'Let the enemy advance into the bait',
      description: 'Hold your position and let the enemy walk into the crescent. Their front line will engage your centre unit. The moment they commit to that centre fight, your wings are longer than theirs on both sides. Do not advance yet — wait for full contact.',
      tip: 'If the enemy stops advancing, move your centre unit slightly forward to entice them. Do not let the wings move yet.',
      diagramHighlight: ['ally-centre', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 4,
      title: 'Close the wings simultaneously',
      description: 'The moment the enemy front is locked in melee with your centre, order both wing units to pivot inward and attack the enemy\'s exposed flanks. Both wings must move at the same time — if one moves early, the enemy turns to face it.',
      warning: 'Simultaneous is not optional. A single wing attack just becomes a fair fight on one side. Both wings closing at once is what triggers the encirclement panic.',
      diagramHighlight: ['ally-wing-left', 'ally-wing-right', 'enemy-1', 'enemy-3'],
    },
    {
      number: 5,
      title: 'Sweep cavalry into the rear',
      description: 'As the wings close, launch both cavalry units in wide arcs around the enemy flanks to hit their rear. The enemy is now engaged on the front, flanks, and rear simultaneously. Morale will collapse within seconds. Direct cavalry at the enemy general for fastest resolution.',
      tip: 'Surrounded units suffer a severe morale penalty on top of being outnumbered. You do not need to kill them all — the psychological collapse happens on its own.',
      diagramHighlight: ['ally-cav-left', 'ally-cav-right', 'enemy-general', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
  ],
  tags: ['encirclement', 'cavalry', 'expert', 'bait', 'crescent', 'wings'],
  relatedTactics: ['double-envelopment', 'hammer-and-anvil', 'feigned-retreat'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default crescentCollapse
