import type { Tactic } from '../types'

const roadAmbush: Tactic = {
  id: 'road-ambush',
  title: 'Road Ambush',
  subtitle: 'Cut off the column ahead and behind — they have nowhere to go',
  category: 'ambush',
  difficulty: 3,
  whenToUse: [
    'enemy is marching in column formation on a road or narrow corridor',
    'you can split your force to cover both ends of the column',
    'terrain channels the enemy and limits their ability to disperse',
    'you are willing to split your force — both halves must be strong enough independently',
  ],
  conditions: {
    requires: [
      'Enough units to create a blocking force ahead and an attack force behind',
      'A terrain corridor that prevents the enemy from dispersing sideways',
    ],
    ideal: [
      'The enemy column is long — more units caught in the trap',
      'Forest or hills on both sides of the road to channel movement',
      'One half of your force can arrive at the front unseen',
    ],
    avoid: [
      'Open terrain — enemy disperses and the column ceases to exist',
      'Your two forces are too small individually to hold their positions',
      'Enemy scouts and discovers the blocking force early',
    ],
  },
  strengths: [
    'Complete encirclement of the entire enemy column',
    'No routing unit can escape — both exits are blocked',
    'Enemy cannot deploy from column into battle formation in time',
    'Panic cascades rapidly through a trapped, compressed formation',
  ],
  weaknesses: [
    'Extremely difficult to coordinate — two forces must time their attack',
    'If one blocking force is destroyed, the trap opens',
    'Requires precise map knowledge to position the front blocker unseen',
  ],
  counters: [
    'Enemy scouts discovering the front block before the column enters the trap',
    'Enemy having enough room to deploy sideways and fight their way out',
    'Front block being too weak and destroyed before the rear closes',
  ],
  goodAgainst: [
    'Armies marching to relieve a siege in column formation',
    'Supply chain or reinforcement columns',
    'Any enemy committed to reaching a destination quickly without scouting',
  ],
  diagram: {
    width: 680,
    height: 500,
    terrain: [
      { type: 'forest', x: 0, y: 80, width: 180, height: 360, label: 'Forest' },
      { type: 'forest', x: 500, y: 80, width: 180, height: 360, label: 'Forest' },
      { type: 'road', x: 180, y: 0, width: 320, height: 500, label: 'Road' },
    ],
    units: [
      // Front blocking force — already positioned
      { id: 'ally-front-1', x: 235, y: 60, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'block advance' },
      { id: 'ally-front-2', x: 355, y: 60, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'block advance' },
      { id: 'ally-bow-front', x: 295, y: 15, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire into column' },
      // Rear attacking force — closes behind
      { id: 'ally-rear-1', x: 235, y: 400, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Cavalry', role: 'close rear' },
      { id: 'ally-rear-2', x: 355, y: 400, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Katana Sam.', role: 'close rear' },
      { id: 'ally-general', x: 295, y: 450, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'rear command' },
      // Enemy column trapped
      { id: 'enemy-1', x: 295, y: 130, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-2', x: 295, y: 190, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-3', x: 295, y: 250, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-general', x: 295, y: 310, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy General' },
    ],
    arrows: [
      // Enemy march direction (stopped by front block)
      { id: 'enemy-march', type: 'move', path: 'M340 450 L340 130', dashed: true },
      // Front block holding
      { id: 'front-hold', type: 'attack', path: 'M340 102 L340 132' },
      // Rear force closing
      { id: 'rear-close-1', type: 'attack', path: 'M280 398 L340 312' },
      { id: 'rear-close-2', type: 'attack', path: 'M400 398 L340 252' },
      // Archers firing into column
      { id: 'bow-fire', type: 'attack', path: 'M340 57 L340 130' },
    ],
    labels: [
      { id: 'front', x: 340, y: 48, text: 'FRONT BLOCK', fontSize: 10 },
      { id: 'rear', x: 340, y: 388, text: 'REAR CLOSE', fontSize: 10 },
      { id: 'trapped', x: 340, y: 218, text: 'TRAPPED', fontSize: 11 },
    ],
    zones: [
      { id: 'kill-zone', type: 'encirclement', shape: 'rect', props: { x: 180, y: 110, w: 320, h: 260 }, label: 'No escape', opacity: 0.15 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Position the front blocking force before the enemy arrives',
      description: 'The front block must be in position before the enemy column reaches that point on the road. Use fast infantry or cavalry. They must hold without support — position them in a chokepoint, not in open ground. Add archers behind the block to fire down the column.',
      warning: 'The front block is the hardest part. If it is too weak, it will be destroyed before the rear force closes. Use your most durable units here.',
      diagramHighlight: ['ally-front-1', 'ally-front-2', 'ally-bow-front'],
    },
    {
      number: 2,
      title: 'Let the column enter the trap',
      description: 'As the enemy column marches into the corridor and engages the front block, hold the rear force back. Wait until the maximum portion of the enemy column is inside the trap. The general — usually at the rear — must enter before you close the trap.',
      tip: 'Watch the enemy general\'s position in the unit list. Do not close the trap until he has entered the corridor.',
      diagramHighlight: ['enemy-1', 'enemy-2', 'enemy-3', 'enemy-general'],
    },
    {
      number: 3,
      title: 'Close the rear and seal the trap',
      description: 'Once the enemy general is inside, bring your rear force forward at full speed to block the exit behind the column. Do not hesitate — every second you wait is a second the enemy general could turn and escape. Block the road completely.',
      warning: 'Do not surround with too thin a force. If your rear block is only one unit, a determined enemy push will break it. Keep 2-3 units on the rear.',
      diagramHighlight: ['ally-rear-1', 'ally-rear-2', 'ally-general'],
    },
    {
      number: 4,
      title: 'Fire into the packed column from both ends',
      description: 'Your archers at the front block should be firing continuously into the compressed column. If you have bow units in the rear force, position them to fire into the rear of the column. The enemy is packed, cannot move, and archers cannot miss. This alone can rout half the force.',
      diagramHighlight: ['ally-bow-front', 'enemy-1', 'enemy-2', 'enemy-3'],
    },
    {
      number: 5,
      title: 'Collapse both ends simultaneously',
      description: 'Order both blocking forces to advance and press inward simultaneously. The trapped enemy is already suffering from arrows, encirclement morale penalties, and inability to deploy. A simultaneous push from both ends compresses and destroys the column. The general is the priority — kill him first.',
      tip: 'After the first routs begin, the cascade accelerates on its own. Units routing toward the front hit the block; units routing toward the rear hit your rear force. Total annihilation is achievable.',
      diagramHighlight: ['ally-front-1', 'ally-front-2', 'ally-rear-1', 'ally-rear-2', 'enemy-general'],
    },
  ],
  tags: ['ambush', 'encirclement', 'expert', 'road', 'column', 'trap'],
  relatedTactics: ['forest-concealment', 'chokepoint-defence', 'crescent-collapse'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default roadAmbush
