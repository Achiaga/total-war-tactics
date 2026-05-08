import type { Tactic } from '../types'

const cavalryBlitz: Tactic = {
  id: 'cavalry-blitz',
  title: 'Cavalry Blitz',
  subtitle: 'Strike fast, hit the soft targets, vanish before they react',
  category: 'attack',
  difficulty: 2,
  whenToUse: [
    'you have 3+ cavalry units',
    'enemy has exposed archers or artillery at the rear',
    'enemy general is unguarded',
    'the enemy army is marching and not yet deployed',
  ],
  conditions: {
    requires: [
      'At least 3 cavalry units',
      'Clear path to the enemy rear (no dense forest)',
      'Enemy archers or artillery visible and unscreened',
    ],
    ideal: [
      'Enemy cavalry is absent or already committed elsewhere',
      'Your main infantry holds the front to pin enemy attention',
      'You can execute the blitz before enemy archers turn and fire',
    ],
    avoid: [
      'Heavily forested terrain — cavalry loses speed and impact',
      'Enemy has counter-cavalry waiting at the flanks',
      'Enemy archers are screened by spear units',
    ],
  },
  strengths: [
    'Removes the enemy\'s ranged support instantly',
    'Killing archers turns off the most dangerous source of morale damage',
    'Speed means the enemy cannot reposition in time',
    'Killing the general at the rear ends the battle immediately',
  ],
  weaknesses: [
    'Cavalry takes attrition — do not let them melee for too long',
    'Fails if enemy has a rear cavalry screen',
    'Requires precise micro — cavalry is expensive to lose',
  ],
  counters: [
    'Enemy rear cavalry screen intercepts the blitz',
    'Spear units turning to face the cavalry charge',
    'Enemy archers repositioning to face the flanks',
  ],
  goodAgainst: [
    'Archer-heavy armies with exposed ranged units',
    'Armies with artillery — one cavalry charge removes the gun',
    'Slow-moving infantry formations that cannot react',
  ],
  diagram: {
    width: 680,
    height: 480,
    units: [
      // Enemy front line
      { id: 'enemy-spear-1', x: 220, y: 160, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-spear-2', x: 315, y: 160, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-spear-3', x: 410, y: 160, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Enemy soft targets at rear
      { id: 'enemy-archer-1', x: 240, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Archers' },
      { id: 'enemy-archer-2', x: 355, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Archers' },
      { id: 'enemy-general', x: 295, y: 20, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
      // Ally infantry pinning the front
      { id: 'ally-spear-1', x: 220, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'pin the front' },
      { id: 'ally-spear-2', x: 315, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'pin the front' },
      { id: 'ally-spear-3', x: 410, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'pin the front' },
      // Blitz cavalry
      { id: 'ally-cav-1', x: 40, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'blitz left' },
      { id: 'ally-cav-2', x: 560, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'blitz right' },
      { id: 'ally-cav-3', x: 295, y: 370, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'follow through' },
    ],
    arrows: [
      { id: 'cav1-blitz', type: 'sweep', path: 'M85 298 Q20 160 230 82', dashed: true, label: 'Blitz' },
      { id: 'cav2-blitz', type: 'sweep', path: 'M605 298 Q660 160 445 82', dashed: true, label: 'Blitz' },
      { id: 'cav3-kill', type: 'attack', path: 'M340 368 Q340 220 340 22', label: 'General' },
      { id: 'infantry-pin', type: 'move', path: 'M360 298 L360 202', label: 'Pin' },
    ],
    labels: [
      { id: 'soft-targets', x: 340, y: 65, text: 'SOFT TARGETS', fontSize: 10 },
      { id: 'pin-label', x: 340, y: 285, text: 'PIN HERE', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-zone', type: 'kill-zone', shape: 'rect', props: { x: 220, y: 10, w: 260, h: 120 }, label: 'Blitz target', opacity: 0.15 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Identify the soft targets',
      description: 'Before moving anything, locate the enemy archers, artillery, and general. These are your targets — not the infantry front line. Note any cavalry or spear units screening them. If the rear is screened, this tactic is not viable today.',
      tip: 'Pause before the battle starts and rotate the camera to view the enemy formation from behind. You can see exactly how exposed their rear is.',
      diagramHighlight: ['enemy-archer-1', 'enemy-archer-2', 'enemy-general'],
    },
    {
      number: 2,
      title: 'Send infantry to pin the front',
      description: 'Advance your yari ashigaru toward the enemy front line. Do not charge yet — just apply pressure and force the enemy infantry to face forward. The front must be occupied while your cavalry acts.',
      warning: 'If you charge too early, your infantry takes losses before the cavalry can help. Apply pressure, not commitment.',
      diagramHighlight: ['ally-spear-1', 'ally-spear-2', 'ally-spear-3'],
    },
    {
      number: 3,
      title: 'Launch cavalry wide around both flanks',
      description: 'Send two cavalry units sweeping wide around the enemy flanks — one left, one right. Keep them moving at full speed. Do not let them stop to fight infantry — ride past them and head for the archers. Speed is your armour.',
      warning: 'Never charge cavalry into a spear line head-on. They will die. Ride around, not through.',
      diagramHighlight: ['ally-cav-1', 'ally-cav-2'],
    },
    {
      number: 4,
      title: 'Hit the archers and break off',
      description: 'Crash your cavalry into the enemy archer units. One charge is usually enough to rout them. Do not let cavalry sit in melee — charge, cause the rout, then pull back immediately. Cavalry that stands and fights in melee takes terrible attrition.',
      tip: 'After routing the archers, immediately redirect cavalry toward the general. Do not pursue routing archers — let them run.',
      diagramHighlight: ['ally-cav-1', 'ally-cav-2', 'enemy-archer-1', 'enemy-archer-2'],
    },
    {
      number: 5,
      title: 'Drive for the general',
      description: 'Send your third cavalry unit — or the two that just broke the archers — straight at the enemy general. A general kill ends the battle. The enemy front line collapses in morale the moment their general dies. Commit your infantry charge at this same moment to catch the rout.',
      tip: 'The general unit has a distinctive banner. Target it specifically in the unit card list if you lose sight of it on the battlefield.',
      diagramHighlight: ['ally-cav-3', 'enemy-general', 'ally-spear-1', 'ally-spear-2', 'ally-spear-3'],
    },
  ],
  tags: ['cavalry', 'raid', 'speed', 'intermediate', 'rear attack', 'archers'],
  relatedTactics: ['hammer-and-anvil', 'general-kill-strike', 'double-envelopment'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default cavalryBlitz
